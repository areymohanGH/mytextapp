
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [message, setMessage] = useState("Loading...")

  useEffect(() => {
    fetch("http://localhost:8080/api/message")
      .then(response => response.text())
      .then(data => setMessage(data))
      .catch(() => setMessage("Could not connect to backend"))
  }, [])

  return (
    <div className="container">

      <nav className="navbar">
        <h2>MyTextApp</h2>
        <span>My First Full Stack Project</span>
      </nav>

      <main className="content">
        <h1>Welcome to My Website</h1>

        <p className="subtitle">
          A simple application built with React and Spring Boot.
        </p>

        <div className="message-card">
          <span className="tag">MESSAGE FROM BACKEND</span>
          <h2>{message}</h2>
        </div>

        <p className="footer">
          Built with Java, Spring Boot & React
        </p>
      </main>

    </div>
  )
}

export default App
