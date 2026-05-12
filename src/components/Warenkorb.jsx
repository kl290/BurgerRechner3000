import { Button } from '@mui/material'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { useState } from "react"
import { useContext } from "react"
import { WarenkorbContext } from "./AktuelleInhalte"
import { useNavigate } from "react-router-dom"
import { GlobalContext } from "../App";

const Warenkorb = () => {
    const { warenkorb, add, remove, id, setId } = useContext(WarenkorbContext);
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
        <div className="warenkorbAnzeige">
            {Object.entries(warenkorb)
                .map(([name, anzahl]) => (
                    <div className="warenkorbArtikel" key={name}>
                        <div>
                            {name}: {anzahl} &nbsp; </div>

                        <div>
                            <button onClick={() => add(1, name)}>+</button>
                            <button onClick={() => remove(1, name)}>-</button>
                        </div>
                    </div>

                ))}
            <div className="BestellungAbschließenBox">
                <Button
                    className="BestellungAbschließen"
                    variant="contained"
                    onClick={handleBestellung}
                    style={{
                        width: "170px",
                        height: "35px",
                        fontSize: "10px",
                        background: "linear-gradient(to right, rgba(246, 125, 23, 1), rgba(219, 36, 12, 1))",
                        border: "none",
                    }}>
                    Zur Bestellübersicht
                </Button>
            </div>
        </div>
    )
}

export default Warenkorb