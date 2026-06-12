import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Order from './pages/Order';
import ProduktDetail from './components/ProduktDetail';
import { createContext, useEffect, useState } from 'react';

export const GlobalContext = createContext()

function App() {

    const [warenkorb, setWarenkorb] = useState(() =>
        JSON.parse(localStorage.getItem("warenkorb")) || {})
    const [produkte, setProdukte] = useState([])
    const [bestellung, setBestellung] = useState()
    const [id, setId] = useState(null)
    const [aktuelleInhalte, setAktuelleInhalte] = useState("burger")
    const [warenkorbOpen, setWarenkorbOpen] = useState(true);


    useEffect(() => {
        localStorage.setItem("warenkorb", JSON.stringify(warenkorb))
    }, [warenkorb])

    useEffect(() => {
        fetch("http://localhost:3000/produkte")
            .then(response => response.json())
            .then(data => {
                setProdukte(data)
            })

    }, [])

    function add(anzahl, name) {
        if (anzahl <= 0) return

        const newWarenkorb = { ...warenkorb }
        if (!warenkorb.hasOwnProperty(name)) {
            newWarenkorb[name] = anzahl
        }
        else {
            newWarenkorb[name] = warenkorb[name] + anzahl
        }

        setWarenkorb(newWarenkorb)
        localStorage.setItem("warenkorb", JSON.stringify(newWarenkorb))
    }

    function remove(anzahl, name) {
        if (anzahl <= 0) return
        const newWarenkorb = { ...warenkorb }
        const berechne = warenkorb[name] - anzahl
        if (warenkorb.hasOwnProperty(name)) {
            if (berechne >= 1) {
                newWarenkorb[name] = berechne
            } else {
                delete newWarenkorb[name]
            }
        }

        setWarenkorb(newWarenkorb)
        localStorage.setItem("warenkorb", JSON.stringify(newWarenkorb))
    }

    return (
        <BrowserRouter>
            <div className="min-h-screen bg-white flex justify-center">
                <GlobalContext.Provider value={{
                    produkte, bestellung, id, setId, setBestellung, warenkorb, add, remove,
                    setWarenkorb, aktuelleInhalte, setAktuelleInhalte, warenkorbOpen, setWarenkorbOpen
                }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/:id" element={<Home />} />
                        <Route path="/product/:name" element={<ProduktDetail />} />
                        <Route path="/order" element={<Order />} />
                    </Routes>
                </GlobalContext.Provider>
            </div>
        </BrowserRouter>
    );
}

export default App;