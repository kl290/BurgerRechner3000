import { useState } from 'react'
import burgerImg from '../assets/Icon.BurgerRechner3000.png'
import Menu from '../components/Menu'
import Warenkorb from '../components/Warenkorb'
import { WarenkorbContext } from '../components/AktuelleInhalte'
import { useNavigate } from "react-router-dom"
import iconWarenkorb from '../assets/warenkorb1.png'
import MenuImg from '../assets/menu.png'
import { nanoid } from "nanoid"
import { Button } from '@mui/material'
import { GlobalContext } from "../App"
import { useContext } from "react"



const Home = () => {
  const { id, setId } = useContext(GlobalContext)
  const [warenkorbOpen, setWarenkorbOpen] = useState(false)
 

  const ausgangsWarenkorb = JSON.parse(localStorage.getItem("warenkorb")) || {}
  const [warenkorb, setWarenkorb] = useState(ausgangsWarenkorb)
  const navigate = useNavigate();

  async function add(anzahl, name) {
    if (anzahl <= 0) return

    let currentId = id

    if (Object.keys(warenkorb).length === 0 && currentId == null) {
      currentId = await hole_nanoid()
      setId(currentId)
    }

    const newWarenkorb = { ...warenkorb }

    if (!warenkorb.hasOwnProperty(name)) {
      newWarenkorb[name] = anzahl
    }
    else {
      newWarenkorb[name] = warenkorb[name] + anzahl
    }

    setWarenkorb(newWarenkorb)
    localStorage.setItem("warenkorb", JSON.stringify(newWarenkorb))
  }

  function remove(anzahl, name) {
    if (anzahl <= 0) return
    const newWarenkorb = { ...warenkorb }
    const berechne = warenkorb[name] - anzahl
    if (warenkorb.hasOwnProperty(name)) {
      if (berechne >= 1) {
        newWarenkorb[name] = berechne
      } else {
        delete newWarenkorb[name]
      }
    }
    setWarenkorb(newWarenkorb)
    localStorage.setItem("warenkorb", JSON.stringify(newWarenkorb))

  }

  let gesamtAnzahl = 0
  for (let anzahl of Object.values(warenkorb)) {
    gesamtAnzahl += anzahl
  }

  const handleBestellungClick = () => {
    navigate("/LastOrders")
  }

  async function hole_nanoid() {
    const response = await fetch("http://localhost:3000/id")
    const data = await response.json()

    setId(data)

    return data
  }





  return (
    <WarenkorbContext.Provider value={{ warenkorb, setWarenkorbOpen, add, remove, id, setId }}>
      <div className="hintergrund">

        <div className="navigation">


          <img
            src={MenuImg}
            alt="Menu"
            style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px', cursor: 'pointer' }} />



          <img
            src={burgerImg}
            alt="Burger"
            style={{ height: '190%', width: 'auto', paddingTop: '15px' }} />

          <div
            className='warenkorbPlusZahl'
            style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px', cursor: 'pointer' }}>
            <img
              onClick={() => setWarenkorbOpen(!warenkorbOpen)}
              src={iconWarenkorb}
              alt="warenkorb"
              style={{ height: '100%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px', cursor: 'pointer' }} />

            <div className="grünesKästchen">{gesamtAnzahl}</div>
            <div>{id}</div>
          </div>

        </div>

        <div className="menu-warenkorb">
          {<Menu />}
          <div className="warenkorb">
            {warenkorbOpen && <Warenkorb />}
          </div>
        </div>

        <div className='LetztenBestellungButton'>
          <Button
            onClick={handleBestellungClick}
            className="letztenBestellungen"
            variant="contained"
            style={{ fontSize: "11px", fontWeight: "bold" }}>

            Letzten Bestellungen
          </Button>
        </div>
      </div>
    </WarenkorbContext.Provider>
  )

}



export default Home;