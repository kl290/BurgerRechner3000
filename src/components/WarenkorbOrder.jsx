import { useContext } from "react"
import { WarenkorbContext } from "./AktuelleInhalte"
import { useNavigate } from "react-router-dom"
import ProduktBild from "../components/ProduktBild"
import { GlobalContext } from "../App"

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
        localStorage.removeItem("order_id")
        navigate("/")
    }


    function handleMenuClick() {
        navigate("/")
    }

    return (
        <div className="warenkorbAnzeigeOrder">
            <div className="festerContainer">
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

            </div>

            <div className="Preis">{bestellung?.total_price.toFixed(2) ?? '0.00'}€</div>
            <div className="BestellungAbschließenBox2">
                <button
                    className="zurückZumMenü"
                    onClick={handleMenuClick}
                    style={{ width: "170px", height: "50px" }}>
                    Zurück zum Menü</button>

                <button
                    className="BestellungAbschließen"
                    onClick={handleSpeicherBestellung}
                    style={{ width: "230px", height: "50px" }}>
                    Bestellung Abschließen
                </button>
            </div>

        </div >

    )
}

export default WarenkorbOrder;