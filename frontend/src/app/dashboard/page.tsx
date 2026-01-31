'use client';

import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../../services/auth';
import { Task } from '../../../../shared/types/Task';
import TaskForm from '../../components/TaskForm/TaskForm';
import TaskList from '../../components/TaskList/TaskList';
import { useRouter } from 'next/navigation';

const DashboardPage: React.FC = () => {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getCurrentUser();
        setUser({ id: userData.id, email: userData.email });
      } catch (error) {
        // If user is not authenticated, redirect to login
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  const handleTaskAdded = (task: Task) => {
    // The TaskList component will refresh the tasks automatically
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null; // Redirect is handled in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Todo Dashboard</h1>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700 mr-4">Welcome, {user.email}</span>
              <button
                onClick={() => {
                  // Handle logout
                  localStorage.removeItem('authToken');
                  router.push('/login');
                }}
                className="ml-4 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Add New Task</h2>
            <TaskForm onTaskAdded={handleTaskAdded} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Tasks</h2>
            <TaskList userId={user.id} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;