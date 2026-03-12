import { useEffect, useContext, createContext } from 'react';
import Data from '../data/data'
import BestellItem from './BestellItem'


export const WarenkorbContext = createContext()

const AktuelleInhalte = ({ kategorie }) => {
    const wk = useContext(WarenkorbContext);


    useEffect(() => {
        console.log(wk.warenkorb)
    }, [wk.warenkorb])

    return (
        <div className="inhalteContainer">
            {Data
                .filter(item => item.kategorie === kategorie)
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