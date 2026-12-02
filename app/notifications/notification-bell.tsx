"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { clearNotifications, dismissNotification, markNotificationsRead, readNotifications } from "./actions";
import { ConfirmationDialog } from "../ui/confirmation-dialog";

function notificationText(kind: string) { return ({ assignment: "assigned you to this order", comment: "commented on this order", mention: "mentioned you in a comment" } as Record<string,string>)[kind] ?? "updated this order"; }

export function NotificationBell() {
  const [data, setData] = useState<Awaited<ReturnType<typeof readNotifications>>>({ unread: 0, rows: [] });
  const [open, setOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const requestVersion = useRef(0);
  const changing = useRef(false);
  const mounted = useRef(false);
  const refresh = useCallback(async () => {
    if (changing.current) return;
    const version = ++requestVersion.current;
    try {
      const result = await readNotifications();
      if (mounted.current && version === requestVersion.current) { setData(result); setError(""); }
    } catch { if (mounted.current && version === requestVersion.current) setError("Couldn't refresh notifications."); }
  }, []);
  useEffect(() => {
    mounted.current = true;
    const initial = setTimeout(() => { void refresh(); }, 0);
    const timer = setInterval(() => { if (document.visibilityState === "visible") void refresh(); }, 15_000);
    const focus = () => { void refresh(); };
    window.addEventListener("focus", focus);
    return () => { mounted.current = false; clearTimeout(initial); clearInterval(timer); window.removeEventListener("focus", focus); };
  }, [refresh]);
  useEffect(() => {
    if (!open || clearOpen) return;
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", dismissOutside); document.removeEventListener("keydown", escape); };
  }, [open, clearOpen]);
  async function change(action: () => ReturnType<typeof readNotifications>, failure: string) {
    if (changing.current) return;
    changing.current = true; ++requestVersion.current; setBusy(true); setError("");
    try {
      const result = await action();
      if (mounted.current) setData(result);
    } catch { if (mounted.current) setError(failure); }
    finally { changing.current = false; if (mounted.current) { setBusy(false); setClearOpen(false); } }
  }
  return <div ref={containerRef} className="notification-bell">
    <button type="button" className={data.unread ? "bell-unread" : ""} aria-label={`Notifications, ${data.unread} unread`} aria-expanded={open} onClick={() => { setOpen(value => !value); void refresh(); }}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg> <span aria-hidden="true">{data.unread || ""}</span>
    </button>
    {open && <section className="notification-panel" aria-label="Notifications" aria-busy={busy}>
      <h2>Notifications</h2>
      <div className="notification-actions">
        <button type="button" disabled={busy || !data.unread} onClick={() => void change(markNotificationsRead, "Couldn't mark notifications as read.")}>Mark all as read</button>
        <button type="button" disabled={busy || !data.rows.length} onClick={() => setClearOpen(true)}>Clear all</button>
        <button type="button" onClick={() => setOpen(false)}>Close</button>
      </div>
      {error && <p role="alert">{error}</p>}
      <ul>{data.rows.map(row => <li key={row.id} className={row.read ? "" : "notification-unread"}>
        <Link href={`/orders/${row.orderId}${["comment", "mention"].includes(row.kind) ? "/updates" : ""}`}>{row.number} · {row.name}</Link>
        <p>{row.actor} {notificationText(row.kind)}.</p>
        <time dateTime={row.updatedAt}>{new Date(row.updatedAt).toLocaleString()}</time>
        <button className="notification-dismiss" type="button" disabled={busy} aria-label={`Dismiss notification for ${row.number}: ${row.name}`} onClick={() => void change(() => dismissNotification(row.id), "Couldn't dismiss this notification. Please retry.")}>Dismiss</button>
      </li>)}</ul>
      {!data.rows.length && <p>No notifications yet.</p>}
      {!!data.rows.length && <p>Showing up to 50 latest notifications.</p>}
    </section>}
    {clearOpen && <ConfirmationDialog title="Clear all notifications?" description="This removes all notifications from your bell list, including older ones not currently shown. Orders, files, comments and activity history will remain unchanged. This cannot be undone." confirmLabel="Clear all" busy={busy} onCancel={() => setClearOpen(false)} onConfirm={() => void change(clearNotifications, "Couldn't clear notifications. Please retry.")} />}
  </div>;
}
