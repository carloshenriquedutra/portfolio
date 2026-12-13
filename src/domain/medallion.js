export const scenes = ["source", "bronze", "silver", "gold", "correction"];

const initialBatch = [
  { id: "L-104", version: 1, code: "credit", duration: "90" },
  { id: "L-104", version: 1, code: "credit", duration: "90" },
  { id: "L-105", version: 1, code: "credit", duration: "30" },
  { id: "L-106", version: 1, code: "debit", duration: "30" },
];

const correction = { id: "L-104", version: 2, code: "credit", duration: "60" };

export function calculateMedallion(corrected) {
  const bronze = corrected ? [...initialBatch, correction] : [...initialBatch];
  const latestEntries = new Map();

  for (const { id, version, code, duration } of bronze) {
    const current = latestEntries.get(id);
    if (current && current.version >= version) continue;

    const minutes = Number(duration) * (code === "debit" ? -1 : 1);
    latestEntries.set(id, { id, version, minutes });
  }

  const silver = [...latestEntries.values()];
  const balance = silver.reduce((sum, entry) => sum + entry.minutes, 0);
  return { bronze, silver, balance };
}

export function readMedallionScene(search) {
  const params = new URLSearchParams(search);
  const requested = scenes.indexOf(params.get("step"));
  const index = Math.max(0, requested);
  return {
    index,
    corrected: requested >= 0 && (scenes[index] === "correction" || params.get("corrected") === "1"),
  };
}
