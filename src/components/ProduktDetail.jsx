import { useContext } from "react"
import { GlobalContext } from "../App"
import { useParams, useNavigate } from "react-router-dom"
import CloseIcon from '@mui/icons-material/Close'
import IconButton from '@mui/material/IconButton'
import { useState } from "react"

function ProduktDetail() {
    const [anzahlBestimmen, setAnzahlBestimmen] = useState(1)
    const { produkte, setWarenkorb, setId } = useContext(GlobalContext)
    const { name } = useParams()
    const navigate = useNavigate()

    const product = produkte.find(p => p.name === name)

    function bindAnzahlBestimmen(event) {
        let wert = parseInt(event.target.value)
        if (wert < 1) {
            wert = 1
        }
        if (isNaN(wert)) {
            wert = 1
        }
        if (wert > 20) {
            wert = 20
        }

        setAnzahlBestimmen(wert)
    }

    function handleAdd() {
        if (anzahlBestimmen < 20) {
            setAnzahlBestimmen(anzahlBestimmen + 1)
        }
    }

    function handleRemove() {
        if (anzahlBestimmen > 1) {
            setAnzahlBestimmen(anzahlBestimmen - 1)
        }
    }

    async function handleklick() {
        let sessionId = localStorage.getItem("id")

        
        if (!sessionId) {
            const response = await fetch("http://localhost:3000/id")
            sessionId = await response.json()

            setId(sessionId);
            localStorage.setItem("id", sessionId)
        }

        navigate(`/${sessionId}`)

        setWarenkorb(function (prev) {
            const updated = { ...prev }

            if (updated[product.name]) {
                updated[product.name] += anzahlBestimmen
            } else {
                updated[product.name] = anzahlBestimmen
            }

            return updated
        });


    }

    function getPrice() {
        return (product.price * anzahlBestimmen).toFixed(2)

    }

    return (
        <div className="detailCard">

            <IconButton
                className="closeButton"
                onClick={() => navigate("/")}
            >
                <CloseIcon />
            </IconButton>

            <div className="produktPage">

                <div className="produktBild">
                    <img
                        src={`/${product.name.toLowerCase().replace(" ", "")}.png`}
                        alt={product.name}
                    />
                </div>

                <div className="produktContent">

                    <h1 className="produktTitel">{product.name}</h1>

                    <div className="produktNaehrwerte">
                        {product.kj} kJ | {product.kcal} kcal
                    </div>

                    <p className="produktBeschreibung">
                        {product.beschreibung}
                    </p>
                    <div style={{ display: 'flex' }}>
                        <div><p className="minusplus"><button onClick={handleRemove} style={{ color: "rgb(223, 88, 10)", backgroundColor: "white", border: "1px solid rgb(223, 88, 10)", height: '30px', width: '30px', borderRadius: '4px', fontWeight: "900", fontSize: '22px' }}>-</button>
                            <input type="number"
                                onChange={bindAnzahlBestimmen}
                                value={anzahlBestimmen}
                                style={{ width: "30px", height: "15px", textAlign: "center", border: "none", fontWeight: "bold" }}
                            />


                            <button onClick={handleAdd} style={{ color: "rgb(223, 88, 10)", backgroundColor: "white", border: "1px solid rgb(223, 88, 10)", height: '30px', width: '30px', borderRadius: '4px', fontWeight: "900", fontSize: '19px' }}>+</button></p>
                        </div>
                        <div><button onClick={handleklick} style={{ color: "white", backgroundColor: "#ff7a00", height: '30px', width: '350px', borderRadius: '9px', fontWeight: "900", fontSize: '19px', marginTop: '16px', marginLeft: '40px', border: 'none' }}>Hinzufügen &nbsp;<span>{getPrice()}€</span></button></div>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default ProduktDetail;