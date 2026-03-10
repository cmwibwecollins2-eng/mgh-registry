import React from 'react'

interface LegalProps {
  onPageChange: (page: string) => void
}

export default function Legal({ onPageChange }: LegalProps) {
  return React.createElement('div', { style: { flex: 1, padding: '20px' } },
    React.createElement('h1', { style: { color: '#2c3e50', fontSize: '28px', fontWeight: '600', marginBottom: '30px' } }, 'Legal & Policies'),
    React.createElement('div', { style: { display: 'grid', gap: '20px' } },
      React.createElement('div', { style: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' } },
        React.createElement('h2', { style: { color: '#2c3e50', fontSize: '20px', marginBottom: '15px' } }, 'Privacy Policy'),
        React.createElement('p', { style: { color: '#7f8c8d', lineHeight: '1.6', marginBottom: '15px' } }, 
          'This Privacy Policy describes how we collect, use, and disclose your information when you use our Hospital Registry Management System. We are committed to protecting your personal information and ensuring your privacy is maintained.'
        ),
        React.createElement('button', {
          onClick: () => window.open('/privacy-policy', '_blank'),
          style: { padding: '8px 16px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
        }, 'View Full Privacy Policy')
      ),
      React.createElement('div', { style: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' } },
        React.createElement('h2', { style: { color: '#2c3e50', fontSize: '20px', marginBottom: '15px' } }, 'Terms of Service'),
        React.createElement('p', { style: { color: '#7f8c8d', lineHeight: '1.6', marginBottom: '15px' } }, 
          'By accessing and using the Hospital Registry Management System, you agree to be bound by these Terms of Service. All users must comply with hospital policies and regulations regarding patient data handling.'
        ),
        React.createElement('button', {
          onClick: () => window.open('/terms-of-service', '_blank'),
          style: { padding: '8px 16px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
        }, 'View Full Terms of Service')
      ),
      React.createElement('div', { style: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' } },
        React.createElement('h2', { style: { color: '#2c3e50', fontSize: '20px', marginBottom: '15px' } }, 'Help & Support'),
        React.createElement('p', { style: { color: '#7f8c8d', lineHeight: '1.6', marginBottom: '15px' } }, 
          'If you need assistance with the system, please contact our support team. We provide training sessions for new users and ongoing technical support.'
        ),
        React.createElement('button', {
          onClick: () => window.open('/help-support', '_blank'),
          style: { padding: '8px 16px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
        }, 'Get Help')
      )
    )
  )
}
