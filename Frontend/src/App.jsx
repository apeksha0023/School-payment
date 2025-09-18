import React, { useContext } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import TransactionsPage from "./pages/TransactionsPage";
import SchoolTransactions from "./pages/SchoolTransactions";
import StatusCheck from "./pages/StatusCheck";
import DarkToggle from "./components/DarkToggle";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthContext } from "./context/AuthContext";

// ✅ Protected Route wrapper
function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-800 shadow px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-bold text-lg">School Payments</Link>
          {user && (
            <>
              <Link to="/" className="text-sm">Transactions</Link>
              <Link to="/school" className="text-sm">By School</Link>
              <Link to="/status" className="text-sm">Check Status</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <DarkToggle />
          {user ? (
            <>
              <span className="text-sm">Hi, {user.username}</span>
              <button
                onClick={logout}
                className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}
        </div>
      </nav>

      {/* Routes */}
      <main className="p-6">
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/" replace />}
          />
          <Route
            path="/register"
            element={!user ? <Register /> : <Navigate to="/" replace />}
          />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <TransactionsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/school"
            element={
              <PrivateRoute>
                <SchoolTransactions />
              </PrivateRoute>
            }
          />
          <Route
            path="/status"
            element={
              <PrivateRoute>
                <StatusCheck />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
