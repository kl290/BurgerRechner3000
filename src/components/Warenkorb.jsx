import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { WarenkorbContext } from "./AktuelleInhalte"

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
                        {name}: {anzahl} &nbsp;
                        <button onClick={() => add(1, name)}>+</button>
                        <button onClick={() => remove(1, name)}>-</button>
                    </div>
                ))}

            <div>
                <button className="BestellungAbschließen" onClick={handleBestellung}>
                    Bestellung Abschließen
                </button>
            </div>
        </div>
    )
}

export default Warenkorb;