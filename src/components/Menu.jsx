import Burger from '../assets/burger.png'
import Beilagen from '../assets/beilagen.png'
import Getränke from '../assets/getränke.png'
import BurgerBild from '../assets/flying-ingredients.png'
import Uhr from '../assets/zukunft.png'
import { useState } from 'react'
import { Button } from '@mui/material'
import { useNavigate } from "react-router-dom"
import { useContext } from 'react'
import { WarenkorbContext } from "./AktuelleInhalte"

const Menu = () => {
    const { aktuelleInhalte, setAktuelleInhalte } = useContext(WarenkorbContext)
    const navigate = useNavigate()

    const handleBestellungClick = () => {
        navigate("/LastOrders")
    }


    return (

        <div className="menuPunkt">

            <div
                className={`menuPunkte ${aktuelleInhalte === "burger" ? "active" : ""}`}
                onClick={() => setAktuelleInhalte("burger")}
            >
                <img src={Burger} alt="Burger" style={{ height: '70px', width: 'auto' }} />
                Burger
            </div>

            <div
                className={`menuPunkte ${aktuelleInhalte === "beilagen" ? "active" : ""}`}
                onClick={() => setAktuelleInhalte("beilagen")}
            >
                <img src={Beilagen} alt="Beilagen" style={{ height: '70px', width: 'auto' }} />
                Beilagen
            </div>

            <div
                className={`menuPunkte ${aktuelleInhalte === "getränke" ? "active" : ""}`}
                onClick={() => setAktuelleInhalte("getränke")}
            >
                <img src={Getränke} alt="Getränke" style={{ height: '70px', width: 'auto' }} />
                Getränke
            </div>

            <div>
                <img src={BurgerBild} alt="Getränke" style={{ height: '185px', width: 'auto', position: 'absolute', marginLeft: "1.6%" }} />
            </div>
            <div style={{marginBottom: '40px'}}>
                <Button
                    onClick={handleBestellungClick}
                    className="letztenBestellungen"
                    variant="contained"
                    style={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        background: "linear-gradient(to right, rgba(246, 125, 23, 1), rgba(219, 36, 12, 1))",
                        border: "none",
                        marginTop: "80px",
                        marginBottom: "30px",
                        width:"90%"
                    }}>

                    <div><img src={Uhr} alt="Uhr" style={{ height: '17px', width: 'auto', marginRight: '5px', justifyContent:'center', alignItems:'center', display:'flex'}}/></div>
                    Letzten Bestellungen
                </Button>
            </div>
        </div>
    )
}

export default Menu