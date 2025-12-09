type Dial = {
    id: string
    title: string
    metricType: 'boolean' | 'number'
    unit?: string
    
}


type DialCardProps = {
    dial: Dial
    value: boolean | number
    onChange: (value: boolean | number) => void
}


function DialCard({ dial, value, onChange }: DialCardProps) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h2 style={styles.title}>{dial.title}</h2>
        {dial.unit && <span style={styles.unit}>{dial.unit}</span>}
      </div>

      <div style={styles.input}>
        {
            dial.metricType === 'boolean' ? (
            <input
                type="checkbox"
                checked={Boolean(value)}
                onChange={(e) => onChange(e.target.checked)}
                style={styles.checkbox}
            />
            ) : (
            <input
                type="number"
                value={Number(value)}
                onChange={(e) => onChange(Number(e.target.value))}
                style={styles.numberInput}
            />
            )
            
        }
      </div>
    </div>
  )
}

export default DialCard

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#111',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 500
  },
  unit: {
    opacity: 0.7,
    fontSize: 14
  },
  input: {
    display: 'flex',
    alignItems: 'center'
  },
  checkbox: {
    width: 24,
    height: 24
  },
  numberInput: {
    width: '100%',
    padding: 8,
    fontSize: 16,
    borderRadius: 8
  }
}
