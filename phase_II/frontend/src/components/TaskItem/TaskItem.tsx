'use client';

import React from 'react';
import { Task } from '../../../../../shared/types/Task';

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
    <li className="p-4 hover:bg-gray-50 transition-colors duration-150">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={task.is_completed}
            onChange={handleToggle}
            className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
          />
          <span
            className={`ml-3 text-gray-700 ${task.is_completed ? 'line-through text-gray-400' : ''}`}
          >
            {task.title}
          </span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>
      {task.description && (
        <p className={`mt-1 ml-8 text-sm ${task.is_completed ? 'text-gray-400' : 'text-gray-500'}`}>
          {task.description}
        </p>
      )}
      <p className="mt-1 ml-8 text-xs text-gray-400">
        Created: {new Date(task.created_at).toLocaleDateString()}
      </p>
    </li>
  );
};

export default TaskItem;