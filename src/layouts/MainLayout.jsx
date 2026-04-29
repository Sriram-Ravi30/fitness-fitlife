import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import { Zap } from 'lucide-react';

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-light-50 dark:bg-dark-950">
      <Sidebar />
      <main className="md:ml-64 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary dark:from-dark-900 dark:to-dark-800 flex items-center justify-center p-4">
      <Outlet />
    </div>
  );
};
