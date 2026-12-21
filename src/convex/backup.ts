import { v } from "convex/values";
import type { TableNames } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { mutation, query } from "./_generated/server";
import { logAudit, requireAdmin } from "./lib/guards";

/**
 * Full-platform backup (JSON) for the super admin.
 *
 * What travels: every domain table — accounts and their roles, classes and
 * enrolments, each teacher's question banks and questions, assessments and
 * their questions, student attempts and every answer, grading records, games,
 * achievements, notifications, invites, audit trail, analytics and settings.
 *
 * What cannot travel: the Convex Auth secret rows (password hashes, session
 * tokens). They never leave the deployment, so a restore keeps existing
 * logins and re-creates missing accounts without a password — the admin hands
 * those users a new password afterwards.
 *
 * Convex assigns document ids, so a restore cannot reuse the ids stored in the
 * file. Every row is inserted fresh and `backup_id_map` translates the old
 * references (assessmentId, ownerId, studentId …) to the new ones. Rows whose
 * reference is not translated yet are retried on the next pass instead of
 * failing the whole import.
 */

export const BACKUP_VERSION = 1;

/** Insertion order matters: a row's references are usually in an earlier table. */
export const BACKUP_TABLES = [
  "users",
  "profiles",
  "platform_settings",
  "academic_years",
  "grades",
  "subjects",
  "topics",
  "classes",
  "class_enrollments",
  "teacher_assignments",
  "question_banks",
  "questions",
  "assessments",
  "assessment_questions",
  "assessment_assignments",
  "assessment_students",
  "attempts",
  "attempt_answers",
  "grading_records",
  "class_games",
  "class_game_runs",
  "achievements",
  "student_achievements",
  "notifications",
  "invite_codes",
  "audit_logs",
  "analytics_daily",
] as const;

export type BackupTable = (typeof BACKUP_TABLES)[number];

/** Identity rows are merged, never wiped: deleting them would orphan logins. */
const IDENTITY_TABLES: BackupTable[] = ["users", "profiles"];

const isBackupTable = (value: string): value is BackupTable =>
  (BACKUP_TABLES as readonly string[]).includes(value);

type LooseDoc = Record<string, unknown> & { _id: string };

type LooseQuery = {
  paginate: (options: { cursor: string | null; numItems: number }) => Promise<{
    page: LooseDoc[];
    continueCursor: string;
    isDone: boolean;
  }>;
  take: (n: number) => Promise<LooseDoc[]>;
  collect: () => Promise<LooseDoc[]>;
};

function looseQuery(ctx: QueryCtx | MutationCtx, table: BackupTable): LooseQuery {
  return ctx.db.query(table as unknown as TableNames) as unknown as LooseQuery;
}

async function insertRow(
  ctx: MutationCtx,
  table: BackupTable,
  row: Record<string, unknown>,
): Promise<string> {
  const id = await ctx.db.insert(table as unknown as TableNames, row as never);
  return id as string;
}

/** Drops system fields that Convex owns (`_id`, `_creationTime`). */
function withoutSystemFields(row: LooseDoc): Record<string, unknown> {
  const copy: Record<string, unknown> = { ...row };
  delete copy._id;
  delete copy._creationTime;
  return copy;
}

/* -------------------------------------------------------------------------- */
/* Export                                                                     */
/* -------------------------------------------------------------------------- */

export const summary = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const tables: { table: BackupTable; count: number }[] = [];
    for (const table of BACKUP_TABLES) {
      const rows = await looseQuery(ctx, table).take(5000);
      tables.push({ table, count: rows.length });
    }
    return { version: BACKUP_VERSION, generatedAt: Date.now(), tables };
  },
});

