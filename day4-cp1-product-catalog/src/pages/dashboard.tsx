import React from "react";
import { useAuth } from "../context/useAuth";

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Dashboard
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
            Profile
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            Username: {user?.username}
          </p>
          <p className="text-gray-700 dark:text-gray-300">Name: {user?.name}</p>
        </div>
        <div className="card p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
            Quick Actions
          </h3>
          <ul className="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300">
            <li>View orders (demo)</li>
            <li>Manage products (demo)</li>
            <li>Settings (coming soon)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
