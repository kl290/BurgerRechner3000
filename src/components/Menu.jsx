import Burger from '../assets/burger.png'
import Beilagen from '../assets/beilagen.png'
import Getränke from '../assets/getränke.png'
import {useState} from 'react'
import Inhalte from './AktuelleInhalte'

const Menu = () => {
    const [aktuelleInhalte, setAktuelleInhalte] = useState("")


    return (
        <div className="mainPart">

            <div className="menuPunkt">

                <p className="menuPunkte" onClick={() => setAktuelleInhalte("burger")}>
                    <img src={Burger} alt="Burger" style={{ height: '70px', width: 'auto' }} />
                    Burger</p>
                <p className="menuPunkte" onClick={() => setAktuelleInhalte("beilagen")}>
                    <img src={Beilagen} alt="Beilagen" style={{ height: '70px', width: 'auto' }} />
                    Beilagen</p>
                <p className="menuPunkte" onClick={() => setAktuelleInhalte("getränke")}>
                    <img src={Getränke} alt="Getränke" style={{ height: '70px', width: 'auto' }} />
                    Getränke</p>
            </div>

            {aktuelleInhalte && <Inhalte kategorie={aktuelleInhalte}/>}

        </div>
        

    )
};

export default Menu;