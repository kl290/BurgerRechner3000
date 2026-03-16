import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { WarenkorbContext } from "./AktuelleInhalte"
import ProduktBild from "../components/ProduktBild"
import ProduktPreis from "../components/ProduktPreis"
import BerechnePreis from "./BerechnePreis"

const WarenkorbOrder = () => {
    const { warenkorb } = useContext(WarenkorbContext);
    const navigate = useNavigate();

    let anzahl = parseInt(localStorage.getItem("Anzahl Bestellungen")) || 0

    function anzahlErhöhen() {
        anzahl += 1
        localStorage.setItem("Anzahl Bestellungen", anzahl)
        return anzahl
    }


    function handleSpeicherBestellung() {
        anzahlErhöhen()
        localStorage.setItem(`${anzahl} Bestellung`, JSON.stringify(warenkorb))
        localStorage.removeItem("warenkorb");
        navigate("/")
    }


    function handleMenuClick() {
        navigate("/")
    }

    return (
        <div className="warenkorbAnzeigeOrder">
            <div className="festerContainer">
                {Object.entries(warenkorb)
                    .map(([name, anzahl]) => (
                        <div className="warenkorbArtikelOrder" key={name}>
                            <div className="anzeigeProdukte">
                                <div className="Moe">

                                    <div className="OrderBild" ><ProduktBild name={name} /></div>
                                    <div className="OrderName">{name}</div>
                                    <div className="OrderAnzahl"> {anzahl}</div>
                                    <div className="OrderPreis"><ProduktPreis name={name} />€</div>
                                </div>

                            </div>

                        </div>
                    ))}

            </div>

            <div className="Preis"><BerechnePreis /></div>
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