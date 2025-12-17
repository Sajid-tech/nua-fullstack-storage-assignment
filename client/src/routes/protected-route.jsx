import React from "react";
import Navbar from "@/components/layout/navbar";
import DashboardSkeleton from "@/components/skeleton-loader/dashboard-skeleton";
import useAuth from "@/hooks/api/use-auth";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const { data: authData, isLoading } = useAuth();
  const user = authData?.user;
  console.log(user)

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return user ? (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-8 max-w-[1600px] mx-auto">
        <Outlet />
      </div>
    </div>
  ) : (
    <Navigate to="/" replace />
  );
};

export default ProtectedRoute;
