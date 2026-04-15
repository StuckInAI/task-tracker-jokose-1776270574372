'use client';

import { useState } from 'react';
import { Priority } from '@/app/page';

interface AddTodoProps {
  onAdd: (text: string, priority: Priority) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText('');
    setPriority('medium');
  };

  const priorityOptions: { value: Priority; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'text-green-600' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
    { value: 'high', label: 'High', color: 'text-red-600' }
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl shadow-lg border-2 transition-all duration-200 mb-4 ${
        focused ? 'border-indigo-400 shadow-indigo-100 shadow-xl' : 'border-transparent'
      }`}
    >
      <div className="flex items-center gap-3 p-4">
        <span className="text-2xl">✏️</span>
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Add a new task..."
          className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-base bg-transparent"
        />
      </div>
      <div className="flex items-center justify-between px-4 pb-4 gap-3">
        <div className="flex items-center gap-1 bg-gray-50 rounded-xl p-1">
          {priorityOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setPriority(opt.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                priority === opt.value
                  ? 'bg-white shadow-sm ' + opt.color
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button
          type="submit"
          disabled={!text.trim()}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-xl font-semibold text-sm hover:from-indigo-600 hover:to-purple-600 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
