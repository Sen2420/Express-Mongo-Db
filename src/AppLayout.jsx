import React from "react";
import { Link, Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <h1 className="text-3xl font-bold text-center py-6 text-blue-700">
        Employee Dashboard
      </h1>

      <nav className="flex justify-center gap-6 bg-white shadow-md py-4 mb-6">
        <Link
          to="/"
          className="text-blue-600 font-medium hover:text-blue-800 transition duration-200"
        >
          All Employees
        </Link>
        <Link
          to="/add"
          className="text-blue-600 font-medium hover:text-blue-800 transition duration-200"
        >
          Add Employee
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto px-4">
        <Outlet />
      </div>
    </div>
  );
};

export default AppLayout;
