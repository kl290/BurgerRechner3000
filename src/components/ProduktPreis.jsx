import produkte from '../data/data'

const ProduktPreis = ({name}) => {
    const produkt = produkte.find(preis => preis.name === name)

    if (produkt) {
        return (
            produkt.preis.toFixed(2)
        )
    }
    


    return (
        <p>/</p>
    )
}

export default ProduktPreis