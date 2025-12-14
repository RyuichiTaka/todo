import { useState, useEffect } from 'react';
import type { Todo } from '../../types/todo';
import { Priority } from '../../types/todo';
import { useTodos } from '../../context/TodoContext';
import { Input } from '../UI/Input';
import { Select } from '../UI/Select';
import { Button } from '../UI/Button';
import { PRIORITY_LABELS, DEFAULT_CATEGORIES } from '../../utils/constants';

interface TodoFormProps {
  editingTodo: Todo | null;
  onCancelEdit: () => void;
}

export function TodoForm({ editingTodo, onCancelEdit }: TodoFormProps) {
  const { addTodo, updateTodo, categories } = useTodos();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.MEDIUM);
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description || '');
      setPriority(editingTodo.priority);
      setCategory(editingTodo.category);
      setDueDate(editingTodo.dueDate || '');
    }
  }, [editingTodo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('タイトルを入力してください');
      return;
    }

    if (!category.trim()) {
      alert('カテゴリを選択または入力してください');
      return;
    }

    const todoData = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category: category.trim(),
      dueDate: dueDate || undefined,
    };

    if (editingTodo) {
      updateTodo(editingTodo.id, todoData);
      onCancelEdit();
    } else {
      addTodo(todoData);
    }

    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority(Priority.MEDIUM);
    setCategory('');
    setDueDate('');
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  const allCategories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...categories])
  ).sort();

  const priorityOptions = Object.values(Priority).map((p) => ({
    value: p,
    label: PRIORITY_LABELS[p],
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="タイトル"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="TODOのタイトル"
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          説明
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="詳細な説明（任意）"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      <Select
        label="優先度"
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        options={priorityOptions}
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          カテゴリ <span className="text-red-500">*</span>
        </label>
        <input
          list="categories"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="カテゴリを選択または入力"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
        <datalist id="categories">
          {allCategories.map((cat) => (
            <option key={cat} value={cat} />
          ))}
        </datalist>
      </div>

      <Input
        label="期限"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <div className="flex gap-2 pt-2">
        <Button type="submit" variant="primary" className="flex-1">
          {editingTodo ? '更新' : '追加'}
        </Button>
        {editingTodo && (
          <Button type="button" variant="secondary" onClick={handleCancel}>
            キャンセル
          </Button>
        )}
      </div>
    </form>
  );
}
