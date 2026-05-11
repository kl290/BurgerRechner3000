import { useState } from "react"

function BestellItem(props) {


    const [anzahlBestimmen, setAnzahlBestimmen] = useState(1)

    const item = props.item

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
        props.add(anzahlBestimmen, item.name)
        setAnzahlBestimmen(1)
    }

    function handleRemove() {
        props.remove(anzahlBestimmen, item.name)
        setAnzahlBestimmen(1)

    }

    return (
        <div className="einzelnesElement">
            <p>
                <img src={`/${item.name.toLowerCase().replace(" ", "")}.png`}
                    alt={item.name}
                    style={{ height: '150px', width: 'auto', justifyContent: "center" }} />

            </p>

            <p className="BurgerGeld">{item.price}€</p>

            <p className="produktAuswählen">{item.name} &nbsp;
                <input type="number"
                    onChange={bindAnzahlBestimmen}
                    value={anzahlBestimmen}
                    style={{ width: "30px", height: "15px" }}

                />


                <button onClick={handleAdd}>+</button>
                <button onClick={handleRemove}>-</button>

            </p>

        </div>
    )

}

export default BestellItem