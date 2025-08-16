import './styles/App.css'
import Die from './components/Die.tsx'
import {useState} from 'react'
import {nanoid} from 'nanoid'
import Confetti from 'react-confetti'

function App() {
  type Die = {
      value: number
      isHeld: boolean
      id: string
    }

  function generateDice(): Die[]{
        return new Array(10)
        .fill(0)
        .map(() => {
          return {
            value: Math.ceil(6*Math.random()),
            isHeld: false,
            id: nanoid()
          }
        })
    }

    const [dice, setDice] = useState<Die[]>(() => generateDice())
    function changeHeldStatus(id:string): void{
      setDice((prevDice:Die[]):Die[] => {
        return prevDice.map((prevDie:Die) => {
          return prevDie.id === id ? {...prevDie, isHeld: !prevDie.isHeld}: prevDie
        }) 
      })
    }
    function startNewGame(){
      setDice(generateDice())
    }
    const diceArray = dice.map( die => <Die value={die.value} isHeld={die.isHeld} key={die.id} id={die.id} changeHeldStatus={changeHeldStatus}/>)
    function reRollDice(): void{
      setDice((prevDice:Die[]):Die[] => {
          return prevDice.map((prevDie:Die):Die => (
            prevDie.isHeld ? 
            prevDie : 
            {...prevDie, value: (Math.ceil(6*Math.random()))}
          ))
      })
    }
    let gameWon = false
    if(dice.every(die => die.isHeld === true) && dice.every(die => die.value === dice[0].value)){
      gameWon = true
    }
  return (
    <main>
      {gameWon && <Confetti/>}
      <h1 className='title'>Tenzies</h1>
      <p className='instructions'>Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div id='dieContainer'>
        {diceArray}
      </div>
      <button id='reRoll'onClick={gameWon? startNewGame : reRollDice}>{gameWon ? 'New Game' : 'Roll Dice'}</button>
    </main>
  )
}

export default App
