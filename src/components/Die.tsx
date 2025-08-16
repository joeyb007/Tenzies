import type {JSX} from 'react'
import "../styles/Die.css"

type DieProps = {
    value: number
    isHeld: boolean
    id: string
    changeHeldStatus: (id:string) => void
}

function Die(props:DieProps): JSX.Element{
    const styles = {
        backgroundColor: props.isHeld ? "#59E391" : "white"
    }
    return (
        <button style={styles} onClick={() => props.changeHeldStatus(props.id)} className={`die ${props.isHeld ? "held" : ""}`}>{props.value}</button>
    )
}

export default Die