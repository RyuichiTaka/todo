export const Priority = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const;

export type Priority = typeof Priority[keyof typeof Priority];

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category: string;
  dueDate?: string; // ISO 8601 format
  createdAt: string;
  updatedAt: string;
}

export interface TodoFormData {
  title: string;
  description?: string;
  priority: Priority;
  category: string;
  dueDate?: string;
}

export interface FilterOptions {
  priority?: Priority | 'all';
  category?: string | 'all';
  status?: 'all' | 'completed' | 'active';
  showOverdue?: boolean;
}

export interface TodoContextType {
  todos: Todo[];
  addTodo: (todo: TodoFormData) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  filters: FilterOptions;
  setFilters: (filters: FilterOptions) => void;
  filteredTodos: Todo[];
  categories: string[];
}
