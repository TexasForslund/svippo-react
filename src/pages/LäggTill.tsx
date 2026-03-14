import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Tjänst } from '../App.tsx'

interface Props {
  onLäggTill: (tjänst: Tjänst) => void
}

function LäggTill({ onLäggTill }: Props) {
  const navigate = useNavigate()
  const [namn, setNamn] = useState('')
  const [kategori, setKategori] = useState('Trädgård')
  const [pris, setPris] = useState('')
  const [beskrivning, setBeskrivning] = useState('')

  function hanteraSubmit() {
    if (namn === '' || pris === '') {
      alert('Fyll i namn och pris!')
      return
    }
    onLäggTill({ namn, kategori, pris: Number(pris), beskrivning })
    navigate('/')
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px' }}>
      <button
        onClick={() => navigate('/')}
        style={{ background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', marginBottom: '16px', fontSize: '14px' }}
      >
        ← Tillbaka
      </button>

      <div style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
        <h2 style={{ marginBottom: '16px' }}>Lägg till tjänst</h2>

        <input
          value={namn}
          onChange={(e) => setNamn(e.target.value)}
          placeholder="Tjänstens namn"
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }}
        />

        <select
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }}
        >
          <option value="Trädgård">Trädgård</option>
          <option value="Studiehjälp">Studiehjälp</option>
          <option value="Utveckling">Utveckling</option>
          <option value="Övrigt">Övrigt</option>
        </select>

        <input
          value={pris}
          onChange={(e) => setPris(e.target.value)}
          placeholder="Pris i kr"
          type="number"
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }}
        />

        <textarea
          value={beskrivning}
          onChange={(e) => setBeskrivning(e.target.value)}
          placeholder="Beskriv din tjänst..."
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px', height: '100px' }}
        />

        <button
          onClick={hanteraSubmit}
          style={{ padding: '10px 24px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', cursor: 'pointer' }}
        >
          Publicera tjänst
        </button>
      </div>
    </div>
  )
}

export default LäggTill