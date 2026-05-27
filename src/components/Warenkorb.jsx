import { Button } from '@mui/material'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { useState } from "react"
import { useContext } from "react"
import { WarenkorbContext } from "./AktuelleInhalte"
import { useNavigate } from "react-router-dom"
import { GlobalContext } from "../App";
import Pfeilrechts from "../assets/rechter-pfeil.png"

const Warenkorb = () => {
    const { warenkorb, add, remove, id, setId} = useContext(WarenkorbContext);
    const { bestellung, setBestellung } = useContext(GlobalContext)
    const navigate = useNavigate()


    async function handleBestellung() {

        const response = await fetch("http://localhost:3000/id")
        const data = await response.json()
        const newId = data
        setId(newId)

        const orderResponse = await fetch("http://localhost:3000/bestellung", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id: newId,
                items: warenkorb
            })
        })

        const orderData = await orderResponse.json()
        setBestellung(orderData)

        navigate("/order")
    }


    return (
    <div className="warenkorbAnzeige" style={{ height: '87%', borderRadius: '3px' }}>
        <div className="DeineAuswahl">Deine Auswahl</div>
        <div className="line"></div>

        {Object.keys(warenkorb).length === 0 ? (
            <div className="warenkorbLeer">
                Ihr Warenkorb ist leer
            </div>
        ) : (
            Object.entries(warenkorb).map(([name, anzahl]) => (
                <div className="warenkorbArtikel" key={name}>
                    <div>
                        {name}: {anzahl} &nbsp;
                    </div>

                    <div>
                        <button onClick={() => add(1, name)}>+</button>
                        <button onClick={() => remove(1, name)}>-</button>
                    </div>
                </div>
            ))
        )}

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
    </div>
)
}

export default Warenkorb