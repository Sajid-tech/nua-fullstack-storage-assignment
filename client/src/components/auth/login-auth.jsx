import React, { useState, useEffect, useRef } from 'react';
import { Eye, EyeOff, Lock, Mail, Loader2 } from 'lucide-react';
import api from '../../api';
import Cookies from 'js-cookie';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const LoginAuth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const emailInputRef = useRef(null);
  const navigate = useNavigate();

  const loadingMessages = [
    "Verifying credentials...",
    "Securely logging in...",
    "Preparing your dashboard...",
  ];

  useEffect(() => {
    let messageIndex = 0;
    let intervalId;

    if (isLoading) {
      setLoadingMessage(loadingMessages[0]);
      intervalId = setInterval(() => {
        messageIndex = (messageIndex + 1) % loadingMessages.length;
        setLoadingMessage(loadingMessages[messageIndex]);
      }, 800);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isLoading]);

  // Auto-focus on email input
  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  // Handle Enter key press
  const handleKeyPress = (event) => {
    if (event.key === "Enter" && !isLoading) {
      handleSubmit(event);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validate inputs
    if (!email.trim() || !password.trim()) {
      toast.error("Please enter both email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await api.auth.login({ email, password });

      if (res.data.success) {
        const { token, user } = res.data;

        const isProduction = window.location.protocol === "https:";
        const cookieOptions = {
          expires: 30, // 30 days
          secure: isProduction,
          sameSite: "Strict",
          path: "/",
        };

        // Set token cookie
        Cookies.set("token", token, cookieOptions);
        
        // Optional: Set user basic info if needed for non-critical UI helper, but rely on /me for truth
        // Cookies.set("user_email", user.email, cookieOptions); 

        toast.success(`Welcome back, ${user.username}!`);
        navigate("/home", { replace: true });
      } else {
        toast.error(res.data.message || "Login Failed");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("❌ Login Error:", error.response?.data?.error || error.message);
      toast.error(error.response?.data?.error || "Login failed. Please check your credentials.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 via-gray-100 to-amber-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Login Card */}
        <div className="bg-gradient-to-br from-gray-100 to-amber-50 rounded-md shadow-lg p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="mb-4">
              <div className="w-12 h-12 bg-gray-900 rounded-md flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Nua File Storage
            </h1>
            <p className="text-gray-600 text-sm">Secure Cloud Storage</p>
          </div>

          {/* Login Form */}
          <div className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 text-gray-500" />
                </div>
                <input
                  ref={emailInputRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your email"
                  disabled={isLoading}
                  className="w-full pl-10 pr-3 py-2 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-transparent text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-gray-500" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your password"
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 py-2 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-transparent text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition-colors disabled:cursor-not-allowed"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember & Forgot Password */}
            <div className="flex items-end justify-end text-sm">
             
              <button
                type="button"
                className="text-gray-900 hover:text-gray-700 transition-colors"
                disabled={isLoading}
                onClick={()=>navigate('/signup')}
              >
                No account? Sign up
              </button>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{loadingMessage}</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </div>

          {/* Footer */}
          <div className="text-center mt-4">
            <p className="text-xs text-gray-500">
              By signing in, you agree to our Terms and Privacy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginAuth;