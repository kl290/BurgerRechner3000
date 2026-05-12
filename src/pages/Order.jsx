import { useContext, useState } from 'react'
import burgerImg from '../assets/Icon.BurgerRechner3000.png'
import WarenkorbOrder from '../components/WarenkorbOrder'
import { WarenkorbContext } from '../components/AktuelleInhalte'
import { useNavigate } from 'react-router-dom';
import iconWarenkorb from '../assets/warenkorb1.png'
import MenuImg from '../assets/menu.png'
import { GlobalContext } from "../App"

const Order = () => {
    const [warenkorbOpen, setWarenkorbOpen] = useState(true);
    const ausgangsWarenkorb = JSON.parse(localStorage.getItem("warenkorb")) || {}
    const [warenkorb, setWarenkorb] = useState(ausgangsWarenkorb)
    const navigate = useNavigate();

    return (
        <WarenkorbContext.Provider value={{ warenkorb, setWarenkorb }}>
            <div className="hintergrund">

                <div className="navigation">


                    <img
                        src={MenuImg}
                        alt="Menu"
                        style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px' }} />

                    <img
                        src={burgerImg}
                        alt="Burger"
                        style={{ height: '190%', width: 'auto', paddingTop: '15px' }} />


                    <img
                        src={iconWarenkorb}
                        alt="warenkorb"
                        style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px' }} />
                </div>



                <div className="warenkorbOrder">
                    {warenkorbOpen && <WarenkorbOrder />}
                </div>
            </div>
        </WarenkorbContext.Provider>
    )

}

export default Order