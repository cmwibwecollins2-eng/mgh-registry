import React, { useState } from 'react'

interface AppointmentsProps {
  onPageChange: (page: string) => void
}

export default function Appointments({ onPageChange }: AppointmentsProps) {
  const [dateFilter, setDateFilter] = useState('')

  const appointments = [
    { id: 1, patient: 'John Doe', doctor: 'Dr. Sarah Johnson', date: '2024-01-20', time: '09:00 AM', reason: 'General Checkup', status: 'Confirmed' },
    { id: 2, patient: 'Jane Smith', doctor: 'Dr. Michael Chen', date: '2024-01-20', time: '10:30 AM', reason: 'Follow-up', status: 'Pending' },
    { id: 3, patient: 'Robert Brown', doctor: 'Dr. Sarah Johnson', date: '2024-01-21', time: '11:00 AM', reason: 'Consultation', status: 'Confirmed' },
    { id: 4, patient: 'Emily Wilson', doctor: 'Dr. Lisa Anderson', date: '2024-01-21', time: '02:00 PM', reason: 'Lab Results', status: 'Pending' },
    { id: 5, patient: 'Michael Davis', doctor: 'Dr. Michael Chen', date: '2024-01-22', time: '09:30 AM', reason: 'Annual Checkup', status: 'Confirmed' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return '#2ecc71'
      case 'Pending': return '#f39c12'
      case 'Cancelled': return '#e74c3c'
      default: return '#7f8c8d'
    }
  }

  return React.createElement('div', { style: { flex: 1, padding: '20px' } },
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' } },
      React.createElement('h1', { style: { color: '#2c3e50', fontSize: '28px', fontWeight: '600' } }, 'Appointments'),
      React.createElement('button', {
        onClick: () => {},
        style: { padding: '10px 20px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
      }, 'New Appointment')
    ),
    React.createElement('div', { style: { marginBottom: '20px' } },
      React.createElement('input', {
        type: 'date',
        value: dateFilter,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setDateFilter(e.target.value),
        style: { padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }
      })
    ),
    React.createElement('div', { style: { backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', overflow: 'hidden' } },
      React.createElement('table', { style: { width: '100%', borderCollapse: 'collapse' } },
        React.createElement('thead', null,
          React.createElement('tr', { style: { backgroundColor: '#f8f9fa', borderBottom: '2px solid #ecf0f1' } },
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Patient'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Doctor'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Date'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Time'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Reason'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Status'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Actions')
          )
        ),
        React.createElement('tbody', null,
          ...appointments.map(apt =>
            React.createElement('tr', { key: apt.id, style: { borderBottom: '1px solid #ecf0f1' } },
              React.createElement('td', { style: { padding: '15px', color: '#2c3e50', fontWeight: '500' } }, apt.patient),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, apt.doctor),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, apt.date),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, apt.time),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, apt.reason),
              React.createElement('td', { style: { padding: '15px' } },
                React.createElement('span', {
                  style: { padding: '5px 10px', borderRadius: '12px', fontSize: '12px', color: 'white', backgroundColor: getStatusColor(apt.status) }
                }, apt.status)
              ),
              React.createElement('td', { style: { padding: '15px' } },
                React.createElement('button', {
                  style: { padding: '5px 10px', marginRight: '5px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
                }, 'View'),
                React.createElement('button', {
                  style: { padding: '5px 10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
                }, 'Cancel')
              )
            )
          )
        )
      )
    )
  )
}
