import { useContext } from "react"
import { WarenkorbContext } from "./AktuelleInhalte"
import { useNavigate } from "react-router-dom"

const Warenkorb = () => {
    const { warenkorb, add, remove } = useContext(WarenkorbContext);
    const navigate = useNavigate();

    function handleBestellung() {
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
                <button
                    className="BestellungAbschließen"
                    onClick={handleBestellung}
                    style={{ width: "170px", height: "35px" }}>
                    Zur Bestellübersicht
                </button>
            </div>


        </div>
    )
}

export default Warenkorb;