'use client';

import React from 'react';
import { Task } from '@shared/types/Task';

interface TaskItemProps {
  task: Task;
  onToggleCompletion: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleCompletion, onDelete }) => {
  const handleToggle = () => {
    onToggleCompletion(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  return (
    <li className="py-4 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={task.is_completed}
            onChange={handleToggle}
            className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
          />
          <span
            className={`ml-3 ${task.is_completed ? 'line-through text-gray-400' : 'text-gray-700'}`}
          >
            {task.title}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleDelete}
            className="inline-flex items-center p-1 border border-transparent rounded-full text-red-500 hover:text-red-700"
            title="Delete task"
          >
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      {task.description && (
        <p className={`ml-7 mt-1 text-sm ${task.is_completed ? 'text-gray-400' : 'text-gray-500'}`}>
          {task.description}
        </p>
      )}
    </li>
  );
};

export default TaskItem;