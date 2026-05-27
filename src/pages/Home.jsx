import { useState } from 'react'
import burgerImg from '../assets/Icon.BurgerRechner3000.png'
import Menu from '../components/Menu'
import Warenkorb from '../components/Warenkorb'
import { WarenkorbContext } from '../components/AktuelleInhalte'
import { useNavigate } from "react-router-dom"
import iconWarenkorb from '../assets/warenkorb1.png'
import MenuImg from '../assets/menu.png'
import { nanoid } from "nanoid"
import AktuelleInhalte from '../components/AktuelleInhalte'
import { Button } from '@mui/material'
import { GlobalContext } from "../App"
import { useContext } from "react"
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import Drawer from '@mui/material/Drawer';



const Home = () => {
  const { id, setId } = useContext(GlobalContext)
  const [warenkorbOpen, setWarenkorbOpen] = useState(false)
  const [openWarning, setOpenWarning] = useState(false)
  const [aktuelleInhalte, setAktuelleInhalte] = useState("burger")


  const ausgangsWarenkorb = JSON.parse(localStorage.getItem("warenkorb")) || {}
  const [warenkorb, setWarenkorb] = useState(ausgangsWarenkorb)
  const navigate = useNavigate();

  function check_warenkorb() {
    if (Object.keys(warenkorb).length === 0) {
      setOpenWarning(true);
      setWarenkorbOpen(false);
      return;
    }

    setWarenkorbOpen(previous => !previous);
  }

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

    if (Object.keys(newWarenkorb).length === 0) {
      setWarenkorbOpen(false)
      return
    }
  }

  let gesamtAnzahl = 0
  for (let anzahl of Object.values(warenkorb)) {
    gesamtAnzahl += anzahl
  }




  return (
    <WarenkorbContext.Provider value={{ warenkorb, setWarenkorbOpen, add, remove, id, setId, aktuelleInhalte, setAktuelleInhalte }}>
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
            onClick={check_warenkorb}
            src={iconWarenkorb}
            alt="warenkorb"
            style={{ height: '100%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px', cursor: 'pointer' }} />

          <div className="grünesKästchen">{gesamtAnzahl}</div>
        </div>

      </div>

      <div className="menu-warenkorb">
        <div >{<Menu />}</div>
        <div >{aktuelleInhalte && <AktuelleInhalte kategorie={aktuelleInhalte} />}</div>
        <Drawer
        style={{marginLeft: '90px'}}
          anchor="right"
          open={warenkorbOpen}
          onClose={() => setWarenkorbOpen(false)}
        >
          <Warenkorb />
        </Drawer>
      </div>


      <Snackbar
        open={openWarning}
        autoHideDuration={2200}
        onClose={() => setOpenWarning(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setOpenWarning(false)}
          severity="warning"
          variant="filled"
        >
          Wähle zuerst ein Produkt aus
        </Alert>
      </Snackbar>
    </WarenkorbContext.Provider>
  )
}



export default Home;