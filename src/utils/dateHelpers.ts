export function isOverdue(dueDate: string): boolean {
  const due = new Date(dueDate);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  return due < now;
}

export function isUpcoming(dueDate: string, days: number = 3): boolean {
  const due = new Date(dueDate);
  const now = new Date();
  const future = new Date();
  future.setDate(future.getDate() + days);

  now.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  future.setHours(0, 0, 0, 0);

  return due >= now && due <= future;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();

  const isToday = date.toDateString() === now.toDateString();

  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isTomorrow = date.toDateString() === tomorrow.toDateString();

  if (isToday) return 'Today';
  if (isTomorrow) return 'Tomorrow';

  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function getDaysUntil(dateString: string): number {
  const due = new Date(dateString);
  const now = new Date();

  now.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  const diffTime = due.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}
