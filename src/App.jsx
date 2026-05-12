import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Order from './pages/Order';
import LastOrders from './pages/LastOrders';
import { createContext, useEffect, useState } from 'react';

export const GlobalContext = createContext()

function App() {

    const [warenkorb, setWarenkorb] = useState(() =>
        JSON.parse(localStorage.getItem("warenkorb")) || {})
    const [produkte, setProdukte] = useState([])
    const [bestellung, setBestellung] = useState()
    const [id, setId] = useState(null)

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

    return (
        <BrowserRouter>
            <div className="min-h-screen bg-white flex justify-center">
                <GlobalContext.Provider value={{
                    produkte, bestellung, id, setId, setBestellung, warenkorb,
                    setWarenkorb
                }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/order" element={<Order />} />
                        <Route path="/LastOrders" element={<LastOrders />} />
                    </Routes>
                </GlobalContext.Provider>
            </div>
        </BrowserRouter>
    );
}

export default App;