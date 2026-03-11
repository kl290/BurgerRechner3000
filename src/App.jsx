import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom"; 
import Home from './pages/Home';
import Order from './pages/Order';

function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-white flex justify-center">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/order" element={<Order />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;