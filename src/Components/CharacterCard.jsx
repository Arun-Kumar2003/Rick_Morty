import React from 'react'
import { useNavigate } from "react-router-dom";
import '../assets/Style/CharacterCard.css'


const CharacterCard = ({ character }) => {

    const navigate = useNavigate();
  return (
    <>
    <div className='card' onClick={() => navigate(`/character/${character.id}`)}>
      <img src={character.image} alt={character.name} width="100%" />
      <h3>{character.name}</h3>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
    </div>
    </>
  )
}

export default CharacterCard
