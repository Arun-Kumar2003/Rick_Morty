import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const CharacterDetails = () => {

  let { id } = useParams();

  let [character, setCharacter] = useState(null);

  let fetchCharacter = async () => {
    let response = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
    setCharacter(response.data);
  };

  useEffect(() => {
    fetchCharacter();
  }, [id]);


  if (!character) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="character-details">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>Status: {character.status}</p>
      <p>Gender: {character.gender}</p>
      <p>Origin: {character.origin.name}</p>
      <p>Location: {character.location.name}</p>
    </div>
  );
};

export default CharacterDetails;