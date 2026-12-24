import { describe, expect, it } from "vitest";
import { evaluatePulse } from "../../src/metrics/contract-pulse";

describe("LedgerPulseApi contract alerts", () => {
  const sample = { contractId: "C_TEST", calls: 12, errors: 3, storageBytes: 900 };

  it("fires only when a threshold is crossed", () => {
    expect(evaluatePulse(sample, { maxErrors: 5, maxStorageBytes: 1000 })).toEqual([]);
    expect(evaluatePulse(sample, { maxErrors: 2, maxStorageBytes: 1000 })).toEqual([
      "error spike on C_TEST: 3",
    ]);
  });

  it("reports both error and storage alerts together", () => {
    expect(evaluatePulse(sample, { maxErrors: 1, maxStorageBytes: 500 })).toHaveLength(2);
  });
});
