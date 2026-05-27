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
                    style={{ height: '150px', width: '220px', justifyContent: "center" }} />

            </p>

            <p className="BurgerGeld">{item.price}€</p>
            <p className="produktAuswählen" style={{fontWeight:"bold"}}>{item.name} &nbsp;</p>
            <p className="minusplus"><button onClick={handleRemove} style={{ color: "rgb(223, 88, 10)", backgroundColor: "white", border: "1px solid rgb(223, 88, 10)", height: '30px', width: '30px', borderRadius: '4px', fontWeight:"900", fontSize: '22px'}}>-</button>
                <input type="number"
                    onChange={bindAnzahlBestimmen}
                    value={anzahlBestimmen}
                    style={{ width: "30px", height: "15px", textAlign: "right", border: "none", fontWeight:"bold"}}
                />


                <button onClick={handleAdd} style={{ color: "rgb(223, 88, 10)", backgroundColor: "white", border: "1px solid rgb(223, 88, 10)", height: '30px', width: '30px', borderRadius: '4px', fontWeight:"900", fontSize: '19px'}}>+</button></p>



        </div>
    )

}

export default BestellItem