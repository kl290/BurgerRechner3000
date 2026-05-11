import { Button } from '@mui/material'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { useState } from "react"
import { useContext } from "react"
import { WarenkorbContext } from "./AktuelleInhalte"
import { useNavigate } from "react-router-dom"
import { GlobalContext } from "../App";

const Warenkorb = () => {
    const { warenkorb, add, remove, id } = useContext(WarenkorbContext);
    const { bestellung, setBestellung } = useContext(GlobalContext)
    const navigate = useNavigate()
    const [openWarning, setOpenWarning] = useState(false)


    function handleBestellung() {
        if (Object.keys(warenkorb).length === 0) {
            setOpenWarning(true)
            return

        }

        fetch("http://localhost:3000/bestellung", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id: id,
                items: warenkorb
            })
        })
            .then(response => response.json())
            .then(data => {
                setBestellung(data)
            })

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
                    style={{ width: "170px", height: "35px", fontSize: "10px" }}>
                    Zur Bestellübersicht
                </Button>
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
        </div>
    )
}

export default Warenkorb