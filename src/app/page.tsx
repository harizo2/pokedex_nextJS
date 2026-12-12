"use client";

import { useState, useEffect } from "react";
import "./page.module.css";

interface PokemonItem {
  name : string;
  url : string;
}

export default function Home(){
  const url = 'https://pokeapi.co/api/v2/pokemon?limit=100';
  const[pokemons, setPokemon] = useState<PokemonItem[]>([]);

  useEffect(()=>{
    fetch(url)
      .then(res => {
        if(!res.ok){throw new Error('Erreur serveur');} 
         return res.json()})
      .then(data => setPokemon(data.results))
  }, []); 
  return(

    <div>

  {pokemons.map((pokemon) =>{
    const id = pokemon.url.split("/").filter(Boolean).pop();
    
    return(
      <div key={id}>
        <ul>
          <p>{id} {pokemon.name}</p>
        </ul>
        </div>
  );
})}
</div>
);
}