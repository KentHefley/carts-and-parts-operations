type RecordValue = Record<string, unknown>;
const record = (value: unknown): RecordValue => value !== null && typeof value === "object" && !Array.isArray(value) ? value as RecordValue : {};
const text = (value: unknown) => typeof value === "string" ? value : undefined;

function accessLabel(value: unknown): string | undefined {
  const state = record(value);
  if (!["ADMIN", "USER"].includes(String(state.role)) || typeof state.active !== "boolean") return undefined;
  return `${state.role === "ADMIN" ? "Admin" : "User"}, ${state.active ? "Active" : "Inactive"}`;
}

/** Audit JSON is historical input: retain unfamiliar entries without crashing the directory. */
export function userAccessHistory(value: unknown) {
  const change = record(value);
  const before = accessLabel(change.before);
  const after = accessLabel(change.after);
  const event = text(change.action) || text(change.event);
  const employee = text(change.employee) || text(change.email) || "Employee";
  return {
    actor: text(change.actor) || "Administrator",
    description: `${employee}${event ? ` · ${event}` : ""}${before && after ? `: ${before} → ${after}` : ""}`,
  };
}
