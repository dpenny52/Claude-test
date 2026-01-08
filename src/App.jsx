import { useState } from 'react'
import './App.css'
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaHome,
  FaCity,
  FaGlobe,
  FaBriefcase,
  FaBuilding,
  FaGamepad,
  FaPalette
} from 'react-icons/fa'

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
    { id: 'field1', label: 'Name', color: '#FF6B6B', icon: FaUser },
    { id: 'field2', label: 'Email', color: '#4ECDC4', icon: FaEnvelope },
    { id: 'field3', label: 'Phone', color: '#45B7D1', icon: FaPhone },
    { id: 'field4', label: 'Address', color: '#FFA07A', icon: FaHome },
    { id: 'field5', label: 'City', color: '#98D8C8', icon: FaCity },
    { id: 'field6', label: 'Country', color: '#F7DC6F', icon: FaGlobe },
    { id: 'field7', label: 'Occupation', color: '#BB8FCE', icon: FaBriefcase },
    { id: 'field8', label: 'Company', color: '#85C1E2', icon: FaBuilding },
    { id: 'field9', label: 'Hobby', color: '#F8B739', icon: FaGamepad },
    { id: 'field10', label: 'Favorite Color', color: '#52B788', icon: FaPalette }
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

      {fieldConfig.map(({ id, label, color, icon: Icon }) => (
        <div key={id} style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '20px',
          gap: '20px'
        }}>
          <div style={{ minWidth: '150px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Icon style={{ color: color, fontSize: '24px' }} />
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
