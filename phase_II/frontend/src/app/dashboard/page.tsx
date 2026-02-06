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
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-xl font-bold text-gray-900">TodoApp</span>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700 mr-4">Hi, {user.email.split('@')[0]}</span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white p-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Tasks</h1>
          </div>

          <div className="space-y-6">
            <TaskForm onTaskCreated={handleTaskCreated} onError={handleError} />
            <TaskList userId={user.id} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;