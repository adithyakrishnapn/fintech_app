import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Payment from './pages/Payment.jsx'
import UserDashboard from './pages/UserDashboard.jsx'
import Send from './pages/Send.jsx'
import ExternalPayment from './pages/ExternalPayment.jsx'
import PaymentsHistory from './pages/PaymentsHistory.jsx'
import Chat from './pages/Chat.jsx'
import Layout from './components/Layout.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { ToastContainer } from "react-toastify";
import Request from './pages/Request.jsx'
import Pay from './pages/Pay.jsx'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div className="h-screen flex items-center justify-center text-white">Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AppKeywords = () => {
  return (
    <>
      <ToastContainer />
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* Public pay route for shared links */}
          <Route path="/pay" element={<Pay />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/payment" element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          } />
          <Route path="/request" element={
            <ProtectedRoute>
              <Request />
            </ProtectedRoute>
          } />
          <Route path="/send" element={
            <ProtectedRoute>
              <Send />
            </ProtectedRoute>
          } />
          <Route path="/external" element={
            <ProtectedRoute>
              <ExternalPayment />
            </ProtectedRoute>
          } />
          <Route path="/history" element={
            <ProtectedRoute>
              <PaymentsHistory />
            </ProtectedRoute>
          } />
          <Route path="/chat" element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          } />
        </Routes>
      </Layout>
    </>
  )
}

function App() {
  return <AppKeywords />
}

export default App;