import React, { useState } from 'react'

interface LoginProps {
  onLogin: (user: { name: string; role: string }) => void
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (username === 'admin' && password === 'admin123') {
      onLogin({ name: 'Administrator', role: 'admin' })
    } else if (username && password) {
      onLogin({ name: username, role: 'staff' })
    } else {
      setError('Please enter username and password')
    }
    setLoading(false)
  }

  return React.createElement('div', {
    style: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5', padding: '20px' }
  },
    React.createElement('div', {
      style: { backgroundColor: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }
    },
      React.createElement('div', { style: { textAlign: 'center', marginBottom: '30px' } },
        React.createElement('h1', { style: { color: '#2c3e50', marginBottom: '10px', fontSize: '24px' } }, 'Hospital Registry'),
        React.createElement('p', { style: { color: '#7f8c8d' } }, 'Management System')
      ),
      React.createElement('form', { onSubmit: handleSubmit },
        React.createElement('div', { style: { marginBottom: '20px' } },
          React.createElement('label', { style: { display: 'block', marginBottom: '5px', color: '#2c3e50', fontWeight: '500' } }, 'Username'),
          React.createElement('input', {
            type: 'text',
            value: username,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value),
            style: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' },
            placeholder: 'Enter username'
          })
        ),
        React.createElement('div', { style: { marginBottom: '20px' } },
          React.createElement('label', { style: { display: 'block', marginBottom: '5px', color: '#2c3e50', fontWeight: '500' } }, 'Password'),
          React.createElement('input', {
            type: 'password',
            value: password,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
            style: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' },
            placeholder: 'Enter password'
          })
        ),
        error && React.createElement('div', { style: { color: '#e74c3c', marginBottom: '15px', fontSize: '14px' } }, error),
        React.createElement('button', {
          type: 'submit',
          disabled: loading,
          style: { width: '100%', padding: '12px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }
        }, loading ? 'Logging in...' : 'Login')
      ),
      React.createElement('div', { style: { marginTop: '20px', textAlign: 'center', fontSize: '12px', color: '#7f8c8d' } },
        React.createElement('p', null, 'Default credentials: admin / admin123')
      )
    )
  )
}
