import produkte from '../data/data'

function BerechnePreis() {
    const data = JSON.parse(localStorage.getItem('warenkorb'))
    let gesamtPreis = 0

    for (const artikel in data) {
        const anzahl = data[artikel]

        const produkt = produkte.find(produkt => produkt.name === artikel);
        if (produkt) {
            gesamtPreis += produkt.preis * anzahl;
        }
    }


    return (
            <div className="Gesamtpreis">Gesamtpreis: {gesamtPreis.toFixed(2)} €</div>
    )

}
export default BerechnePreis


