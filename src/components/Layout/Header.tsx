import { useTodos } from '../../context/TodoContext';

export function Header() {
  const { todos } = useTodos();

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const overdueTodos = todos.filter(
    todo => todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date()
  ).length;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">TODO アプリ</h1>
            <p className="mt-1 text-sm text-gray-500">タスクを管理して生産性を向上させましょう</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{activeTodos}</div>
              <div className="text-gray-600">アクティブ</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{completedTodos}</div>
              <div className="text-gray-600">完了</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{overdueTodos}</div>
              <div className="text-gray-600">期限切れ</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
