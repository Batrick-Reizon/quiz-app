import React, { useState } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Home from "./components/Home"
import Quiz from "./components/Quiz"
import Result from "./components/Result"

function App() {
    const [user, setUser] = useState("")
    const [score, setScore] = useState(0)

    return (<BrowserRouter>
        <Routes>
            <Route path="/home" element={<Home user={user} setUser={setUser}></Home>}></Route>
            <Route path="/quiz" element={<Quiz user={user} setScore={setScore}></Quiz>}></Route>
            <Route path="/result" element={<Result user={user} score={score}></Result>}></Route>
            <Route path="*" element={<Navigate to={"/home"}></Navigate>}></Route>
        </Routes>
    </BrowserRouter>)
}

export default App