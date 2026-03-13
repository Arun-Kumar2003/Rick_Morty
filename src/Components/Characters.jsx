import axios from 'axios';
import React, { useEffect, useState } from 'react'
import CharacterCard from './CharacterCard';
import '../assets/Style/Characters.css'

const Characters = () => {

    let [characters, setCharacters] = useState([]);
    let [page, setPage] = useState(1);


    let fetchCharacters = async () => {
    let response = await axios.get(`https://rickandmortyapi.com/api/character?page=${page}`);
    setCharacters(response.data.results);
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  return (
    <>

    <div className='Characters'>
      {characters.map((char) => (
        <CharacterCard key={char.id} character={char} />
      ))}

      <div style={{ width: "100%", textAlign: "center", marginTop: "20px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>
        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
    </>
  )
}

export default Characters
