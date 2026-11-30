import { Link } from 'react-router-dom'
import { useState,useEffect } from 'react'
import "../css/roomlist.css"
import "../css/font.css"


export default function Roomlist() {
  const [cof,setcof] = useState(0.15625)
  const [playerwidth,setplayerwidth] = useState(0)
  const [sebut,setsebut] = useState(false)
  const [minutes, setminutes] = useState(0)
  const [seconds, setseconds] = useState(0)
  const [time,settime] = useState(0)

  useEffect(() => {
    const timeinsec = Number(minutes) * 60 + Number(seconds)
    settime(timeinsec)
  },[minutes,seconds])

  const hadleClick = (numbut) => {
    if(numbut == 1){
      if(cof !== 0.15625){
        setcof(0.15625)
      }
    }
    else if (numbut == 2){
      if(cof !== 0.18){
        setcof(0.18)
      }
    }
    else if (numbut == 3){
      if(cof !== 0.20625){
        setcof(0.20625)
      }
    }
  }
  
  return (
    <div className='back'>
      <div className='window'>
        <div className='name'>Mine Sweeper</div>
        <Link to="/room" state={[16,cof,null]} className='roombut'>16x 16</Link>
        <Link to="/room" state={[32,cof,null]} className='roombut'>32x 32</Link>
        <Link to="/room" state={[40,cof,null]} className='roombut'>40x 40</Link>
        <Link to="/room" state={playerwidth >= 10 ? [playerwidth,cof,time] : [10,cof,time]} className='roombut'>Custom Room</Link>
        <div className='set' onClick={() => {setsebut(true)}}/>
        {
          sebut ? (
          <div className="setwindow">
          <div className='setname'>Settings Custom Room <div className='exit' onClick={() => {setsebut(false)}}/></div>
          <div className='oneset'>Rows: {sebut ? <input className='input' value={playerwidth} type='number' onChange={(e) => {setplayerwidth(e.target.value)}} min={10} max={40}/> : <></>}</div>
          <div className='oneset'>Columns: {playerwidth}</div>
          <div className='oneset'>Time: 
            <input type='number' className='input' min={0} max={59} onChange={(e) => {setminutes(e.target.value)}}/> min 
            <input type='number' className='input' min={0} max={59} onChange={(e) => {setseconds(e.target.value)}}/> sec
          </div>
        </div>
        ) : 
        (<></>)
        }
        <div className='butwindow'>
          <div className={cof == 0.15625 ? "butactived" : "but"} onClick={() => {hadleClick(1)}}>Easy</div>
          <div className={cof == 0.18 ? "but1actived" : "but1"} onClick={() => {hadleClick(2)}}>Medium</div>
          <div className={cof == 0.20625 ? "but1actived" : "but1"} onClick={() => {hadleClick(3)}}>Hard</div>
        </div>
      </div>
    </div>
  )
}


