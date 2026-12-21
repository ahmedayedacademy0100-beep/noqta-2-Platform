import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { useI18n } from "@/i18n";
import { describeError } from "@/lib/errors";
import { useConvex, useMutation, useQuery } from "convex/react";
import {
  AlertTriangle,
  CheckCircle2,
  DatabaseBackup,
  Download,
  FileJson,
  Loader2,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

type BackupFile = {
  version?: number;
  exportedAt?: string;
  tables?: Record<string, unknown[]>;
};

type Phase = null | "export" | "import";

const MAX_CHUNK_CHARS = 120_000;
const MAX_CHUNK_ROWS = 100;

/** Splits rows so one mutation argument stays comfortably small. */
function chunkRows(rows: unknown[]): unknown[][] {
  const chunks: unknown[][] = [];
  let current: unknown[] = [];
  let size = 0;
  for (const row of rows) {
    const length = JSON.stringify(row).length;
    if (current.length > 0 && (size + length > MAX_CHUNK_CHARS || current.length >= MAX_CHUNK_ROWS)) {
      chunks.push(current);
      current = [];
      size = 0;
    }
    current.push(row);
    size += length;
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

export function BackupPanel() {
  const { t, lang } = useI18n();
  const convex = useConvex();
  const summary = useQuery(api.backup.summary, {});
  const clearStaging = useMutation(api.backup.clearStaging);
  const resetContent = useMutation(api.backup.resetContent);
  const stageRows = useMutation(api.backup.stageRows);
  const applyStaged = useMutation(api.backup.applyStaged);
  const finishImport = useMutation(api.backup.finishImport);

  const fileInput = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>(null);
  const [error, setError] = useState<unknown>(null);
  const [file, setFile] = useState<{ name: string; size: number; data: BackupFile } | null>(null);
  const [mode, setMode] = useState<"replace" | "merge">("replace");
  const [confirmed, setConfirmed] = useState(false);
  const [progress, setProgress] = useState<{ label: string; done: number; total: number } | null>(
    null,
  );

  const totals = summary?.tables ?? [];
  const totalRows = totals.reduce((sum, table) => sum + table.count, 0);

  async function handleExport() {
    if (!summary) return;
    setPhase("export");
    setError(null);
    setProgress({ label: t("admin.backup.progress.export"), done: 0, total: totals.length });
    try {
      const tables: Record<string, unknown[]> = {};
      let rows = 0;
      let index = 0;
      for (const entry of summary.tables) {
        const collected: unknown[] = [];
        let cursor: string | null = null;
        for (;;) {
          const page: {
            rows: Record<string, unknown>[];
            cursor: string;
            done: boolean;
          } = await convex.query(api.backup.exportPage, {
            table: entry.table,
            cursor,
            limit: 100,
          });
          collected.push(...page.rows);
          if (page.done) break;
          cursor = page.cursor;
        }
        tables[entry.table] = collected;
        rows += collected.length;
        index += 1;
        setProgress({
          label: `${entry.table} · ${rows}`,
          done: index,
          total: totals.length,
        });
      }
      const payload = {
        app: "noqta",
        version: summary.version,
        exportedAt: new Date().toISOString(),
        tables,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `noqta-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success(t("admin.backup.exported").replace("{count}", String(rows)));
    } catch (caught) {
      setError(caught);
    } finally {
      setPhase(null);
      setProgress(null);
    }
  }

  async function handleFile(selected: File | undefined) {
    if (!selected) return;
    setError(null);
    try {
      const text = await selected.text();
      const parsed = JSON.parse(text) as BackupFile;
      if (!parsed.tables || typeof parsed.tables !== "object") {
        throw new Error(t("admin.backup.invalid_file"));
      }
      setFile({ name: selected.name, size: selected.size, data: parsed });
      setConfirmed(false);
    } catch (caught) {
      setFile(null);
      setError(caught instanceof SyntaxError ? new Error(t("admin.backup.invalid_file")) : caught);
    }
  }

  async function handleImport() {
    if (!file?.data.tables) return;
    setPhase("import");
    setError(null);
    setProgress({ label: t("admin.backup.progress.prepare"), done: 0, total: 1 });
    try {
      await clearStaging({});

      if (mode === "replace") {
        for (let guard = 0; guard < 500; guard += 1) {
          const step = await resetContent({ replace: true, limit: 300 });
          setProgress({
            label: t("admin.backup.progress.clear"),
            done: guard + 1,
            total: step.done ? guard + 1 : guard + 2,
          });
          if (step.done) break;
        }
      }

      const order =
        summary && summary.tables.length > 0
          ? summary.tables.map((table) => table.table)
          : Object.keys(file.data.tables);

      let applied = 0;
      let failed = 0;

      const drain = async () => {
        for (let guard = 0; guard < 2000; guard += 1) {
          const step = await applyStaged({ limit: 40 });
          applied += step.applied;
          failed += step.failed;
          if (step.remaining === 0 || step.applied === 0) return step.remaining;
        }
        return 0;
      };

      for (const table of order) {
        const rows = file.data.tables[table];
        if (!Array.isArray(rows) || rows.length === 0) continue;
        let staged = 0;
        for (const chunk of chunkRows(rows)) {
          await stageRows({ table, rows: chunk.map((row) => JSON.stringify(row)) });
          staged += chunk.length;
          setProgress({
            label: `${table} · ${staged}/${rows.length}`,
            done: staged,
            total: rows.length,
          });
        }
        const remaining = await drain();
        if (remaining > 0) {
          // References may live in a later table; a final drain retries them.
          setProgress({ label: `${table} · ${remaining}`, done: rows.length, total: rows.length });
        }
      }

      await drain();
      await finishImport({ applied, mode });

      toast.success(
        t("admin.backup.imported")
          .replace("{count}", String(applied))
          .replace("{failed}", String(failed)),
      );
      setFile(null);
      setConfirmed(false);
      if (fileInput.current) fileInput.current.value = "";
    } catch (caught) {
      setError(caught);
    } finally {
      setPhase(null);
      setProgress(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-muted/40 p-4">
        <DatabaseBackup className="size-5 text-primary" aria-hidden />
        <p className="flex-1 text-sm leading-6 text-muted-foreground">
          {t("admin.backup.summary").replace("{count}", totalRows.toLocaleString())}
        </p>
        <Button type="button" variant="secondary" className="gap-2" disabled={!summary || phase !== null} onClick={handleExport}>
          {phase === "export" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <Download className="size-4" aria-hidden />
          )}
          {t("admin.backup.download")}
        </Button>
      </div>

      <ul className="grid gap-2 text-sm sm:grid-cols-2">
        {[
          "admin.backup.includes.users",
          "admin.backup.includes.questions",
          "admin.backup.includes.exams",
          "admin.backup.includes.games",
          "admin.backup.includes.audit",
          "admin.backup.includes.settings",
        ].map((key) => (
          <li key={key} className="flex items-start gap-2 text-muted-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden />
            <span className="leading-6">{t(key)}</span>
          </li>
        ))}
      </ul>

      <div className="space-y-4 rounded-2xl border border-dashed border-border p-4">
        <div className="flex flex-wrap items-center gap-3">
          <FileJson className="size-5 text-primary" aria-hidden />
          <div className="flex-1">
            <p className="text-sm font-semibold">{t("admin.backup.restore")}</p>
            <p className="text-xs leading-5 text-muted-foreground">
              {file ? `${file.name} · ${(file.size / 1024).toFixed(1)} KB` : t("admin.backup.restore_hint")}
            </p>
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            disabled={phase !== null}
            onClick={() => fileInput.current?.click()}
          >
            <Upload className="size-4" aria-hidden />
            {t("admin.backup.choose_file")}
          </Button>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {(["replace", "merge"] as const).map((option) => (
            <label
              key={option}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                mode === option ? "border-primary bg-primary/5" : "border-border"
              }`}
            >
              <input
                type="radio"
                name="backup-mode"
                className="mt-1 accent-[hsl(var(--primary))]"
                checked={mode === option}
                onChange={() => setMode(option)}
                disabled={phase !== null}
              />
              <span>
                <span className="block font-semibold">
                  {t(option === "replace" ? "admin.backup.mode.replace" : "admin.backup.mode.merge")}
                </span>
                <span className="block text-xs leading-5 text-muted-foreground">
                  {t(
                    option === "replace"
                      ? "admin.backup.mode.replace_hint"
                      : "admin.backup.mode.merge_hint",
                  )}
                </span>
              </span>
            </label>
          ))}
        </div>

        <label className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
          <input
            type="checkbox"
            className="mt-1 size-4 accent-[hsl(var(--primary))]"
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
            disabled={phase !== null}
          />
          <span>{t("admin.backup.confirm")}</span>
        </label>

        <p className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-700 dark:text-amber-300">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{t("admin.backup.passwords_note")}</span>
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            className="gap-2"
            disabled={!file || phase !== null || !confirmed}
            onClick={() => void handleImport()}
          >
            {phase === "import" ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <Upload className="size-4" aria-hidden />
            )}
            {t("admin.backup.start")}
          </Button>
          {progress ? (
            <span className="text-xs text-muted-foreground" dir="ltr">
              {progress.done}/{progress.total} · {progress.label}
            </span>
          ) : null}
        </div>

        {error ? (
          <p className="rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive">
            {describeError(error, t, lang)}
          </p>
        ) : null}
      </div>
    </div>
  );
}
