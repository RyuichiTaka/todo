import { useState } from 'react';
import type { Todo } from './types/todo';
import { TodoProvider } from './context/TodoContext';
import { Header } from './components/Layout/Header';
import { Footer } from './components/Layout/Footer';
import { TodoForm } from './components/TodoForm/TodoForm';
import { TodoList } from './components/TodoList/TodoList';
import { FilterBar } from './components/Filters/FilterBar';

function App() {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  return (
    <TodoProvider>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* TODO Form */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6 sticky top-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  {editingTodo ? 'TODOを編集' : '新しいTODO'}
                </h2>
                <TodoForm editingTodo={editingTodo} onCancelEdit={handleCancelEdit} />
              </div>
            </div>

            {/* TODO List */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                <FilterBar />
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">TODOリスト</h2>
                  <TodoList onEditTodo={handleEditTodo} />
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </TodoProvider>
  );
}

export default App;
