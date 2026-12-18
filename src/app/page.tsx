"use client";

import { useState, useEffect } from "react";
import PokemonCard from "./component/pokemonCard";
import SearchBar from "./component/searchBar";
import styles from "./page.module.css";

interface PokemonItem {
  name : string;
  url : string;
}
interface searchBarProps{
  search: string,
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

export default function Home(){
  const url = 'https://pokeapi.co/api/v2/pokemon?limit=100';
  const[pokemons, setPokemon] = useState<PokemonItem[]>([]);
  const[search, setSearch] = useState("");
  const[query, setQuery] = useState("");

  useEffect(()=>{
    fetch(url)
      .then(res => {
        if(!res.ok){throw new Error('Erreur serveur');} 
         return res.json()})
      .then(data => setPokemon(data.results))
  }, []); 

  const searchButton = () =>{setQuery(search)}
  const filterPokemon = pokemons.filter(pokemon => {return pokemon.name.toLowerCase().includes(query.toLowerCase())})
  return(
    <>
    <div className="barSearch">
      <SearchBar search= {search} setSearch= {setSearch}/>
      <button type="submit" onClick={searchButton}>🔍</button>
    </div>
<div className={styles.list}>
  {pokemons.map((pokemon) =>{
    return(
      <div className={styles.list}>
        {filterPokemon.map((pokemon) => (
          <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url} />
        ))}
      </div>
    );
  })}
  </div>
  </>
);
}