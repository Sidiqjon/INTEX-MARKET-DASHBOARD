import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../service/UseAuth'
import './login.css'

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()
  const { mutate, isError, isPending } = login()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    mutate({ username, password }, {
      onSuccess: (res) => {
        localStorage.setItem('accessToken', res.accessToken)
        localStorage.setItem('admin', username)
        navigate('/products')
      }
    })
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <span className="login-logo-badge">INTEX</span>
        </div>
        <h2 className="login-title">Welcome back</h2>
        <p className="login-subtitle">Sign in to manage Intex Market</p>

        <form onSubmit={handleLogin} className="login-form">
          <div className="login-input-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="login-input"
              required
            />
          </div>
          <div className="login-input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
              required
            />
          </div>

          {isError && <p className="login-error">Invalid username or password</p>}

          <button type="submit" className="login-button" disabled={isPending}>
            {isPending ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default React.memo(AdminLogin)