import { useState } from 'react'

interface Props {
  onLäggTill: (namn: string, pris: number) => void
}

function Formulär({ onLäggTill }: Props) {
  const [namn, setNamn] = useState('')
  const [pris, setPris] = useState('')

  function hanteraKlick() {
    if (namn === '' || pris === '') return
    onLäggTill(namn, Number(pris))
    setNamn('')
    setPris('')
  }

  return (
    <div style={{ marginBottom: '24px' }}>
      <input
        value={namn}
        onChange={(e) => setNamn(e.target.value)}
        placeholder="Tjänstens namn"
        style={{ padding: '8px', marginRight: '8px', borderRadius: '8px', border: '1px solid #ddd' }}
      />
      <input
        value={pris}
        onChange={(e) => setPris(e.target.value)}
        placeholder="Pris"
        type="number"
        style={{ padding: '8px', marginRight: '8px', borderRadius: '8px', border: '1px solid #ddd' }}
      />
      <button
        onClick={hanteraKlick}
        style={{ padding: '8px 16px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
      >
        Lägg till
      </button>
    </div>
  )
}

export default Formulär