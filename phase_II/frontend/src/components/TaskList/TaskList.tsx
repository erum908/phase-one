'use client';

import React, { useEffect, useState } from 'react';
import TaskItem from '../TaskItem/TaskItem';
import { Task } from '../../../../../shared/types/Task';
import { taskService } from '../../services/tasks';
import { getErrorMessage } from '../../utils/errorHandler';

interface TaskListProps {
  userId: number;
}

const TaskList: React.FC<TaskListProps> = ({ userId }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err: any) {
      setError(getErrorMessage(err) || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleCompletion = async (taskId: number) => {
    try {
      const updatedTask = await taskService.toggleTaskCompletion(taskId);
      setTasks(tasks.map(task =>
        task.id === taskId ? updatedTask : task
      ));
    } catch (err: any) {
      console.error('Failed to toggle task:', getErrorMessage(err), err);
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await taskService.deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (err: any) {
      console.error('Failed to delete task:', getErrorMessage(err), err);
    }
  };

  if (loading) return (
    <div className="bg-white p-6">
      <p>Loading your tasks...</p>
    </div>
  );

  if (error) return (
    <div className="bg-white p-6">
      <p className="text-red-500">Error: {error}</p>
      <button
        onClick={fetchTasks}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        Retry
      </button>
    </div>
  );

  return (
    <div className="bg-white p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Your Tasks</h2>

      {tasks.length === 0 ? (
        <div className="text-center py-8">
          <h3 className="text-lg font-medium text-gray-900 mb-1">No tasks yet</h3>
          <p className="text-gray-500">Get started by creating a new task</p>
        </div>
      ) : (
        <ul className="divide-y divide-gray-200">
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleCompletion={handleToggleCompletion}
              onDelete={handleDeleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;