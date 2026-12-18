import PokemonCard from "@/app/component/pokemonCard";
import Link from "next/link";

interface PokemonDetail{
    name: string,
    url: string,
    sprites: { front_default: string | null };
}

export default async function Home(props: {
    params: Promise<{PokemonId : string;}>
}){
    const { PokemonId } = await props.params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${PokemonId}`)
    if(!res.ok){
        return <div>Pokemon introuvable!</div>
    }
    const pokemon: PokemonDetail = await res.json();
    return(
        <>
        <Link href="/"> Retour </Link>
        <div>
            <PokemonCard name={pokemon.name} url={`https://pokeapi.co/api/v2/pokemon/${PokemonId}`}></PokemonCard>
        </div>
        </>
    )
}