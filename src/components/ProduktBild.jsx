

const ProduktBild = ({ name }) => {

    return (
    <img
        src={`${name.toLowerCase().replace(" ", "")}.png`}
        alt={name}
        style={{ width: '150px', height: 'auto' }} />)




}

export default ProduktBild