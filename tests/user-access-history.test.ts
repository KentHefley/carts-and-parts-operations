import assert from "node:assert/strict";
import { test } from "node:test";
import { userAccessHistory } from "../lib/user-access-history";

test("existing role changes retain their names and access transition", () => {
  assert.deepEqual(userAccessHistory({ actor: "Kent", employee: "Employee", before: { role: "USER", active: true }, after: { role: "ADMIN", active: true } }), { actor: "Kent", description: "Employee: User, Active → Admin, Active" });
});

test("manual account approval entry renders without assuming a role transition", () => {
  assert.deepEqual(userAccessHistory({ event: "Super Admin approved existing verified Clerk account", email: "accounting@example.com", role: { before: null, after: "USER" }, active: { before: null, after: true } }), { actor: "Administrator", description: "accounting@example.com · Super Admin approved existing verified Clerk account" });
});

test("unrecognized and incomplete audit data cannot crash the directory", () => {
  for (const value of [null, [], "old entry", {}, { before: null, after: { role: "ADMIN" } }]) {
    assert.equal(userAccessHistory(value).description, "Employee");
  }
});
