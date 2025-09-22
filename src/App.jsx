// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"

import Login from "./pages/Login.jsx";
import MainPage from "./pages/Main.jsx"
import NotFoundPage from "./pages/NotFound.jsx";
import PlayerData from "./pages/PlayerData.jsx";


function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={
                    <MainPage/>
                }
                />
                <Route path="/players/login" element={
                    <Login/>
                }
                />
                <Route path="/players/:playerTag" element={
                    <PlayerData/>
                }
                />

                {/* Если не правильно введена путь страницы */}
                {/*<Route path="*" element={<Navigate to="/" replace/>}/>*/}
                <Route path="*" element={
                    <NotFoundPage />
                }/>

            </Routes>
        </Router>
    )
}

export default App
