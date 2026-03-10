import React, { useState } from 'react'

interface DoctorsProps {
  onPageChange: (page: string) => void
}

export default function Doctors({ onPageChange }: DoctorsProps) {
  const [searchTerm, setSearchTerm] = useState('')

  const doctors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'General Medicine', phone: '+1 234 567 8901', email: 'sarah.johnson@hospital.com', availability: 'Mon-Fri' },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Cardiology', phone: '+1 234 567 8902', email: 'michael.chen@hospital.com', availability: 'Mon-Wed-Fri' },
    { id: 3, name: 'Dr. Lisa Anderson', specialty: 'Pediatrics', phone: '+1 234 567 8903', email: 'lisa.anderson@hospital.com', availability: 'Tue-Thu' },
    { id: 4, name: 'Dr. James Wilson', specialty: 'Orthopedics', phone: '+1 234 567 8904', email: 'james.wilson@hospital.com', availability: 'Mon-Fri' },
    { id: 5, name: 'Dr. Emma Thompson', specialty: 'Dermatology', phone: '+1 234 567 8905', email: 'emma.thompson@hospital.com', availability: 'Wed-Fri' }
  ]

  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return React.createElement('div', { style: { flex: 1, padding: '20px' } },
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' } },
      React.createElement('h1', { style: { color: '#2c3e50', fontSize: '28px', fontWeight: '600' } }, 'Doctors'),
      React.createElement('button', {
        onClick: () => {},
        style: { padding: '10px 20px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
      }, 'Add Doctor')
    ),
    React.createElement('div', { style: { marginBottom: '20px' } },
      React.createElement('input', {
        type: 'text',
        placeholder: 'Search doctors...',
        value: searchTerm,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value),
        style: { padding: '10px', width: '300px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }
      })
    ),
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' } },
      ...filteredDoctors.map(doctor =>
        React.createElement('div', {
          key: doctor.id,
          style: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', marginBottom: '15px' } },
            React.createElement('div', {
              style: { width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#3498db', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '20px', fontWeight: '600', marginRight: '15px' }
            }, doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)),
            React.createElement('div', null,
              React.createElement('h3', { style: { color: '#2c3e50', fontSize: '16px', marginBottom: '5px' } }, doctor.name),
              React.createElement('p', { style: { color: '#7f8c8d', fontSize: '14px' } }, doctor.specialty)
            )
          ),
          React.createElement('div', { style: { marginBottom: '10px' } },
            React.createElement('p', { style: { color: '#7f8c8d', fontSize: '14px', marginBottom: '5px' } }, `📞 ${doctor.phone}`),
            React.createElement('p', { style: { color: '#7f8c8d', fontSize: '14px', marginBottom: '5px' } }, `📧 ${doctor.email}`),
            React.createElement('p', { style: { color: '#2ecc71', fontSize: '14px' } }, `🕐 ${doctor.availability}`)
          ),
          React.createElement('div', { style: { display: 'flex', gap: '10px' } },
            React.createElement('button', {
              style: { flex: 1, padding: '8px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
            }, 'View Profile'),
            React.createElement('button', {
              style: { flex: 1, padding: '8px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
            }, 'Edit')
          )
        )
      )
    )
  )
}
