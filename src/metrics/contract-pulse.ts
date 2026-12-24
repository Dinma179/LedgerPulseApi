export interface PulseSample {
  contractId: string;
  calls: number;
  errors: number;
  storageBytes: number;
}

export interface PulseRule {
  maxErrors?: number;
  maxStorageBytes?: number;
}

export function evaluatePulse(sample: PulseSample, rule: PulseRule): string[] {
  const alerts: string[] = [];
  if (rule.maxErrors !== undefined && sample.errors > rule.maxErrors) {
    alerts.push(`error spike on ${sample.contractId}: ${sample.errors}`);
  }
  if (rule.maxStorageBytes !== undefined && sample.storageBytes > rule.maxStorageBytes) {
    alerts.push(`storage growth on ${sample.contractId}: ${sample.storageBytes}`);
  }
  return alerts;
}
