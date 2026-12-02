"use server";
import { orderNumber } from "../../lib/order-number";

import { requireApprovedUser } from "../../lib/access";
import { getDatabase } from "../../lib/db";
import { dismissUserNotifications } from "../../lib/notification-store";

export async function readNotifications() {
  const user = await requireApprovedUser();
  const database = getDatabase();
  const [unread, rows] = await Promise.all([
    database.notification.count({ where: { recipientId: user.id, readAt: null, order: { deletedAt: null } } }),
    database.notification.findMany({ where: { recipientId: user.id, order: { deletedAt: null } }, orderBy: { updatedAt: "desc" }, take: 50, include: { actor: { select: { email: true, displayName: true } }, order: { select: { number: true, name: true } } } }),
  ]);
  return { unread, rows: rows.map(row => ({ id: row.id, orderId: row.orderId, number: orderNumber(row.order.number), name: row.order.name ?? "Sales Order", actor: row.actor.displayName || row.actor.email, kind: row.kind, read: row.readAt !== null, updatedAt: row.updatedAt.toISOString() })) };
}

export async function markNotificationsRead() {
  const user = await requireApprovedUser();
  await getDatabase().notification.updateMany({ where: { recipientId: user.id, readAt: null, order: { deletedAt: null } }, data: { readAt: new Date() } });
  return readNotifications();
}

export async function dismissNotification(id: string) {
  const user = await requireApprovedUser();
  if (typeof id !== "string" || !id) throw new Error("Choose a notification.");
  await dismissUserNotifications(getDatabase(), user.id, id);
  return readNotifications();
}

export async function clearNotifications() {
  const user = await requireApprovedUser();
  await dismissUserNotifications(getDatabase(), user.id);
  return readNotifications();
}
