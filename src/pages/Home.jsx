import { useState } from 'react'
import burgerImg from '../assets/Icon.BurgerRechner3000.png'
import Menu from '../components/Menu'
import Warenkorb from '../components/Warenkorb'
import { WarenkorbContext } from '../components/AktuelleInhalte'
import { useNavigate } from "react-router-dom"
import iconWarenkorb from '../assets/warenkorb1.png'
import MenuImg from '../assets/menu.png'


const Home = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  const [warenkorbOpen, setWarenkorbOpen] = useState(false);

  const ausgangsWarenkorb = JSON.parse(localStorage.getItem("warenkorb")) || {}
  const [warenkorb, setWarenkorb] = useState(ausgangsWarenkorb)
  const navigate = useNavigate();


  function add(anzahl, name) {
    if (anzahl <= 0) return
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

  function handleBestellung() {
    navigate("/order")
  }

  let gesamtAnzahl = 0
  for (let anzahl of Object.values(warenkorb)) {
    gesamtAnzahl += anzahl
  }



  return (
    <WarenkorbContext.Provider value={{ warenkorb, setWarenkorbOpen, add, remove }}>
      <div className="hintergrund">

        <div className="navigation">


          <img
            onClick={() => setMenuOpen(!menuOpen)}
            src={MenuImg}
            alt="Menu"
            style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px', cursor:'pointer' }} />



          <img
            src={burgerImg}
            alt="Burger"
            style={{ height: '190%', width: 'auto', paddingTop: '15px' }} />

          <div
            className='warenkorbPlusZahl'
            style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px', cursor:'pointer' }}>
            <img 
              onClick={() => setWarenkorbOpen(!warenkorbOpen)}
              src={iconWarenkorb}
              alt="warenkorb"
              style={{ height: '100%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px', cursor:'pointer'}} />

            <div className="grünesKästchen">{gesamtAnzahl}</div>
          </div>

        </div>

        <div className="menu-warenkorb">
          {menuOpen && <Menu />}
          <div className="warenkorb">
            {warenkorbOpen && <Warenkorb />}
          </div>
        </div>
      </div>
    </WarenkorbContext.Provider>
  )

}



export default Home;