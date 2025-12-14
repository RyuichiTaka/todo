import type { Todo } from '../../types/todo';
import { useTodos } from '../../context/TodoContext';
import { TodoItem } from './TodoItem';
import { EmptyState } from './EmptyState';

interface TodoListProps {
  onEditTodo: (todo: Todo) => void;
}

export function TodoList({ onEditTodo }: TodoListProps) {
  const { filteredTodos, filters } = useTodos();

  const hasActiveFilters =
    filters.priority !== 'all' ||
    filters.category !== 'all' ||
    filters.status !== 'all' ||
    (filters.showOverdue ?? false);

  if (filteredTodos.length === 0) {
    return <EmptyState hasFilters={hasActiveFilters} />;
  }

  return (
    <div className="space-y-3">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onEdit={onEditTodo} />
      ))}
    </div>
  );
}
