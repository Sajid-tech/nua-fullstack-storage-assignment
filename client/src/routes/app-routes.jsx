import LoadingBar from "@/components/loader/loading-bar";
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import NotFound from "@/app/errors/not-found";

const Login = lazy(() => import("@/app/auth/login")); 

const SignUp = lazy(() => import("@/app/auth/sign-up"));
const Dashboard = lazy(() => import("@/app/dashboard/dashboard"));
const AuDitLogs = lazy(() => import("@/app/audit/audit-logs"));
const SharedFileView = lazy(() => import("@/app/files/shared-view"));
const AuthRoute = lazy(() => import("./auth-route"));
const ProtectedRoute = lazy(() => import("./protected-route"));

function AppRoutes() {
  return (
    <Routes>
      {/* Public / Auth Routes */}
      <Route path="/" element={<AuthRoute />}>
        <Route path="/" element={
           <Suspense fallback={<LoadingBar />}>
              <Login />
           </Suspense>
        } />
        <Route path="/signup" element={
           <Suspense fallback={<LoadingBar />}>
              <SignUp />
           </Suspense>
        } />
      </Route>

      {/* Semi-Protected / Public Shared Link */}
      <Route path="/shared/:token" element={
          <Suspense fallback={<LoadingBar />}>
             <SharedFileView />
          </Suspense>
      } />

      {/* Protected Routes */}
      <Route path="/" element={<ProtectedRoute />}>
        <Route path="/home" element={
            <Suspense fallback={<LoadingBar />}>
              <Dashboard />
            </Suspense>
          } 
        />
        <Route path="/logs" element={
            <Suspense fallback={<LoadingBar />}>
              <AuDitLogs />
            </Suspense>
          } 
        />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Suspense fallback={<LoadingBar />}><NotFound /></Suspense>} />
    </Routes>
  );
}

export default AppRoutes;
