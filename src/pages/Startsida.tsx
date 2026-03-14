import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import type { Tjänst } from '../App.tsx'
import TjänstKort from '../TjänstKort.tsx'

interface Props {
  tjänster: Tjänst[]
}

function Startsida({ tjänster }: Props) {
  const navigate = useNavigate()
  const [sökText, setSökText] = useState('')
  const [kategori, setKategori] = useState('Alla')

  const filtrerade = tjänster.filter(function(tjänst) {
    const namnMatch = tjänst.namn.toLowerCase().includes(sökText.toLowerCase())
    const kategoriMatch = kategori === 'Alla' || tjänst.kategori === kategori
    return namnMatch && kategoriMatch
  })

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ color: '#4f46e5' }}>Svippo</h1>
        <button
          onClick={() => navigate('/lägg-till')}
          style={{ padding: '8px 18px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        >
          + Lägg till tjänst
        </button>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <input
          value={sökText}
          onChange={(e) => setSökText(e.target.value)}
          placeholder="Sök tjänst..."
          style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
        />
        <select
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
        >
          <option value="Alla">Alla kategorier</option>
          <option value="Trädgård">Trädgård</option>
          <option value="Studiehjälp">Studiehjälp</option>
          <option value="Utveckling">Utveckling</option>
          <option value="Övrigt">Övrigt</option>
        </select>
      </div>

      <p style={{ fontSize: '13px', color: '#888', marginBottom: '12px' }}>{filtrerade.length} tjänster hittades</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
        {filtrerade.map(function(tjänst) {
          return (
            <TjänstKort
              key={tjänst.namn}
              namn={tjänst.namn}
              kategori={tjänst.kategori}
              pris={tjänst.pris}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Startsida