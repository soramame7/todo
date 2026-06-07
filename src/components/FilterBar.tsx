import { FilterType } from '../types';

const LABELS: Record<FilterType, string> = {
  all: 'すべて',
  active: '未完了',
  completed: '完了',
};

interface Props {
  filter: FilterType;
  activeCount: number;
  completedCount: number;
  onFilterChange: (f: FilterType) => void;
  onClearCompleted: () => void;
}

export function FilterBar({ filter, activeCount, completedCount, onFilterChange, onClearCompleted }: Props) {
  return (
    <div className="filter-bar">
      <span className="item-count">{activeCount} 件残り</span>

      <div className="filters">
        {(Object.keys(LABELS) as FilterType[]).map(f => (
          <button
            key={f}
            className={`filter-btn${filter === f ? ' active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {LABELS[f]}
          </button>
        ))}
      </div>

      <button
        className={`clear-btn${completedCount === 0 ? ' hidden' : ''}`}
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        完了を削除
      </button>
    </div>
  );
}
