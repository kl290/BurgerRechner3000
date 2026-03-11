import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { WarenkorbContext } from "./AktuelleInhalte";

const Warenkorb = () => {
    const { warenkorb } = useContext(WarenkorbContext);
    const navigate = useNavigate();


    function handleBestellung() {
        navigate("/order")
    }

    return (
        <div className="warenkorbAnzeige">
            {Object.entries(warenkorb)
                .map(([name, anzahl]) => (
                    <div key={name}>
                        {name} : {anzahl}
                    </div>
                ))}

            <div>
                <button className="BestellungAbschließen" onClick={handleBestellung}>Bestellung Abschließen</button>
            </div>

        </div>

    );
}

export default Warenkorb;
