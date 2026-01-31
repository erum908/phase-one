'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import TaskList from '../../components/TaskList/TaskList';
import TaskForm from '../../components/TaskForm/TaskForm';
import { useAuth } from '../../context/AuthContext';

const DashboardPage: React.FC = () => {
  const router = useRouter();
  const { user, logout } = useAuth();

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleLogout = () => {
    logout();
  };

  const handleTaskCreated = () => {
    // Optionally refresh the task list or show a success message
  };

  const handleError = (error: string) => {
    alert(`Error: ${error}`);
  };

  if (!user) {
    return null; // Render nothing while redirecting
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Todo App</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 gap-6">
            <TaskForm onTaskCreated={handleTaskCreated} onError={handleError} />
            <TaskList userId={user.id} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;