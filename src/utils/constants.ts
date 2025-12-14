import { Priority } from '../types/todo';

export const STORAGE_KEY = 'todo-app-data';

export const PRIORITY_COLORS: Record<Priority, string> = {
  [Priority.HIGH]: 'bg-red-100 text-red-800 border-red-300',
  [Priority.MEDIUM]: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  [Priority.LOW]: 'bg-green-100 text-green-800 border-green-300',
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  [Priority.HIGH]: 'High',
  [Priority.MEDIUM]: 'Medium',
  [Priority.LOW]: 'Low',
};

export const DEFAULT_CATEGORIES = [
  'Work',
  'Personal',
  'Shopping',
  'Health',
  'Study',
  'Other',
];
