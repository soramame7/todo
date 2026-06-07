import { useState, KeyboardEvent } from 'react';

interface Props {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      onAdd(value);
      setValue('');
    }
  };

  return (
    <div className="input-wrapper">
      <span className="input-icon">＋</span>
      <input
        type="text"
        className="todo-input"
        placeholder="タスクを追加... (Enter で確定)"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
    </div>
  );
}
