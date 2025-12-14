import { createContext, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Todo, TodoFormData, FilterOptions, TodoContextType } from '../types/todo';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, filterTodos, extractCategories } from '../utils/todoHelpers';
import { STORAGE_KEY } from '../utils/constants';

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function useTodos(): TodoContextType {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}

interface TodoProviderProps {
  children: ReactNode;
}

export function TodoProvider({ children }: TodoProviderProps) {
  const [todos, setTodos] = useLocalStorage<Todo[]>(STORAGE_KEY, []);
  const [filters, setFilters] = useLocalStorage<FilterOptions>('todo-filters', {
    priority: 'all',
    category: 'all',
    status: 'all',
    showOverdue: false,
  });

  const addTodo = (todoData: TodoFormData) => {
    const newTodo: Todo = {
      id: generateId(),
      ...todoData,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const updateTodo = (id: string, updates: Partial<Todo>) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, ...updates, updatedAt: new Date().toISOString() }
          : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
          : todo
      )
    );
  };

  const filteredTodos = useMemo(() => filterTodos(todos, filters), [todos, filters]);

  const categories = useMemo(() => extractCategories(todos), [todos]);

  const value: TodoContextType = {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    filters,
    setFilters,
    filteredTodos,
    categories,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
