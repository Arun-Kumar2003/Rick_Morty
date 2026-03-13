import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../assets/Style/Home.css'

const Home = () => {
    let navigate = useNavigate();
  return (
    <>
    <div className='home'>
      <h1>Welcome to Rick & Morty Explorer 🚀</h1>
      <p>Explore all characters from the multiverse</p>
      <button onClick={() => navigate("/characters")}>
        Explore Characters
      </button>
    </div>
    </>
  )
}

export default Home
