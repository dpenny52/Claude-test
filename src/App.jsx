import { useState } from 'react'
import './App.css'

function App() {
  const [fields, setFields] = useState({
    field1: '',
    field2: '',
    field3: '',
    field4: '',
    field5: '',
    field6: '',
    field7: '',
    field8: '',
    field9: '',
    field10: ''
  })

  const fieldConfig = [
    { id: 'field1', label: 'Name', color: '#FF6B6B' },
    { id: 'field2', label: 'Email', color: '#4ECDC4' },
    { id: 'field3', label: 'Phone', color: '#45B7D1' },
    { id: 'field4', label: 'Address', color: '#FFA07A' },
    { id: 'field5', label: 'City', color: '#98D8C8' },
    { id: 'field6', label: 'Country', color: '#F7DC6F' },
    { id: 'field7', label: 'Occupation', color: '#BB8FCE' },
    { id: 'field8', label: 'Company', color: '#85C1E2' },
    { id: 'field9', label: 'Hobby', color: '#F8B739' },
    { id: 'field10', label: 'Favorite Color', color: '#52B788' }
  ]

  const handleChange = (fieldId, value) => {
    setFields(prev => ({
      ...prev,
      [fieldId]: value
    }))
  }

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Colorful Text Fields</h1>

      {fieldConfig.map(({ id, label, color }) => (
        <div key={id} style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '20px',
          gap: '20px'
        }}>
          <div style={{ minWidth: '150px' }}>
            <label htmlFor={id} style={{ fontWeight: 'bold' }}>{label}:</label>
          </div>
          <input
            id={id}
            type="text"
            value={fields[id]}
            onChange={(e) => handleChange(id, e.target.value)}
            style={{
              padding: '10px',
              fontSize: '16px',
              border: `2px solid ${color}`,
              borderRadius: '5px',
              minWidth: '250px'
            }}
          />
          <div style={{
            color: color,
            fontWeight: 'bold',
            fontSize: '18px',
            minWidth: '200px'
          }}>
            {fields[id]}
          </div>
        </div>
      ))}
    </div>
  )
}

export default App
