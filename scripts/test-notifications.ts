import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { developmentCredentials } from "./development-target";
import { createDatabaseClient } from "../lib/database-client";
import { dismissUserNotifications, notifyOrderChange } from "../lib/notification-store";

async function main() {
  const db = createDatabaseClient(developmentCredentials().databaseUrl);
  const ids = Array.from({ length: 7 }, () => randomUUID());
  const [actor, assigned, assignedAdmin, outsideAdmin, outsideUser, inactive, deleted] = ids;
  const orderId = randomUUID();
  try {
    await db.appUser.createMany({ data: ids.map(id => ({ id, clerkUserId: `notification-test-${id}`, email: `${id}@example.invalid`,
      role: [assignedAdmin, outsideAdmin].includes(id) ? "ADMIN" : "USER", active: id !== inactive,
      ...(id === deleted ? { loginDeletionRequestedAt: new Date() } : {}) })) });
    await db.salesOrder.create({ data: { id: orderId, creatorId: actor, requestKey: randomUUID(), name: "Synthetic notification test",
      fields: { status: "In Progress" }, items: { create: { position: 0, description: "Retained item", quantity: "2", unitPrice: "4.95" } },
      events: { create: { actorId: actor, changes: { event: "Synthetic fixture created" } } },
      comments: { create: { authorId: actor, authorName: "Synthetic", requestKey: randomUUID(), requestHash: "synthetic", text: "Retained comment" } },
      assignments: { create: [actor, assigned, assignedAdmin, inactive, deleted].map(userId => ({ userId })) } } });
    const notify = (added: string[], changed: boolean) => db.$transaction(tx => notifyOrderChange(tx, orderId, actor, added, changed));
    await notify([assigned, assignedAdmin, outsideAdmin, inactive, deleted, actor], true);
    let alerts = await db.notification.findMany({ where: { orderId } });
    assert.deepEqual(alerts.map(n => n.recipientId).sort((left, right) => left.localeCompare(right)), [assigned, assignedAdmin].sort((left, right) => left.localeCompare(right)));
    assert.ok(alerts.every(n => n.kind === "assignment"));
    await notify([], true); await notify([], true);
    assert.equal(await db.notification.count({ where: { orderId, kind: "edit" } }), 2, "Unread edits should group within 60 seconds.");
    await db.notification.updateMany({ where: { orderId, kind: "edit" }, data: { readAt: new Date() } });
    await notify([], true);
    assert.equal(await db.notification.count({ where: { orderId, kind: "edit" } }), 4, "Read alerts must start a new group.");
    await db.orderAssignment.delete({ where: { orderId_userId: { orderId, userId: assignedAdmin } } });
    await db.notification.deleteMany({ where: { orderId } });
    await notify([], false); assert.equal(await db.notification.count({ where: { orderId } }), 0);
    await notify([], true);
    alerts = await db.notification.findMany({ where: { orderId } });
    assert.equal(alerts.length, 1); assert.equal(alerts[0].recipientId, assigned);
    const snapshot = await db.salesOrder.findUniqueOrThrow({ where: { id: orderId }, include: { items: true, events: true, comments: true, assignments: true } });
    const foreign = await db.notification.create({ data: { recipientId: outsideUser, actorId: actor, orderId, kind: "mention" } });
    assert.equal((await dismissUserNotifications(db, assigned, foreign.id)).count, 0);
    assert.equal((await dismissUserNotifications(db, assigned, alerts[0].id)).count, 1);
    assert.equal((await dismissUserNotifications(db, assigned, alerts[0].id)).count, 0);
    await assert.rejects(dismissUserNotifications(db, assigned, "not-a-uuid"), /Invalid/);
    await assert.rejects(dismissUserNotifications(db, assigned, null as never), /Invalid/);
    await db.notification.createMany({ data: Array.from({ length: 61 }, () => ({ recipientId: assigned, actorId: actor, orderId, kind: "edit" })) });
    assert.equal((await dismissUserNotifications(db, assigned)).count, 61);
    assert.ok(await db.notification.findUnique({ where: { id: foreign.id } }));
    await assert.rejects(dismissUserNotifications(db, inactive), /Active approved/);
    await assert.rejects(dismissUserNotifications(db, deleted), /Active approved/);
    await assert.rejects(dismissUserNotifications(db, randomUUID()), /Active approved/);
    assert.deepEqual(await db.salesOrder.findUniqueOrThrow({ where: { id: orderId }, include: { items: true, events: true, comments: true, assignments: true } }), snapshot);
    assert.equal(await db.orderEmail.count({ where: { orderId } }), 0);
    console.log("PASS: assignee-only User/Admin recipients, self/unassigned/inactive/deleted exclusion, grouping/read/no-op/removal, own-only idempotent dismissal, clear beyond 50, malformed/unauthorized rejection, retained order/items/comments/history/assignments, no email.");
  } finally {
    await db.notification.deleteMany({ where: { orderId } });
    await db.orderComment.deleteMany({ where: { orderId } });
    await db.orderEvent.deleteMany({ where: { orderId } });
    await db.orderAssignment.deleteMany({ where: { orderId } });
    await db.orderItem.deleteMany({ where: { orderId } });
    await db.salesOrder.deleteMany({ where: { id: orderId } });
    await db.appUser.deleteMany({ where: { id: { in: ids } } });
    await db.$disconnect();
  }
}
main().catch(() => { console.error("Notification verification failed; credentials withheld."); process.exitCode = 1; });