/** One page of one table. The client walks the cursor to build the file. */
export const exportPage = query({
  args: {
    table: v.string(),
    cursor: v.union(v.string(), v.null()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    if (!isBackupTable(args.table)) {
      throw new Error(`Unknown table: ${args.table}`);
    }
    const numItems = Math.min(Math.max(args.limit ?? 100, 1), 200);
    const page = await looseQuery(ctx, args.table).paginate({
      cursor: args.cursor,
      numItems,
    });
    return {
      rows: page.page.map((row) => ({
        ...row,
        _id: row._id as string,
      })),
      cursor: page.continueCursor,
      done: page.isDone,
    };
  },
});

/* -------------------------------------------------------------------------- */
/* Import                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Prepares a restore. Clears the staging area and, in `replace` mode, empties
 * the content tables in bounded slices so no single mutation can time out.
 * Call repeatedly until `done` is true.
 */
export const resetContent = mutation({
  args: { replace: v.boolean(), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);
    if (!args.replace) {
      return { done: true, deleted: 0, skipped: false };
    }
    const budget = Math.min(Math.max(args.limit ?? 300, 1), 500);
    let deleted = 0;
    for (const table of BACKUP_TABLES) {
      if (IDENTITY_TABLES.includes(table)) continue;
      if (table === "platform_settings") continue;
      if (deleted >= budget) break;
      const rows = await looseQuery(ctx, table).take(budget - deleted);
      for (const row of rows) {
        await ctx.db.delete(row._id as never);
        deleted += 1;
      }
    }
    const stillThere =
      deleted >= budget ? true : await hasAnyContentRow(ctx);
    if (!stillThere) {
      await logAudit(ctx, {
        actor: { userId: admin.userId, name: admin.profile.name, role: admin.profile.role },
        action: "backup.reset",
        entity: "platform",
        summaryEn: `Cleared platform content before a restore (${deleted} rows).`,
        summaryAr: `تم إفراغ محتوى المنصة قبل الاستعادة (${deleted} سجلاً).`,
      });
    }
    return { done: !stillThere, deleted, skipped: false };
  },
});

async function hasAnyContentRow(ctx: MutationCtx): Promise<boolean> {
  for (const table of BACKUP_TABLES) {
    if (IDENTITY_TABLES.includes(table)) continue;
    if (table === "platform_settings") continue;
    const rows = await looseQuery(ctx, table).take(1);
    if (rows.length > 0) return true;
  }
  return false;
}

/** Empties the staging area and the id translation table. */
export const clearStaging = mutation({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await dropStaging(ctx);
  },
});

async function dropStaging(ctx: MutationCtx) {
  let staging = 0;
  for (;;) {
    const rows = await ctx.db.query("backup_staging").take(400);
    if (rows.length === 0) break;
    for (const row of rows) await ctx.db.delete(row._id);
    staging += rows.length;
  }
  let mapped = 0;
  for (;;) {
    const rows = await ctx.db.query("backup_id_map").take(400);
    if (rows.length === 0) break;
    for (const row of rows) await ctx.db.delete(row._id);
    mapped += rows.length;
  }
  return { staging, mapped };
}

/**
 * Stores rows for later insertion and registers their old ids so references
 * can be translated. Rows arrive as JSON strings to keep arguments small.
 */
export const stageRows = mutation({
  args: { table: v.string(), rows: v.array(v.string()) },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    if (!isBackupTable(args.table)) {
      throw new Error(`Unknown table: ${args.table}`);
    }
    const priority = BACKUP_TABLES.indexOf(args.table);
    const now = Date.now();
    let staged = 0;
    for (const raw of args.rows) {
      const parsed = JSON.parse(raw) as LooseDoc;
      if (typeof parsed._id !== "string") {
        throw new Error(`A ${args.table} row has no _id.`);
      }
      const known = await ctx.db
        .query("backup_id_map")
        .withIndex("by_old", (q) => q.eq("oldId", parsed._id))
        .first();
      if (!known) {
        await ctx.db.insert("backup_id_map", {
          oldId: parsed._id,
          table: args.table,
          createdAt: now,
        });
      }
      await ctx.db.insert("backup_staging", {
        table: args.table,
        priority,
        raw,
        createdAt: now,
      });
      staged += 1;
    }
    return { staged };
  },
});

/**
 * Inserts the next slice of staged rows. Rows whose references are not mapped
 * yet are left for a later pass and reported in `stuck` if nothing progressed.
 */
export const applyStaged = mutation({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    return await applyCore(ctx, args.limit);
  },
});

