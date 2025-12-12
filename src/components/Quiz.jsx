import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

const questions = [
    {
        question: "What does MERN stand for?",
        options: ["MongoDB, Express, React, Node", "MySQL, Express, React, Node", "MongoDB, Ember, React, Next", "MongoDB, Express, Redux, Node"],
        answer: "MongoDB, Express, React, Node"
    },
    {
        question: "Which of the following is a NoSQL database?",
        options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
        answer: "MongoDB"
    },
    {
        question: "Which part of MERN is used for building the frontend user interface?",
        options: ["MongoDB", "React", "Express", "Node"],
        answer: "React"
    },
    {
        question: "What is the role of Express.js in the MERN stack?",
        options: ["To handle database operations", "To manage client-side rendering", "To build the server and handle HTTP requests", "To compile JavaScript code"],
        answer: "To build the server and handle HTTP requests"
    },
    {
        question: "In React, which hook is used to perform side effects such as API calls?",
        options: ["useState()", "useMemo()", "useRef()", "useEffect()"],
        answer: "useEffect()"
    },
    {
        question: "Which command is used to create a new React app using Create React App?",
        options: ["npx create-react-app myApp", "npm start react-app", "npm install react-app", "node create react myApp"],
        answer: "npx create-react-app myApp"
    },
    {
        question: "What does res.send() do in Express.js?",
        options: ["Closes the database connection", "Renders a React component", "Sends a response body to the client", "Sends a file to the client"],
        answer: "Sends a response body to the client"
    },
    {
        question: "Which package is commonly used for routing in React applications?",
        options: ["react-navigation", "react-router-dom", "react-path", "express-router"],
        answer: "react-router-dom"
    },
    {
        question: "Which method in MongoDB is used to insert a new document?",
        options: ["addDocument()", "save()", "insertOne()", "createDoc()"],
        answer: "insertOne()"
    },
    {
        question: "What does npm start do in a Node.js project?",
        options: ["Runs the main entry file (usually index.js or server.js)", "Starts the MongoDB server", "Builds the React app", "Installs dependencies"],
        answer: "Runs the main entry file (usually index.js or server.js)"
    }
]

function Quiz({ user, setScore }) {
    const [questionIndex, setQuestionIndex] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        if(!user) {
            navigate("/")
        }
    }, [user, navigate])

    const handleSubmit = (selectedOption) => {
        const isCorrect = selectedOption === questions[questionIndex].answer

        if (isCorrect) {
            setScore(preScore => preScore + 1)
        }

        if (questionIndex < questions.length - 1) {
            setQuestionIndex(prevIndex => prevIndex + 1)
        } else {
            navigate("/result")
        }

    }

    return (<div className="w-full h-screen flex flex-col justify-center items-center">
        <h1 className="text-3xl font-black mb-3 text-white">Quiz Page.....!</h1>
        <h2 className="text-lg font-medium text-white px-5">{questionIndex + 1}. {questions[questionIndex].question}</h2>
        {questions[questionIndex].options.map((option, index) => {
            return (<button key={index} onClick={() => handleSubmit(option)} className="my-1 bg-white p-1 w-60 border border-black rounded hover:text-white hover:bg-black hover:border-white transition-all ease-in-out duration-300">{option}</button>)
        })}
    </div>)
}

export default Quiz