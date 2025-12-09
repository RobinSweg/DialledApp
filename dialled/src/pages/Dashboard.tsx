import { useState } from 'react'
import DialCard from '../components/DialCard'
import Header from '../components/Header'

function Dashboard() {
  const [gym, setGym] = useState(false)
  const [coding, setCoding] = useState(0)
  const today = new Date().toISOString().split('T')[0]

  return (
    <main style={styles.container}>
      <Header/>
      <header style={styles.header}>
        
        <h1 style={styles.title}>Today - {today}</h1>
        <p style={styles.subtitle}>Turn what matters.</p>

        
      </header>

      <section style={styles.dials}>
        <DialCard
          dial={{
            id: 'gym',
            title: 'Gym',
            metricType: 'boolean',
          }}
          value={gym}
          onChange={setGym}
        />

        <DialCard
          dial={{
            id: 'coding',
            title: 'Coding',
            metricType: 'number',
            unit: 'hours',
          }}
          value={coding}
          onChange={setCoding}
        />
      </section>
    </main>
  )
}

export default Dashboard

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: 16,
    maxWidth: 480,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  title: {
    margin: 0,
    fontSize: 24,
    fontWeight: 600,
  },
  subtitle: {
    margin: 0,
    opacity: 0.7,
  },
  dials: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
}
