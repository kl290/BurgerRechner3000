import burgerImg from '../assets/Icon.BurgerRechner3000.png';
import iconWarenkorb from '../assets/warenkorb1.png';
import MenuImg from '../assets/menu.png';
import { useNavigate } from "react-router-dom";
import { Button, TextField } from '@mui/material';
import { useState } from 'react';

const LastOrders = () => {

    const [bestellungen, setBestellungen] = useState([])
    const [numberBestimmen, setNumberBestimmen] = useState(1)
    const navigate = useNavigate()

    const fetchBestellungen = () => {
        fetch("http://localhost:3000/letztenBestellungen", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ anzahl: numberBestimmen }),
        })
            .then((response) => response.json())
            .then((data) => setBestellungen(data.message))
    }

    const fetchAlleBestellungen = () => {
        fetch("http://localhost:3000/letztenBestellungen", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ wert: "alle" }),
        })
            .then((response) => response.json())
            .then((data) => {
                setBestellungen(data.message)
            })
    }

    function handleMenuClick() {
        navigate('/')
    }

    function handleClick() {
        navigate('/')
    }

    function bindNumberBestimmen(event) {
        let wert = parseInt(event.target.value)

        if (wert < 1) {
            wert = 1
        }

        if (isNaN(wert)) {
            wert = 1
        }
        setNumberBestimmen(wert)
    }

    return (
        <div className="hintergrund">
            <div className="navigation">
                <img
                    onClick={handleMenuClick}
                    src={MenuImg}
                    alt="Menu"
                    style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px' }}
                />
                <img
                    src={burgerImg}
                    alt="Burger"
                    style={{ height: '190%', width: 'auto', paddingTop: '15px' }}
                />
                <img
                    src={iconWarenkorb}
                    alt="Warenkorb"
                    style={{ height: '85%', width: 'auto', paddingTop: '15px', border: 'none', padding: '0px' }}
                />
            </div>

            <div className='Bestellungen'>
                {bestellungen.map((b) => (
                    <div key={b.id}>
                        <div>ID: {b.id}</div>
                        <div>Preis: {b.total_price}€</div>
                        <div>Status: {b.status}</div>
                        <div>Datum: {b.ordered_at}</div>
                        <hr />
                    </div>
                ))}
            </div>

            <div className="ganzenBestellungen">
                <div className="einzelneBestellung">
                    <div className="Mui-Knöpfe" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

                        <div className='verbunden'>
                            <TextField
                                id="standard-basic"
                                variant="standard"
                                type="number"
                                value={numberBestimmen}
                                onChange={bindNumberBestimmen}
                                style={{ width: '50px' }}
                            />

                            <Button
                                variant="contained"
                                onClick={fetchBestellungen}
                                style={{
                                    width: '250px',
                                    height: '50px',
                                    boxSizing: 'border-box',
                                    padding: '0',
                                    background: "linear-gradient(to right, rgba(246, 125, 23, 1), rgba(219, 36, 12, 1))",
                                    border: "none",
                                }}
                            >
                                Anzahl Bestellungen anzeigen
                            </Button> </div>

                        <Button
                            variant="contained"
                            onClick={fetchAlleBestellungen}
                            style={{
                                width: '250px',
                                height: '50px',
                                boxSizing: 'border-box',
                                padding: '0',
                                background: "linear-gradient(to right, rgba(246, 125, 23, 1), rgba(219, 36, 12, 1))",
                                border: "none",
                            }}
                        >
                            Alle anzeigen
                        </Button>

                        <Button
                            variant="contained"
                            onClick={handleClick}
                            style={{
                                width: '250px',
                                height: '50px',
                                boxSizing: 'border-box',
                                padding: '0',
                                background: "linear-gradient(to right, rgba(246, 125, 23, 1), rgba(219, 36, 12, 1))",
                                border: "none",
                            }}
                        >
                            Zurück zum Menü
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LastOrders;