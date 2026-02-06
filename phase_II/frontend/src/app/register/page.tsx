'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import RegisterForm from '../../components/RegisterForm/RegisterForm';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';

const RegisterPage: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleSuccess = () => {
    alert('Registration successful! Please log in.');
    router.push('/login');
  };

  const handleError = (error: string) => {
    alert(`Registration error: ${error}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8">
        <div className="text-center">
          <h2 className="mt-6 text-2xl font-bold text-gray-900">
            Create a new account
          </h2>
        </div>

        <div className="mt-8">
          <RegisterForm onSuccess={handleSuccess} onError={handleError} />
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;