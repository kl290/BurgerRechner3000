import { useContext } from "react"
import { WarenkorbContext } from "./AktuelleInhalte"
import { useNavigate } from "react-router-dom"
import ProduktBild from "../components/ProduktBild"
import { GlobalContext } from "../App"
import { Button } from '@mui/material'

const WarenkorbOrder = () => {
    const { warenkorb, add, remove } = useContext(WarenkorbContext)
    const { bestellung, id, setId } = useContext(GlobalContext)
    const navigate = useNavigate();

    const WarenkorbArray = Object.entries(warenkorb).map(([name, anzahl]) => ({ name, anzahl }))


    function handleSpeicherBestellung() {
        fetch("http://localhost:3000/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                order_id: id,
                items: WarenkorbArray
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log("Empfangsbestätigung: ", data.message)
            })
        localStorage.removeItem("warenkorb")

        navigate("/")
    }


    function handleMenuClick() {
        navigate("/")
    }

    return (
        <div className="warenkorbAnzeigeOrder">
            <div className="festerContainer">
                <div className="Spaltennamen">
                    <div className="produktt">PRODUKT</div>
                    <div></div>
                    <div className="anzahll">ANZAHL</div>
                    <div className="einzelpreiss">EINZELPREIS</div>
                </div>
                {bestellung?.items?.map(item => (
                    <div className="warenkorbArtikelOrder" key={item.name}>
                        <div className="anzeigeProdukte">
                            <div className="Moe">
                                <div className="OrderBild" ><ProduktBild name={item.name} /></div>
                                <div className="OrderName">{item.name}</div>
                                <div className="OrderAnzahl"> {item.anzahl}</div>
                                <div className="OrderPreis">{item.price}€</div>
                            </div>

                        </div>

                    </div>
                ))}
                <div>
                    <div className="fußseite">
                        <div></div>
                        <div></div>
                        <div className="Gesamtpreis">GESAMTPREIS</div>
                        <div style={{ fontSize: "24px", fontWeight: "600", color: "rgb(236, 89, 10)" }}>{bestellung?.total_price.toFixed(2) ?? '0.00'}€</div>
                    </div>
                </div>


            </div>


            <div className="BestellungAbschließenBox2">
                <Button
                    className="zurückZumMenü"
                    variant="contained"
                    onClick={handleMenuClick}
                    style={{
                        marginRight: "10px",
                        borderRadius: "7px",
                        background: "white",
                        color: "black",
                        width: "100%",
                        border: "2px solid rgb(243, 123, 58)",
                        boxShadow: "0 0 0 0px",
                        marginRight: "6px",
                        justifyContent: "center",
                        paddingTop: "12px",
                        paddingBottom: "12px"
                    }}>

                    <img
                        src="/back.png"
                        alt="icon"
                        style={{
                            width: "14px",
                            height: "14px",
                            marginRight: "10px",
                            alignItems: "center",
                            filter: "invert(38%) sepia(95%) saturate(2200%) hue-rotate(-10deg) brightness(75%) contrast(120%)"
                        }}
                        onClick={handleMenuClick}
                    />
                    Zurück zum Menü</Button>

                <Button
                    className="BestellungAbschließen"
                    variant="contained"
                    onClick={handleSpeicherBestellung}
                    style={{
                        borderRadius: "7px",
                        background: "linear-gradient(to right, rgba(246, 125, 23, 1), rgba(219, 36, 12, 1))",
                        border: "none",
                        color: "white",
                        width: "100%",
                        marginLeft: "6px",
                        justifyContent: "center"
                    }}>
                    <img
                        src="/shopping-bag.png"
                        alt="icon"
                        style={{
                            width: "23px",
                            height: "23px",
                            marginRight: "10px",
                            filter: "invert(1)",
                            alignItems: "center"
                        }}
                        onClick={handleSpeicherBestellung}
                    />
                    Bestellung Abschließen
                </Button>
            </div>

        </div >

    )
}

export default WarenkorbOrder;