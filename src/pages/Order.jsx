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
    const { id } = useContext(GlobalContext)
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

    function handleMenuClick() {
        navigate('/')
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
        <WarenkorbContext.Provider value={{ warenkorb, setWarenkorb, add, remove, id }}>
            <div className="hintergrund">

                <div className="navigation">


                    <img
                        onClick={handleMenuClick}
                        src={MenuImg}
                        alt="Menu"
                        style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px' }} />

                    <img
                        src={burgerImg}
                        alt="Burger"
                        style={{ height: '190%', width: 'auto', paddingTop: '15px' }} />


                    <img
                        onClick={() => setWarenkorbOpen(!warenkorbOpen)}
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