import { useState } from 'react'
import burgerImg from '../assets/Icon.BurgerRechner3000.png'
import Menu from '../components/Menu'
import Warenkorb from '../components/Warenkorb'
import { WarenkorbContext } from '../components/AktuelleInhalte'


const Home = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  const [warenkorbOpen, setWarenkorbOpen] = useState(true);

  const ausgangsWarenkorb = JSON.parse(localStorage.getItem("warenkorb")) || {}
  const [warenkorb, setWarenkorb] = useState(ausgangsWarenkorb)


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


  return ( 
    <WarenkorbContext.Provider value={{ warenkorb, add, remove }}>
      <div className="hintergrund">

        <div className="navigation">
          <button className="menu" onClick={() => setMenuOpen(!menuOpen)}>Menü</button>
          <img src={burgerImg} alt="Burger" style={{ height: '190%', width: 'auto', paddingTop: '15px' }} />
          <button className="warenkorbButton" onClick={() => setWarenkorbOpen(!warenkorbOpen)}>Warenkorb</button>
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