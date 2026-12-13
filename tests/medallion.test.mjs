import assert from "node:assert/strict";
import test from "node:test";
import { calculateMedallion, readMedallionScene } from "../src/domain/medallion.js";

test("Bronze preserves the duplicate and Silver counts the logical entry once", () => {
  const { bronze, silver, balance } = calculateMedallion(false);
  assert.equal(bronze.length, 4);
  assert.deepEqual(silver, [
    { id: "L-104", version: 1, minutes: 90 },
    { id: "L-105", version: 1, minutes: 30 },
    { id: "L-106", version: 1, minutes: -30 },
  ]);
  assert.equal(balance, 90);
});

test("an appended correction preserves history and yields the same balance on replay", () => {
  const initial = calculateMedallion(false);
  const corrected = calculateMedallion(true);
  assert.deepEqual(corrected.bronze.slice(0, 4), initial.bronze);
  assert.equal(corrected.bronze.length, 5);
  assert.equal(corrected.silver.length, 3);
  assert.deepEqual(corrected.silver.find(({ id }) => id === "L-104"), {
    id: "L-104", version: 2, minutes: 60,
  });
  assert.equal(corrected.balance, 60);
  assert.deepEqual(calculateMedallion(true), corrected);
});

test("links restore the active scene and correction, with Source as the fallback", () => {
  assert.deepEqual(readMedallionScene("?lang=pt-BR&step=bronze&corrected=1"), { index: 1, corrected: true });
  assert.deepEqual(readMedallionScene("?step=correction"), { index: 4, corrected: true });
  assert.deepEqual(readMedallionScene("?step=unknown&corrected=1"), { index: 0, corrected: false });
});
