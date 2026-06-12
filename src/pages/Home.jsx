import Menu from '../components/Menu'
import Warenkorb from '../components/Warenkorb'
import AktuelleInhalte from '../components/AktuelleInhalte'
import { GlobalContext } from "../App"
import { useContext } from "react"

const Home = () => {
  const { aktuelleInhalte } = useContext(GlobalContext)

  return (
    <div className="menu-warenkorb">
      <div >{<Menu />}</div>
      <div >{aktuelleInhalte && <AktuelleInhalte kategorie={aktuelleInhalte} />}</div>
      <div className="warenkorbb"><Warenkorb /></div>
    </div>
  )
}



export default Home;