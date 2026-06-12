import {  useContext } from 'react';
import BestellItem from './BestellItem'
import { GlobalContext } from '../App';

const AktuelleInhalte = ({ kategorie }) => {
    const { warenkorb, produkte } = useContext(GlobalContext)

    return (
        <div>
            <div className="ÜberschriftMenü">WÄHLE DEINE <span className='highlight'>{kategorie.toUpperCase()}</span></div>
            <div className="Line2"></div>
            <div className="inhalteContainer">
                {produkte
                    .filter(item => item.category === kategorie)
                    .map(item => (
                        <BestellItem
                            item={item}
                            key={item.id}
                            add={warenkorb.add}
                            remove={warenkorb.remove}
                        />
                    ))}
            </div>
        </div>
    )
}

export default AktuelleInhalte