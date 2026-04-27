import { Button } from "react-bootstrap"
import './counter.css'
import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "../JS/action.counter"

const Counter = () => {
  //useSelector me permet de se servir du store
  const compteur = useSelector(state=> state.counter)
  const dispatch = useDispatch()
  return (
    <div className="counter">
      {/* //challenge : rajouter le pas de façon dynamique : input que l'utilisateur introduit */}
      <Button variant="outline-secondary" onClick={()=> dispatch(increment(3))}>Incrémenter</Button>
      <p>{compteur}</p>
      <Button variant="outline-secondary" onClick={()=> dispatch(decrement())}>Décrémenter</Button>
    </div>
  )
}

export default Counter
