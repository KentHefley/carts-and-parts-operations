import { Prisma, PrismaClient } from "../generated/prisma/client";

// Called under the order row lock, in the same transaction as the saved change.
export async function notifyOrderChange(transaction: Prisma.TransactionClient, orderId: string, actorId: string, addedIds: string[], fieldsChanged: boolean) {
  const now = new Date();
  const recipients = await transaction.appUser.findMany({ where: { active: true, loginDeletedAt: null, loginDeletionRequestedAt: null,
    id: { not: actorId }, assignments: { some: { orderId } } }, select: { id: true } });
  for (const recipient of recipients) {
    if (addedIds.includes(recipient.id)) {
      await transaction.notification.create({ data: { recipientId: recipient.id, actorId, orderId, kind: "assignment", updatedAt: now } });
    } else if (fieldsChanged) {
      const recent = await transaction.notification.findFirst({ where: { recipientId: recipient.id, actorId, orderId, kind: "edit", readAt: null, updatedAt: { gte: new Date(now.getTime() - 60_000) } }, orderBy: { updatedAt: "desc" } });
      if (recent) await transaction.notification.update({ where: { id: recent.id }, data: { updatedAt: now } });
      else await transaction.notification.create({ data: { recipientId: recipient.id, actorId, orderId, kind: "edit", updatedAt: now } });
    }
  }
}

// Only inbox rows belonging to this account are removed; company records remain intact.
export async function dismissUserNotifications(database: PrismaClient, actorId: string, id?: string) {
  if (id !== undefined && (typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))) throw new Error("Invalid notification.");
  return database.$transaction(async transaction => {
    const actor = await transaction.appUser.findUnique({ where: { id: actorId }, select: { active: true, loginDeletedAt: true, loginDeletionRequestedAt: true } });
    if (!actor?.active || actor.loginDeletedAt || actor.loginDeletionRequestedAt) throw new Error("Active approved access is required.");
    return transaction.notification.deleteMany({ where: { recipientId: actorId, ...(id ? { id } : {}) } });
  });
}
