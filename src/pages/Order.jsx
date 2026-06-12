import { useContext } from 'react'
import WarenkorbOrder from '../components/WarenkorbOrder'
import { GlobalContext } from "../App"

const Order = () => {
    const { warenkorbOpen } = useContext(GlobalContext)

    return (
        <div className="hintergrund">
            <div className="warenkorbOrder">
                {warenkorbOpen && <WarenkorbOrder />}
            </div>
        </div>
    )

}

export default Order