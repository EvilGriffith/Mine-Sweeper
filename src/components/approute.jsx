import { Route, Routes } from "react-router-dom"
import Roomlist from "./roomlist"
import Room from "./room"
import Background from "./Background.jsx"


export const AppRoute = () => {
    return(
        <>
        <Background/>
        <Routes>
            <Route path="/" element={<Roomlist/>}/>
            <Route path="/room" element={<Room/>}/>
        </Routes>
        </>
    )
}