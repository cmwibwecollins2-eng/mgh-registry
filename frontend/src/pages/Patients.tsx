import React, { useState } from 'react'

interface PatientsProps {
  onPageChange: (page: string) => void
}

export default function Patients({ onPageChange }: PatientsProps) {
  const [searchTerm, setSearchTerm] = useState('')

  const patients = [
    { id: 1, name: 'John Doe', age: 45, gender: 'Male', phone: '+1 234 567 8901', address: '123 Main St', registered: '2024-01-15' },
    { id: 2, name: 'Jane Smith', age: 32, gender: 'Female', phone: '+1 234 567 8902', address: '456 Oak Ave', registered: '2024-01-16' },
    { id: 3, name: 'Robert Brown', age: 58, gender: 'Male', phone: '+1 234 567 8903', address: '789 Pine Rd', registered: '2024-01-17' },
    { id: 4, name: 'Emily Wilson', age: 28, gender: 'Female', phone: '+1 234 567 8904', address: '321 Elm St', registered: '2024-01-18' },
    { id: 5, name: 'Michael Davis', age: 65, gender: 'Male', phone: '+1 234 567 8905', address: '654 Maple Dr', registered: '2024-01-19' }
  ]

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm)
  )

  return React.createElement('div', { style: { flex: 1, padding: '20px' } },
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' } },
      React.createElement('h1', { style: { color: '#2c3e50', fontSize: '28px', fontWeight: '600' } }, 'Patients'),
      React.createElement('button', {
        onClick: () => {},
        style: { padding: '10px 20px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
      }, 'Add Patient')
    ),
    React.createElement('div', { style: { marginBottom: '20px' } },
      React.createElement('input', {
        type: 'text',
        placeholder: 'Search patients...',
        value: searchTerm,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value),
        style: { padding: '10px', width: '300px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }
      })
    ),
    React.createElement('div', { style: { backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', overflow: 'hidden' } },
      React.createElement('table', { style: { width: '100%', borderCollapse: 'collapse' } },
        React.createElement('thead', null,
          React.createElement('tr', { style: { backgroundColor: '#f8f9fa', borderBottom: '2px solid #ecf0f1' } },
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'ID'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Name'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Age'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Gender'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Phone'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Address'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Registered'),
            React.createElement('th', { style: { textAlign: 'left', padding: '15px', color: '#7f8c8d' } }, 'Actions')
          )
        ),
        React.createElement('tbody', null,
          ...filteredPatients.map(patient =>
            React.createElement('tr', { key: patient.id, style: { borderBottom: '1px solid #ecf0f1' } },
              React.createElement('td', { style: { padding: '15px', color: '#2c3e50' } }, `#${patient.id}`),
              React.createElement('td', { style: { padding: '15px', color: '#2c3e50', fontWeight: '500' } }, patient.name),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, patient.age),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, patient.gender),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, patient.phone),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, patient.address),
              React.createElement('td', { style: { padding: '15px', color: '#7f8c8d' } }, patient.registered),
              React.createElement('td', { style: { padding: '15px' } },
                React.createElement('button', {
                  style: { padding: '5px 10px', marginRight: '5px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
                }, 'View'),
                React.createElement('button', {
                  style: { padding: '5px 10px', marginRight: '5px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
                }, 'Edit'),
                React.createElement('button', {
                  style: { padding: '5px 10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
                }, 'Delete')
              )
            )
          )
        )
      )
    )
  )
}
