"use client";
import { useEffect, useState } from "react";
import './PokemonCard.css'

interface PokemonItem{
    name : string,
    url : string;
}

interface pokemonData{
    id: number,
    sprites: {
        front_default: string | null;
    }
}

export default function PokemonCard({name , url}: PokemonItem) {
  const[details, setDetails] = useState<pokemonData | null>(null);

  useEffect(()=>{
    fetch (url)
    .then(res => res.json())
    .then(data => setDetails(data));
  }, [])

if (!details) return <p>Chargement...</p>; 

    return(
    <div className="card" key={details.id}>
      <p>Id : {details.id}</p>
      {details.sprites.front_default &&(<img src={details.sprites.front_default} alt={name} />)}
      
      <p>name: {name}</p>
    </div>
    )
}
