import { useTodos } from '../../context/TodoContext';
import { Priority } from '../../types/todo';
import { PRIORITY_LABELS } from '../../utils/constants';
import { Button } from '../UI/Button';

export function FilterBar() {
  const { filters, setFilters, categories } = useTodos();

  const handlePriorityChange = (priority: Priority | 'all') => {
    setFilters({ ...filters, priority });
  };

  const handleCategoryChange = (category: string) => {
    setFilters({ ...filters, category });
  };

  const handleStatusChange = (status: 'all' | 'completed' | 'active') => {
    setFilters({ ...filters, status });
  };

  const handleOverdueToggle = () => {
    setFilters({ ...filters, showOverdue: !filters.showOverdue });
  };

  const handleClearFilters = () => {
    setFilters({
      priority: 'all',
      category: 'all',
      status: 'all',
      showOverdue: false,
    });
  };

  const hasActiveFilters =
    filters.priority !== 'all' ||
    filters.category !== 'all' ||
    filters.status !== 'all' ||
    filters.showOverdue;

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Priority Filter */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">優先度:</label>
            <select
              value={filters.priority || 'all'}
              onChange={(e) => handlePriorityChange(e.target.value as Priority | 'all')}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">すべて</option>
              {Object.values(Priority).map((p) => (
                <option key={p} value={p}>
                  {PRIORITY_LABELS[p]}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">カテゴリ:</label>
            <select
              value={filters.category || 'all'}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">すべて</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">ステータス:</label>
            <select
              value={filters.status || 'all'}
              onChange={(e) => handleStatusChange(e.target.value as 'all' | 'completed' | 'active')}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">すべて</option>
              <option value="active">アクティブ</option>
              <option value="completed">完了</option>
            </select>
          </div>

          {/* Overdue Toggle */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.showOverdue || false}
              onChange={handleOverdueToggle}
              className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
            />
            <span className="text-sm font-medium text-gray-700">期限切れのみ</span>
          </label>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <Button size="sm" variant="secondary" onClick={handleClearFilters}>
            フィルタをクリア
          </Button>
        )}
      </div>
    </div>
  );
}
