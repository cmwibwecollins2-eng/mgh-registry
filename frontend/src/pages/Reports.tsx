import React, { useState } from 'react'

interface ReportsProps {
  onPageChange: (page: string) => void
}

export default function Reports({ onPageChange }: ReportsProps) {
  const [reportType, setReportType] = useState('patients')

  const reportTypes = [
    { id: 'patients', name: 'Patient Report', icon: '👥', description: 'Overview of patient statistics and demographics' },
    { id: 'appointments', name: 'Appointment Report', icon: '📅', description: 'Appointment scheduling and attendance' },
    { id: 'doctors', name: 'Doctor Performance', icon: '👨‍⚕️', description: 'Doctor workload and patient satisfaction' },
    { id: 'admissions', name: 'Admissions Report', icon: '🏥', description: 'Hospital admissions and discharges' },
    { id: 'financial', name: 'Financial Report', icon: '💰', description: 'Revenue and billing summary' }
  ]

  const sampleData = {
    patients: { total: 1234, newThisMonth: 45, active: 890 },
    appointments: { total: 567, completed: 450, cancelled: 67, pending: 50 },
    doctors: { total: 12, appointmentsToday: 34, avgRating: 4.5 },
    admissions: { total: 89, current: 8, discharged: 81 }
  }

  return React.createElement('div', { style: { flex: 1, padding: '20px' } },
    React.createElement('h1', { style: { color: '#2c3e50', fontSize: '28px', fontWeight: '600', marginBottom: '30px' } }, 'Reports'),
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' } },
      ...reportTypes.map(type =>
        React.createElement('div', {
          key: type.id,
          onClick: () => setReportType(type.id),
          style: { 
            backgroundColor: reportType === type.id ? '#3498db' : 'white', 
            padding: '20px', 
            borderRadius: '8px', 
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)', 
            cursor: 'pointer',
            transition: 'all 0.3s'
          }
        },
          React.createElement('div', { style: { fontSize: '32px', marginBottom: '10px' } }, type.icon),
          React.createElement('h3', { 
            style: { color: reportType === type.id ? 'white' : '#2c3e50', fontSize: '16px', marginBottom: '5px' } 
          }, type.name),
          React.createElement('p', { 
            style: { color: reportType === type.id ? 'rgba(255,255,255,0.8)' : '#7f8c8d', fontSize: '12px' } 
          }, type.description)
        )
      )
    ),
    React.createElement('div', { style: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' } },
      React.createElement('h2', { style: { color: '#2c3e50', fontSize: '20px', marginBottom: '20px' } }, 
        reportTypes.find(t => t.id === reportType)?.name || 'Report'
      ),
      reportType === 'patients' && React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' } },
        React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: '36px', fontWeight: '600', color: '#3498db' } }, sampleData.patients.total),
          React.createElement('div', { style: { color: '#7f8c8d' } }, 'Total Patients')
        ),
        React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: '36px', fontWeight: '600', color: '#2ecc71' } }, sampleData.patients.newThisMonth),
          React.createElement('div', { style: { color: '#7f8c8d' } }, 'New This Month')
        ),
        React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: '36px', fontWeight: '600', color: '#9b59b6' } }, sampleData.patients.active),
          React.createElement('div', { style: { color: '#7f8c8d' } }, 'Active Patients')
        )
      ),
      reportType === 'appointments' && React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' } },
        React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: '36px', fontWeight: '600', color: '#3498db' } }, sampleData.appointments.total),
          React.createElement('div', { style: { color: '#7f8c8d' } }, 'Total')
        ),
        React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: '36px', fontWeight: '600', color: '#2ecc71' } }, sampleData.appointments.completed),
          React.createElement('div', { style: { color: '#7f8c8d' } }, 'Completed')
        ),
        React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: '36px', fontWeight: '600', color: '#f39c12' } }, sampleData.appointments.pending),
          React.createElement('div', { style: { color: '#7f8c8d' } }, 'Pending')
        ),
        React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: '36px', fontWeight: '600', color: '#e74c3c' } }, sampleData.appointments.cancelled),
          React.createElement('div', { style: { color: '#7f8c8d' } }, 'Cancelled')
        )
      ),
      reportType !== 'patients' && reportType !== 'appointments' && 
        React.createElement('div', { style: { textAlign: 'center', padding: '40px', color: '#7f8c8d' } }, 
          'Select a report type to view data'
        )
    ),
    React.createElement('div', { style: { marginTop: '20px', display: 'flex', gap: '10px' } },
      React.createElement('button', {
        style: { padding: '10px 20px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
      }, 'Export PDF'),
      React.createElement('button', {
        style: { padding: '10px 20px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
      }, 'Export Excel')
    )
  )
}
