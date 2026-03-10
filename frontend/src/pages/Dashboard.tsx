import React from 'react'

interface DashboardProps {
  user: { name: string; role: string }
  onPageChange: (page: string) => void
}

export default function Dashboard({ user, onPageChange }: DashboardProps) {
  const stats = [
    { label: 'Total Patients', value: '1,234', color: '#3498db', icon: '👥' },
    { label: 'Today\'s Appointments', value: '45', color: '#2ecc71', icon: '📅' },
    { label: 'Active Doctors', value: '12', color: '#9b59b6', icon: '👨‍⚕️' },
    { label: 'Admissions', value: '8', color: '#e74c3c', icon: '🏥' }
  ]

  const recentPatients = [
    { id: 1, name: 'John Doe', condition: 'General Checkup', time: '10:30 AM' },
    { id: 2, name: 'Jane Smith', condition: 'Follow-up', time: '11:00 AM' },
    { id: 3, name: 'Robert Brown', condition: 'Consultation', time: '11:30 AM' },
    { id: 4, name: 'Emily Wilson', condition: 'Lab Results', time: '12:00 PM' }
  ]

  return React.createElement('div', { style: { flex: 1, padding: '20px' } },
    React.createElement('div', { style: { marginBottom: '30px' } },
      React.createElement('h1', { style: { color: '#2c3e50', fontSize: '28px', fontWeight: '600' } }, 'Dashboard'),
      React.createElement('p', { style: { color: '#7f8c8d', marginTop: '5px' } }, `Welcome back, ${user.name}`)
    ),
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' } },
      ...stats.map(stat => 
        React.createElement('div', {
          key: stat.label,
          style: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }
        },
          React.createElement('div', { style: { fontSize: '32px', marginBottom: '10px' } }, stat.icon),
          React.createElement('div', { style: { fontSize: '24px', fontWeight: '600', color: stat.color } }, stat.value),
          React.createElement('div', { style: { color: '#7f8c8d', fontSize: '14px' } }, stat.label)
        )
      )
    ),
    React.createElement('div', { style: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' } },
      React.createElement('h2', { style: { color: '#2c3e50', fontSize: '20px', marginBottom: '20px' } }, 'Recent Patients'),
      React.createElement('table', { style: { width: '100%', borderCollapse: 'collapse' } },
        React.createElement('thead', null,
          React.createElement('tr', { style: { borderBottom: '2px solid #ecf0f1' } },
            React.createElement('th', { style: { textAlign: 'left', padding: '12px', color: '#7f8c8d' } }, 'Patient'),
            React.createElement('th', { style: { textAlign: 'left', padding: '12px', color: '#7f8c8d' } }, 'Condition'),
            React.createElement('th', { style: { textAlign: 'left', padding: '12px', color: '#7f8c8d' } }, 'Time')
          )
        ),
        React.createElement('tbody', null,
          ...recentPatients.map(patient =>
            React.createElement('tr', { key: patient.id, style: { borderBottom: '1px solid #ecf0f1' } },
              React.createElement('td', { style: { padding: '12px', color: '#2c3e50' } }, patient.name),
              React.createElement('td', { style: { padding: '12px', color: '#7f8c8d' } }, patient.condition),
              React.createElement('td', { style: { padding: '12px', color: '#7f8c8d' } }, patient.time)
            )
          )
        )
      )
    )
  )
}
