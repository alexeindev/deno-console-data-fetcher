import axios from "npm:axios";
import { Pokemon, PokemonsList } from "./pokemon.types.ts";

const BASE_URL = "https://pokeapi.co/api/v2";

export const getPokemonByName = async (
  pokemonName: string
): Promise<Pokemon> => {
  const response = await axios.get<Pokemon>(
    `${BASE_URL}/pokemon/${pokemonName}`
  );
  console.log(response.data);
  return response.data;
};

export const getPokemonByID = async (id: number): Promise<Pokemon> => {
  const response = await axios.get<Pokemon>(`${BASE_URL}/pokemon/${id}`);
  return response.data;
};

export const getCurrentPokemonsNumber = async (): Promise<PokemonsList> => {
  const response = await axios.get<PokemonsList>(`${BASE_URL}/pokemon`);
  return response.data;
};
