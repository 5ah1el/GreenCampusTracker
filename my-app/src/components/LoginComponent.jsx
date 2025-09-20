"use client"

import { useState, useEffect } from "react"

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Load Google OAuth script
    const script = document.createElement("script")
    script.src = "https://accounts.google.com/gsi/client"
    script.async = true
    script.defer = true
    document.body.appendChild(script)

    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: "1234567890-abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com", // Replace with your actual client ID
          callback: handleGoogleResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
        })
      }
    }

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const handleGoogleResponse = (response) => {
    try {
      // Decode the JWT token to get user info
      const payload = JSON.parse(atob(response.credential.split(".")[1]))

      const userData = {
        id: payload.sub,
        name: payload.name,
        email: payload.email,
        avatar: payload.picture,
        points: 0,
        co2Saved: 0,
        activitiesCompleted: 0,
        badgesEarned: 0,
        level: 1,
      }

      console.log("[v0] Google login successful:", userData)
      onLogin(userData)
    } catch (error) {
      console.error("[v0] Error processing Google login:", error)
      // Fallback to demo data if there's an error
      handleGoogleLoginFallback()
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)

    if (window.google && window.google.accounts) {
      // Use real Google OAuth
      try {
        window.google.accounts.id.prompt()
      } catch (error) {
        console.error("[v0] Google OAuth error:", error)
        handleGoogleLoginFallback()
      }
    } else {
      // Fallback for development/demo
      handleGoogleLoginFallback()
    }
  }

  const handleGoogleLoginFallback = () => {
    setTimeout(() => {
      const userData = {
        id: "demo_user",
        name: "Demo User",
        email: "demo@campusgreen.com",
        avatar: null,
        points: 0,
        co2Saved: 0,
        activitiesCompleted: 0,
        badgesEarned: 0,
        level: 1,
      }
      console.log("[v0] Using fallback login data:", userData)
      onLogin(userData)
      setLoading(false)
    }, 1500)
  }

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) return

    setLoading(true)
    // Simulate email login
    setTimeout(() => {
      const userData = {
        id: "email_user",
        name: email
          .split("@")[0]
          .replace(/[^a-zA-Z0-9]/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase()),
        email: email,
        avatar: null,
        points: 0,
        co2Saved: 0,
        activitiesCompleted: 0,
        badgesEarned: 0,
        level: 1,
      }
      onLogin(userData)
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-white text-2xl font-bold">🌱</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to CampusGreen</h2>
          <p className="text-gray-600">Sign in to continue</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {/* Google Login Button */}
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg shadow-sm bg-white text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-6"
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            {loading ? "Signing in..." : "Continue with Google"}
          </button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">OR</span>
            </div>
          </div>

          {/* Email Login Form */}
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || !email || !password}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm">
            <a href="#" className="text-primary-600 hover:text-primary-500">
              Forgot password?
            </a>
            <div className="text-gray-600">
              Need an account?{" "}
              <a href="#" className="text-primary-600 hover:text-primary-500 font-medium">
                Sign up
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
