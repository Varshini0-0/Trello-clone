import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Auth({ onGuestLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)

    // Validation
    if (!email.trim() || !password.trim()) {
      setError('Email and password are required')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            setError('Email or password is incorrect. No account found with this email. Try signing up first or use Guest mode.')
          } else if (error.message.includes('rate limit')) {
            setError('Too many login attempts. Please wait 1 hour or use Guest mode.')
          } else {
            setError(error.message)
          }
        } else {
          setInfo('Login successful!')
        }
      } else {
        const { data, error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            emailRedirectTo: window.location.origin
          }
        })
        if (error) {
          if (error.message.includes('rate limit')) {
            setError('Signup rate limited. Please wait 1 hour or use Guest mode to test the app.')
          } else if (error.message.includes('already registered')) {
            setError('This email is already registered. Please sign in instead.')
          } else {
            setError(error.message)
          }
        } else if (data.session) {
          setInfo('Account created and signed in successfully!')
        } else {
          setInfo('Sign up successful! Please check your email to confirm your account.')
          setEmail('')
          setPassword('')
        }
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = () => {
    if (onGuestLogin) {
      onGuestLogin()
    }
  }

  const fillTestCredentials = () => {
    setEmail('test@example.com')
    setPassword('test123456')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-center text-gray-600 text-sm">
              {isLogin ? 'Sign in to your Trello account' : 'Join us and organize your tasks'}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded px-4 py-3 mb-4">
            <p className="text-blue-800 text-xs font-medium">💡 Tip: Use <strong>"Continue as Guest"</strong> to test the app without auth issues</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded px-4 py-3 mb-4">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}
          
          {info && (
            <div className="bg-green-50 border border-green-200 rounded px-4 py-3 mb-4">
              <p className="text-green-700 text-sm">{info}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email" 
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                disabled={loading}
                minLength={6}
              />
              <div className="flex justify-between items-center mt-1">
                <p className="text-xs text-gray-500">Minimum 6 characters</p>
                {isLogin && (
                  <button
                    type="button"
                    onClick={fillTestCredentials}
                    className="text-xs text-blue-600 hover:text-blue-700 underline"
                    disabled={loading}
                  >
                    Use test account
                  </button>
                )}
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 rounded transition"
            >
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="mt-4">
            <button 
              type="button" 
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 text-gray-800 font-medium py-2 rounded transition"
            >
              Continue as Guest
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button 
                type="button" 
                onClick={() => {
                  setIsLogin(!isLogin)
                  setError('')
                  setInfo('')
                  setEmail('')
                  setPassword('')
                }} 
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-xs">
            Powered by Supabase & React
          </p>
        </div>
      </div>
    </div>
  )
}
