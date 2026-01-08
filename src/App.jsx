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
import ColorfulTextField from './components/ColorfulTextField'
import { generateSampleData } from './utils/generateSampleData'

function App() {
  const [fields, setFields] = useState({
    field1: 'John Doe',
    field2: 'john.doe@example.com',
    field3: '+1 (555) 123-4567',
    field4: '123 Main Street',
    field5: 'San Francisco',
    field6: 'United States',
    field7: 'Software Engineer',
    field8: 'Tech Innovations Inc.',
    field9: 'Photography',
    field10: 'Blue'
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState(null)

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

  const handleGenerate = async () => {
    setIsGenerating(true)
    setError(null)
    try {
      const newData = await generateSampleData()
      setFields(newData)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Colorful Text Fields</h1>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: 'bold',
            color: 'white',
            background: isGenerating
              ? '#999'
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '5px',
            cursor: isGenerating ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            opacity: isGenerating ? 0.7 : 1
          }}
          onMouseOver={(e) => {
            if (!isGenerating) {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)'
            }
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = 'none'
          }}
        >
          {isGenerating ? 'Generating...' : '✨ Generate New Example'}
        </button>

        {error && (
          <div style={{
            marginTop: '15px',
            padding: '12px 20px',
            backgroundColor: '#fee',
            color: '#c33',
            borderRadius: '5px',
            border: '1px solid #fcc',
            maxWidth: '500px',
            margin: '15px auto 0'
          }}>
            <strong>Error:</strong> {error}
          </div>
        )}
      </div>

      {fieldConfig.map(({ id, label, color, icon }) => (
        <ColorfulTextField
          key={id}
          id={id}
          label={label}
          color={color}
          icon={icon}
          value={fields[id]}
          onChange={(value) => handleChange(id, value)}
        />
      ))}
    </div>
  )
}

export default App
