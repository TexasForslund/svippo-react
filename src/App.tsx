import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Startsida from './pages/Startsida.tsx'
import LäggTill from './pages/LäggTill.tsx'

export interface Tjänst {
  namn: string
  kategori: string
  pris: number
  beskrivning: string
}

function App() {
  const [tjänster, setTjänster] = useState<Tjänst[]>(function() {
    const sparade = localStorage.getItem("tjänster")
    return sparade ? JSON.parse(sparade) : [
      { namn: "Gräsklippning", kategori: "Trädgård", pris: 299, beskrivning: "Klipper din gräsmatta snabbt och noggrant." },
      { namn: "Matematikhjälp", kategori: "Studiehjälp", pris: 199, beskrivning: "Hjälper dig med matematik på gymnasienivå." },
    ]
  })

  useEffect(function() {
    localStorage.setItem("tjänster", JSON.stringify(tjänster))
  }, [tjänster])

  function läggTillTjänst(tjänst: Tjänst) {
    setTjänster([...tjänster, tjänst])
  }

  return (
    <Routes>
      <Route path="/" element={<Startsida tjänster={tjänster} />} />
      <Route path="/lägg-till" element={<LäggTill onLäggTill={läggTillTjänst} />} />
    </Routes>
  )
}

export default App