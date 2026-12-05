import { Link, useLocation } from "react-router-dom"
import "../css/font.css"
import "../css/room.css"
import { Board } from "../classes/Board"
import { captureOwnerStack, useEffect, useRef, useState } from "react"
import f from "../assets/flag.png"
import bombanimation from "../assets/bomb.webp"
import explor from "../assets/explore.mp3"
import winsound from "../assets/win.mp3"

export default function Room() {
    const [width,cof,customtime] = useLocation().state
    const createboarder = new Board()
    const [b, bbs,t] = createboarder.createBoard(width,cof)
    const screenwidth = window.innerWidth
    const [board,setboard] = useState(b)
    const [time,setTime] = useState(() =>{
        if(customtime){
            return customtime
        }
        else{
            return t
        }
    })
    const [minutes,setminutes] = useState(0)
    const [seconds,setseconds] = useState(0)
    const [bombs,setbombs] = useState(bbs)
    const [explore,setexplore] = useState(false)
    const [gameover,setgameover] = useState(1)
    const audioRef = useRef(null)
    const winRef = useRef(null)
    const pressTimer = useRef(null)
    const longPress = useRef(false)


    useEffect(() => {
        setminutes(Math.floor(time / 60))
        setseconds(time % 60)
    },[time])

    useEffect(() => {
    if (gameover !== 1) return;
    const timer = setInterval(() => {
        setTime(prev => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(timer);
    }, [gameover]);

    useEffect(() => {
    if (time === 0 && gameover === 1) {
        createboarder.lose(audioRef,setexplore,setgameover)
    }
}, [time, gameover]);

    const restart = () => {
        createboarder.restart(width,cof,customtime,t,setboard,setbombs,setexplore,setgameover,audioRef,setTime)
    }

    const cellCLick = (isclose,bombis,flag,index) => {
        createboarder.openCell(width,isclose,bombis,flag,index,gameover,board,setboard,audioRef,setgameover,setexplore)
    }

    const randomPhrase = (num) => {
        const randomnum = Math.floor(Math.random() * 3)
        if(num == 0){
            switch (randomnum){
                case 0:
                    return "Try again.."
                case 1:
                    return "Wait, the bomb was here?"
                case 2:
                    return "Explosion!!!"
            }
        }
        if(num == 2){
            switch(randomnum){
                case 0:
                    return "The Best"
                case 1:
                    return "The First into Demining!!!"
                case 2:
                    return "So easy?"
            }
        }
    }

    const stayflag = (i) => {
        createboarder.stayFlag(bombs,i,gameover,board,setbombs,setboard,setgameover,setexplore,audioRef,winRef)
    }

    return(
        <div className="back">
            {screenwidth > 500 ? (<div className="navbar">
                <Link to="/" className="logo">Mine Sweeper</Link>
                <div className="tag">create by <a href="https://github.com/EvilGriffith" target="_blank" rel="noopener noreferrer" className="myurl">EvilGriffth</a></div>
            </div>) : (<></>)}
            <div className="boardwin">
                <div className="board" style={{"--board-size": width}}>
                    <audio ref={audioRef} src={explor} preload="auto"/>
                    <audio ref={winRef} src={winsound} preload="auto"/>
                    {
                        board.map(({isclose,bombis,around,flag},i) => {
                            return(
                                <div className={isclose ? "closecell": "opencell"} style={{
                                    backgroundImage: `url(${explore && bombis ? `${bombanimation}?t=${Date.now()}` : flag ? f : ""})`,
                                    borderWidth: screenwidth < 500 ? 
                                   
                                    width <= 16 ? "2px" :
                                    width <= 32 ? "1px":
                                    width <= 40 ? "1px": "1px"
                                    :
                                    width <= 16 ? "4px":
                                    width <= 32 ? "2px":
                                    width <= 40 ? "1px": "1px" 
                            
                                }} 
                                    
                                    onPointerDown={(e) => {
                                        e.preventDefault()
                                        longPress.current = false
                                        pressTimer.current = setTimeout(() => {
                                            longPress.current = true
                                            stayflag(i)
                                        },300)
                                    }}

                                    onPointerUp={() => {
                                        clearTimeout(pressTimer.current)
                                    }}

                                    onPointerLeave={() => {
                                        clearTimeout(pressTimer.current)
                                    }}

                                    onPointerCancel={() => {
                                        clearTimeout(pressTimer.current)
                                    }}

                                    onContextMenu={(e) => {e.preventDefault(); stayflag(i)}}

                                    onClick={() => {
                                        if(longPress.current){
                                            longPress.current = false
                                            return
                                        }
                                        cellCLick(isclose,bombis,flag,i)
                                    }} 

                                    >{
                                    !isclose && <div style={{
                                        fontSize: 
                                        screenwidth > 500 ? 

                                        width <= 16 ? "32px":
                                        width <= 32 ? "15px":
                                        width <= 40 ? "15px" : "10px"

                                                    :

                                        width < 16 ? "30px":
                                        width == 16 ? "20px":
                                        width <= 32 ? "10px":
                                        width <= 40 ? "8px" : "8px",

                                        color: 
                                        around == 1 ? "blue":
                                        around == 2 ? "green":
                                        around == 3 ? "red":
                                        around == 4 ? "blueviolet":
                                        around == 5 ? "brown" : "brown"
                                    }}>{around}</div>
                                }</div>
                            )
                        })
                    }
                </div>
                <div className="infowin">
                    <div className="bombs">Bombs left: {bombs}</div>
                    <div className="boardwid">{width + "x " + width}</div>
                    <div className="time">Time: <div style={{
                        color: 
                        time > 10 ? "white" : "red",
                        marginLeft: '4px'
                    }}>{minutes}:{seconds < 10 ? "0" + seconds : seconds}</div></div>
                    <div className="gameover" style={{
                        color:
                        gameover == 0 ? "red":
                        gameover == 1 ? "white":
                        gameover == 2 ? "green" : "",
                        fontSize:  "20px"
                    }}>{gameover == 0 ?  randomPhrase(0) : gameover == 1 ?"Try it!" : gameover == 2 ? randomPhrase(2) : ""}</div>
                    <div className="restart" onClick={restart}>Restart</div>
                </div>
            </div>
        </div>
    )
}