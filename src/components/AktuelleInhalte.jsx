import { useEffect, useContext, createContext } from 'react';
import BestellItem from './BestellItem'
import { GlobalContext } from '../App';
import { useState } from 'react';


export const WarenkorbContext = createContext()

const AktuelleInhalte = ({ kategorie }) => {
    const wk = useContext(WarenkorbContext);
    const { produkte } = useContext(GlobalContext)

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
                            add={wk.add}
                            remove={wk.remove}
                        />
                    ))}
            </div>
        </div>
    )
}

export default AktuelleInhalte