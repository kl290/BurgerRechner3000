import produkte from '../data/data'

const ProduktBild = ({ name }) => {
    const produkt = produkte.find(bild => bild.name === name)

    if (produkt) {
        return <img
            src={produkt.bild}
            alt={produkt.name}
            style={{ width: '150px', height: 'auto' }} />
    }

    return (
        <p>Produkt nicht gefunden</p>
    )
}

export default ProduktBild