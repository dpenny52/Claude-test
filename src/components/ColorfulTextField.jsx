function ColorfulTextField({ id, label, color, icon: Icon, value, onChange }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      marginBottom: '20px',
      gap: '20px'
    }}>
      <div style={{ width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon style={{ color: color, fontSize: '24px' }} />
      </div>
      <div style={{ minWidth: '120px' }}>
        <label htmlFor={id} style={{ fontWeight: 'bold' }}>{label}:</label>
      </div>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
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
        {value}
      </div>
    </div>
  )
}

export default ColorfulTextField
