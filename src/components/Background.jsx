import "../css/main.css"
import video from "../assets/background.mp4"

export default function Background(){


    return(
        <div className="back">
            <video autoPlay muted loop playsInline>
                <source src={video} type='video/mp4'/>
            </video>
        </div>
    )
}