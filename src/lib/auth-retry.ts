import { ConvexError } from "convex/values";

/** Convex Auth state can lag a moment behind the sign-in response. */
export function isUnauthenticatedError(error: unknown): boolean {
  return (
    error instanceof ConvexError &&
    (error.data as { code?: string } | undefined)?.code === "UNAUTHENTICATED"
  );
}

export function isConflictError(error: unknown): boolean {
  return (
    error instanceof ConvexError &&
    (error.data as { code?: string } | undefined)?.code === "CONFLICT"
  );
}

/**
 * Runs a mutation that needs the freshly created session. The token is stored a
 * moment after the sign-up call resolves, so an immediate call can still answer
 * UNAUTHENTICATED. Retrying is safe: every caller of this helper is a mutation
 * that either succeeds once or refuses for a meaningful reason.
 */
export async function withAuthRetry<T>(
  action: () => Promise<T>,
  options: { attempts?: number; delayMs?: number } = {},
): Promise<T> {
  const attempts = options.attempts ?? 12;
  const delayMs = options.delayMs ?? 500;
  let lastError: unknown;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await action();
    } catch (error) {
      if (!isUnauthenticatedError(error)) throw error;
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}
