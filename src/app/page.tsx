"use client";

import { useState, useEffect } from "react";
import PokemonCard from "./component/pokemonCard";
import styles from "./page.module.css";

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
<div className={styles.list}>
  {pokemons.map((pokemon) =>{
    return(
     <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url}/>
  );
})}
  </div>
);
}