import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { FilterBar } from './components/FilterBar';
import './index.css';

export default function App() {
  const {
    todos,
    totalCount,
    activeCount,
    completedCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
  } = useTodos();

  const emptyMessage =
    totalCount === 0
      ? 'タスクを追加してください'
      : filter === 'active'
        ? '未完了のタスクはありません'
        : '完了したタスクはありません';

  return (
    <div className="app">
      <h1 className="app-title">TODO</h1>

      <div className="card">
        <TodoInput onAdd={addTodo} />

        {todos.length > 0 ? (
          <ul className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </ul>
        ) : (
          <p className="empty-state">{emptyMessage}</p>
        )}

        {totalCount > 0 && (
          <FilterBar
            filter={filter}
            activeCount={activeCount}
            completedCount={completedCount}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        )}
      </div>

      <p className="hint">ダブルクリックでタスクを編集</p>
    </div>
  );
}
