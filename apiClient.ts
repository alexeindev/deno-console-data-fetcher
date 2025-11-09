import axios from "npm:axios";

interface Pokemon {
  id: string;
  name: string;
  base_experience: number;
  abilities: unknown[];
}

const BASE_URL = "https://pokeapi.co/api/v2";

const getPokemonByName = async (pokemonName: string) => {
  const response = await axios.get<Pokemon>(
    `${BASE_URL}/pokemon/${pokemonName}`
  );
  return response.data;
};

const pokemon = await getPokemonByName("pikachu");
console.log(pokemon.name);
