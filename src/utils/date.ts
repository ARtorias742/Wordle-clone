export function getTodayString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export function isToday(dateString: string): boolean {
  return dateString === getTodayString();
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getDaysSinceEpoch(date: Date = new Date()): number {
  const epoch = new Date('2024-01-01');
  return Math.floor((date.getTime() - epoch.getTime()) / 86400000);
}