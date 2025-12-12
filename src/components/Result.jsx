import React, { useEffect } from "react"
import { useNavigate } from "react-router-dom"

function Result({ user, score }) {
    const navigate = useNavigate()

    useEffect(() => {
        if(!user) {
            navigate("/")
        }
    }, [user, navigate])

    return (<div className="w-full h-screen flex flex-col justify-center items-center">
        <h1 className="text-3xl font-black mb-3 text-white">Quiz Completed.....!</h1>
        <h4 className="text-lg font-medium mb-3 text-white">Hello <span className="uppercase font-bold">{user}</span>, Your score is: {score}/10</h4>
        <a href="/"><button className="bg-white border border-black text-black px-5 py-1 rounded hover:text-white hover:bg-black transition-all ease-in-out duration-300 hover:border-white">Back to Home</button></a>
    </div>)
}

export default Result