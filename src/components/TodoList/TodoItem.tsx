import { useState } from 'react';
import type { Todo } from '../../types/todo';
import { useTodos } from '../../context/TodoContext';
import { Badge } from '../UI/Badge';
import { Button } from '../UI/Button';
import { PRIORITY_COLORS, PRIORITY_LABELS } from '../../utils/constants';
import { formatDate, isOverdue, isUpcoming } from '../../utils/dateHelpers';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

export function TodoItem({ todo, onEdit }: TodoItemProps) {
  const { toggleComplete, deleteTodo } = useTodos();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    if (window.confirm('このTODOを削除してもよろしいですか？')) {
      setIsDeleting(true);
      setTimeout(() => deleteTodo(todo.id), 200);
    }
  };

  const getDueDateColor = () => {
    if (!todo.dueDate || todo.completed) return 'text-gray-500';
    if (isOverdue(todo.dueDate)) return 'text-red-600 font-semibold';
    if (isUpcoming(todo.dueDate, 3)) return 'text-orange-500 font-medium';
    return 'text-gray-700';
  };

  return (
    <div
      className={`border border-gray-200 rounded-lg p-4 transition-all duration-200 ${
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      } ${todo.completed ? 'bg-gray-50' : 'bg-white hover:shadow-md'}`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`text-lg font-medium ${
                todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
              }`}
            >
              {todo.title}
            </h3>
            <div className="flex gap-2 flex-shrink-0">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onEdit(todo)}
                disabled={todo.completed}
              >
                編集
              </Button>
              <Button size="sm" variant="danger" onClick={handleDelete}>
                削除
              </Button>
            </div>
          </div>

          {todo.description && (
            <p className={`mt-1 text-sm ${todo.completed ? 'text-gray-400' : 'text-gray-600'}`}>
              {todo.description}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="priority" className={PRIORITY_COLORS[todo.priority]}>
              {PRIORITY_LABELS[todo.priority]}
            </Badge>
            <Badge variant="category">{todo.category}</Badge>
            {todo.dueDate && (
              <span className={`text-sm ${getDueDateColor()}`}>
                📅 {formatDate(todo.dueDate)}
                {isOverdue(todo.dueDate) && !todo.completed && ' (期限切れ)'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