async function applyCore(ctx: MutationCtx, rawLimit?: number) {
  const budget = Math.min(Math.max(rawLimit ?? 40, 1), 60);
    const pending = await ctx.db
      .query("backup_staging")
      .withIndex("by_priority")
      .take(budget);

    const map = new Map<string, string>();
    const unresolved = new Set<string>();
    let applied = 0;
    let failed = 0;

    for (const row of pending) {
      const table = row.table;
      if (!isBackupTable(table)) {
        await ctx.db.delete(row._id);
        failed += 1;
        continue;
      }
      const parsed = JSON.parse(row.raw) as LooseDoc;
      const oldId = parsed._id;
      const fields = withoutSystemFields(parsed);

      try {
        const translated = await translateFields(ctx, fields, map, unresolved);
        if (translated === null) continue; // reference not mapped yet — retry later

        const insert = await insertForTable(ctx, table, translated, oldId);
        if (insert.skipped) {
          await ctx.db.delete(row._id);
          continue;
        }
        const mapping = await ctx.db
          .query("backup_id_map")
          .withIndex("by_old", (q) => q.eq("oldId", oldId))
          .first();
        if (mapping) {
          await ctx.db.patch(mapping._id, { newId: insert.id });
        } else {
          await ctx.db.insert("backup_id_map", {
            oldId,
            table,
            newId: insert.id,
            createdAt: Date.now(),
          });
        }
        map.set(oldId, insert.id);
        await ctx.db.delete(row._id);
        applied += 1;
      } catch {
        failed += 1;
        await ctx.db.delete(row._id);
      }
    }

    const remaining = (await ctx.db.query("backup_staging").take(2000)).length;
    return {
      applied,
      failed,
      remaining,
      blocked: applied === 0 ? [...unresolved].slice(0, 10) : [],
  };
}

async function insertForTable(
  ctx: MutationCtx,
  table: BackupTable,
  fields: Record<string, unknown>,
  oldId: string,
): Promise<{ id: string; skipped: boolean }> {
  if (table === "users") {
    const email = typeof fields.email === "string" ? fields.email : undefined;
    if (email) {
      const existing = await ctx.db
        .query("users")
        .withIndex("email", (q) => q.eq("email", email))
        .first();
      if (existing) return { id: existing._id as string, skipped: true };
    }
    return { id: await insertRow(ctx, table, fields), skipped: false };
  }

  if (table === "profiles") {
    const email = typeof fields.email === "string" ? fields.email : undefined;
    const existing = email
      ? await ctx.db
          .query("profiles")
          .withIndex("by_email", (q) => q.eq("email", email))
          .first()
      : null;
    if (existing) {
      const patch: Record<string, unknown> = { ...fields };
      delete patch.userId;
      await ctx.db.patch(existing._id, patch as never);
      return { id: existing._id as string, skipped: true };
    }
    return { id: await insertRow(ctx, table, fields), skipped: false };
  }

  if (table === "platform_settings") {
    const existing = await ctx.db.query("platform_settings").first();
    if (existing) {
      await ctx.db.patch(existing._id, fields as never);
      return { id: existing._id as string, skipped: true };
    }
    return { id: await insertRow(ctx, table, fields), skipped: false };
  }

  void oldId;
  return { id: await insertRow(ctx, table, fields), skipped: false };
}

/**
 * Rewrites every backed-up id inside a row to its new id. Returns `null` when
 * a referenced row has not been inserted yet, so the caller can retry.
 */
async function translateFields(
  ctx: MutationCtx,
  fields: Record<string, unknown>,
  map: Map<string, string>,
  unresolved: Set<string>,
): Promise<Record<string, unknown> | null> {
  let blocked = false;

  const walk = async (value: unknown): Promise<unknown> => {
    if (typeof value === "string") {
      const cached = map.get(value);
      if (cached) return cached;
      const mapping = await ctx.db
        .query("backup_id_map")
        .withIndex("by_old", (q) => q.eq("oldId", value))
        .first();
      if (!mapping) return value; // ordinary string, not an id
      if (!mapping.newId) {
        unresolved.add(value);
        blocked = true;
        return value;
      }
      map.set(value, mapping.newId);
      return mapping.newId;
    }
    if (Array.isArray(value)) {
      const out: unknown[] = [];
      for (const item of value) out.push(await walk(item));
      return out;
    }
    if (value && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
        out[key] = await walk(item);
      }
      return out;
    }
    return value;
  };

  const result = (await walk(fields)) as Record<string, unknown>;
  return blocked ? null : result;
}

/** Reports how much work is still queued for the restore. */
export const importProgress = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const staged = await ctx.db.query("backup_staging").take(2000);
    return { remaining: staged.length };
  },
});

/** Drops the staging area after a restore and writes the audit entry. */
export const finishImport = mutation({
  args: { applied: v.number(), mode: v.string() },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);
    const dropped = await dropStaging(ctx);
    await logAudit(ctx, {
      actor: { userId: admin.userId, name: admin.profile.name, role: admin.profile.role },
      action: "backup.restore",
      entity: "platform",
      summaryEn: `Restored a backup (${args.mode}, ${args.applied} rows).`,
      summaryAr: `تمت استعادة نسخة احتياطية (${args.mode}، ${args.applied} سجلاً).`,
      details: dropped,
    });
    return dropped;
  },
});
