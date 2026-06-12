import { Button } from '@mui/material'
import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { GlobalContext } from "../App";
import Pfeilrechts from "../assets/rechter-pfeil.png"
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const Warenkorb = () => {
    const {  setBestellung, warenkorb, add, remove} = useContext(GlobalContext)
    const navigate = useNavigate()


    async function handleBestellung() {
        const orderResponse = await fetch("http://localhost:3000/bestellung", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
            id: localStorage.getItem("id"),
            items: warenkorb
            })
        })

        const orderData = await orderResponse.json()
        setBestellung(orderData)

        navigate("/order")
    }


    return (
        <div className="warenkorbAnzeige" style={{ height: '87%', borderRadius: '3px' }}>
            <div className="DeineAuswahl">Warenkorb</div>
            <div className="line"></div>

            {Object.keys(warenkorb).length === 0 ? (
                <div className="warenkorbbb">
                    <br />
                    <ShoppingCartIcon style={{ fontSize: 60, color: "#000000" }} /> <br />
                    <span style={{ fontSize: '25px', marginBottom: '10px' }}>Fülle deinen Warenkorb</span> <br />
                    Füge einige leckere Gerichte aus der<br />
                    Speisekarte hinzu und bestelle dein Essen.
                </div>
            ) : (
                Object.entries(warenkorb).map(([name, anzahl]) => (
                    <div className="warenkorbArtikel" key={name}>
                        <div>
                            {name}: {anzahl} &nbsp;
                        </div>

                        <div>
                            <button onClick={() => remove(1, name)}>-</button>
                            <button onClick={() => add(1, name)}>+</button>

                        </div>
                    </div>
                ))
            )}

            {Object.keys(warenkorb).length > 0 && (
                <div className="BestellungAbschließenBox">
                    <Button
                        className="BestellungAbschließen"
                        variant="contained"
                        onClick={handleBestellung}
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            margin: '12px',
                            width: '280px',
                            fontSize: '12px',
                            background: "linear-gradient(to right, rgba(246, 125, 23, 1), rgba(219, 36, 12, 1))",
                            fontWeight: 'bold'
                        }}
                    >
                        Zur Bestellübersicht
                        <div>
                            <img
                                src={Pfeilrechts}
                                alt="Pfeil"
                                style={{
                                    height: '27px',
                                    width: 'auto',
                                    marginLeft: '8px',
                                }}

                            />
                        </div>
                    </Button>
                </div>
            )}
        </div>
    )
}

export default Warenkorb