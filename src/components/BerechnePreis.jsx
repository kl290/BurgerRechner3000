import { useContext } from 'react'
import { GlobalContext } from '../App'

function BerechnePreis() {
    const {produkte} = useContext(GlobalContext)
    
    const data = JSON.parse(localStorage.getItem('warenkorb'))
    let gesamtPreis = 0

    for (const artikel in data) {
        const anzahl = data[artikel]

        const produkt = produkte.find(produkt => produkt.name === artikel);
        if (produkt && produkt.hasOwnProperty("preis")) {
            gesamtPreis += produkt.preis * anzahl;
           
        }
    }


    return (
            <div className="Gesamtpreis">Gesamtpreis: {gesamtPreis.toFixed(2)} €</div>
    )

}
export default BerechnePreis


