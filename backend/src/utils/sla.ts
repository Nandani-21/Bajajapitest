export const allowedTransitions: Record<string, string[]> = {
  open: ['in_progress'],
  in_progress: ['resolved', 'open'],
  resolved: ['in_progress', 'closed'],
  closed: ['resolved'],
};

export function isValidTransition(from: string, to: string): boolean {
  return allowedTransitions[from]?.includes(to) ?? false;
}

export const slaTargets: Record<string, number> = {
  urgent: 60,
  high: 240,
  medium: 1440,
  low: 4320,
};

export function calculateSLAStatus(
  createdAt: Date,
  priority: string,
  resolvedAt?: Date | null
): { ageMinutes: number; slaBreached: boolean } {
  const referenceTime = resolvedAt || new Date();
  const ageMs = referenceTime.getTime() - createdAt.getTime();
  const ageMinutes = Math.floor(ageMs / (1000 * 60));
  const targetMinutes = slaTargets[priority] || slaTargets.low;
  const slaBreached = ageMinutes > targetMinutes;

  return { ageMinutes, slaBreached };
}
