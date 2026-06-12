import Burger from '../assets/burger.png'
import Beilagen from '../assets/beilagen.png'
import Getränke from '../assets/getränke.png'
import { useContext } from 'react'
import { GlobalContext } from "../App"

const Menu = () => {
    const { aktuelleInhalte, setAktuelleInhalte } = useContext(GlobalContext)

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
        </div>
    )
}

export default Menu