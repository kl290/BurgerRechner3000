import { useEffect, useContext, createContext } from 'react';
import BestellItem from './BestellItem'
import { GlobalContext } from '../App';


export const WarenkorbContext = createContext()

const AktuelleInhalte = ({ kategorie }) => {
    const wk = useContext(WarenkorbContext);
    const {produkte} = useContext(GlobalContext)

    return (
        <div className="inhalteContainer">
            {produkte
                .filter(item => item.category === kategorie)
                .map(item => (
                    <BestellItem
                        item={item}
                        key={item.id}
                        add={wk.add}
                        remove={wk.remove}
                    />
                ))}
        </div>
    )
}

export default AktuelleInhalte