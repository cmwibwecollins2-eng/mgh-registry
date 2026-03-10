import React from 'react'

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
  user: { name: string; role: string }
  onLogout: () => void
}

export default function Sidebar({ currentPage, onPageChange, user, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'patients', label: 'Patients', icon: '👥' },
    { id: 'appointments', label: 'Appointments', icon: '📅' },
    { id: 'doctors', label: 'Doctors', icon: '👨‍⚕️' },
    { id: 'reports', label: 'Reports', icon: '📈' },
    { id: 'legal', label: 'Legal', icon: '📄' }
  ]

  return React.createElement('div', {
    style: { width: '250px', backgroundColor: '#2c3e50', minHeight: '100vh', padding: '20px 0', display: 'flex', flexDirection: 'column' }
  },
    React.createElement('div', { style: { padding: '0 20px', marginBottom: '30px' } },
      React.createElement('h2', { style: { color: 'white', fontSize: '20px', marginBottom: '5px' } }, 'Hospital Registry'),
      React.createElement('p', { style: { color: '#7f8c8d', fontSize: '12px' } }, 'Management System')
    ),
    React.createElement('div', { style: { flex: 1 } },
      ...menuItems.map(item =>
        React.createElement('div', {
          key: item.id,
          onClick: () => onPageChange(item.id),
          style: { 
            padding: '15px 20px', 
            cursor: 'pointer',
            backgroundColor: currentPage === item.id ? '#3498db' : 'transparent',
            color: currentPage === item.id ? 'white' : '#bdc3c7',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center'
          }
        },
          React.createElement('span', { style: { marginRight: '10px', fontSize: '18px' } }, item.icon),
          React.createElement('span', null, item.label)
        )
      )
    ),
    React.createElement('div', { style: { padding: '20px', borderTop: '1px solid #34495e' } },
      React.createElement('div', { style: { color: 'white', marginBottom: '10px' } },
        React.createElement('p', { style: { fontWeight: '500' } }, user.name),
        React.createElement('p', { style: { fontSize: '12px', color: '#7f8c8d' } }, user.role)
      ),
      React.createElement('button', {
        onClick: onLogout,
        style: { width: '100%', padding: '10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
      }, 'Logout')
    )
  )
}
