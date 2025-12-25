// Ajeeb imports
import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import './App.css'

function App() {
  // State ka naam bhi weird
  const [dataKaDher, setDataKaDher] = useState([])
  const [taazaKhabar, setTaazaKhabar] = useState(null)

  // Side effects
  useEffect(() => {
    // Connection banao
    const taar = new WebSocket('ws://localhost:8000/ws/energy/')

    taar.onopen = () => {
      console.log('Jadoo shuru! Connection jud gaya')
    }

    taar.onmessage = (sandesh) => {
      const asliMaal = JSON.parse(sandesh.data)
      const abhiKaWaqt = new Date().toLocaleTimeString()
      
      const nayaPacket = {
        ...asliMaal,
        waqt: abhiKaWaqt,
        id: Math.random()
      }
      
      setTaazaKhabar(nayaPacket)
      setDataKaDher((purana) => {
        const nayaList = [...purana, nayaPacket]
        // Jyada kachra mat jama karo
        if (nayaList.length > 20) return nayaList.slice(1)
        return nayaList
      })
    }
    
    return () => taar.close()
  }, [])

  return (
    <div className="bhoot-bungalow">
      <h1 className="sar-phira-heading">⚡ Bijli Ka Jhatka ⚡</h1>
      
      <div className="khichdi-ui">
        {taazaKhabar ? (
          <div className="dabba-gul">
             <h2 className="chamkila-text">
               Garmi: {taazaKhabar.garmi.toFixed(2)} °C
             </h2>
             <h2 className="bhadkau-text">
               Taqat: {taazaKhabar.taqat.toFixed(0)} Watts
             </h2>
             <marquee style={{color: 'white'}}>Bijli bachaao, desh banao...</marquee>
          </div>
        ) : (
           <p style={{color: 'white', fontSize: '24px'}}>Ruko zara, sabar karo... data aa raha hai</p>
        )}
        
        <div className="tedha-chart">
           <LineChart width={800} height={400} data={dataKaDher}>
              <CartesianGrid strokeDasharray="3 3" stroke="pink" />
              <XAxis dataKey="waqt" stroke="yellow" />
              <YAxis stroke="cyan" />
              <Tooltip contentStyle={{backgroundColor: 'lime', color: 'blue', border: '3px solid red'}} />
              <Legend />
              <Line type="step" dataKey="garmi" stroke="red" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="taqat" stroke="orange" activeDot={{ r: 8 }} />
           </LineChart>
        </div>
      </div>
      
      <button className="faaltu-button" onClick={() => alert('Bola tha mat dabana! Ab bhugto!')}>
        Mat Dabana 🚫
      </button>

      <footer style={{marginTop: '30px', color: 'gray'}}>
        <p>Copyright @ 2025 SmartHome Weird Edition</p>
      </footer>
    </div>
  )
}

export default App
