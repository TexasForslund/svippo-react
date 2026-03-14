interface Props {
  namn: string
  kategori: string
  pris: number
}

function TjänstKort({ namn, kategori, pris }: Props) {
  return (
    <div style={{ background: 'white', padding: '16px', borderRadius: '12px', marginBottom: '12px' }}>
      <span style={{ background: '#ede9fe', color: '#4f46e5', padding: '3px 10px', borderRadius: '99px', fontSize: '12px' }}>
        {kategori}
      </span>
      <h3 style={{ margin: '8px 0 4px' }}>{namn}</h3>
      <p style={{ color: '#4f46e5', fontWeight: 'bold' }}>{pris} kr</p>
    </div>
  )
}

export default TjänstKort