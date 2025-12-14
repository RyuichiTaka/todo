import type { Todo, FilterOptions } from '../types/todo';
import { Priority } from '../types/todo';
import { isOverdue } from './dateHelpers';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function sortTodos(todos: Todo[]): Todo[] {
  return [...todos].sort((a, b) => {
    const aOverdue = a.dueDate && !a.completed && isOverdue(a.dueDate);
    const bOverdue = b.dueDate && !b.completed && isOverdue(b.dueDate);

    if (aOverdue && !bOverdue) return -1;
    if (!aOverdue && bOverdue) return 1;

    const priorityOrder = { [Priority.HIGH]: 3, [Priority.MEDIUM]: 2, [Priority.LOW]: 1 };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (priorityDiff !== 0) return priorityDiff;

    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }
    if (a.dueDate && !b.dueDate) return -1;
    if (!a.dueDate && b.dueDate) return 1;

    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export function filterTodos(todos: Todo[], filters: FilterOptions): Todo[] {
  let result = [...todos];

  if (filters.status === 'completed') {
    result = result.filter(todo => todo.completed);
  } else if (filters.status === 'active') {
    result = result.filter(todo => !todo.completed);
  }

  if (filters.priority && filters.priority !== 'all') {
    result = result.filter(todo => todo.priority === filters.priority);
  }

  if (filters.category && filters.category !== 'all') {
    result = result.filter(todo => todo.category === filters.category);
  }

  if (filters.showOverdue) {
    result = result.filter(todo => todo.dueDate && !todo.completed && isOverdue(todo.dueDate));
  }

  return sortTodos(result);
}

export function extractCategories(todos: Todo[]): string[] {
  const categories = new Set(todos.map(todo => todo.category));
  return Array.from(categories).filter(cat => cat.trim() !== '').sort();
}
