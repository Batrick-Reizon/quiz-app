import React from "react"
import { useNavigate } from "react-router-dom"

function Home({ user, setUser }) {
    const navigate = useNavigate()

    const handleChange = (event) => {
        setUser(event.target.value)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        navigate("/quiz")
    }

    return (<div className="w-full h-screen flex flex-col justify-center items-center">
        <h1 className="font-black text-2xl sm:text-3xl text-white">Welcome to Quiz App.....!</h1>
        <form className="text-center" onSubmit={handleSubmit}>
            <section className="my-5">
                <label htmlFor="name" className="text-lg font-medium text-white">Name: </label>
                <input type="text" name="name" id="name" onChange={handleChange} value={user} className="p-1 outline-none border border-white bg-white " required />
            </section>
            <button type="submit" disabled={user.length === 0} className="bg-blue-400 text-black py-1 px-5 cursor-pointer rounded border border-black font-medium disabled:opacity-50 hover:text-white hover:bg-blue-600 transition-all ease-in-out duration-300 hover:border-white">Submit</button>
        </form>
    </div>)
}

export default Home