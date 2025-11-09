import {
  getPokemonByName,
  getPokemonByID,
  getCurrentPokemonsNumber,
} from "./apiClient.ts";
import { Pokemon, printAbilities, printTypes } from "./pokemon.types.ts";

const main = async (): Promise<void> => {
  let running = true;

  while (running) {
    displayMenu();

    const option = prompt("Opción:") || "";

    switch (option) {
      case "1":
        await searchByName();
        break;

      case "2":
        await searchByID();
        break;

      case "3":
        await getCurrentPokemonNumber();
        break;

      case "0":
        running = false;
        break;

      default:
        console.log(
          "Opción inválida. Por favor selecciona una opción del menú."
        );
    }

    if (running && option !== "0") {
      prompt("\nPresiona Enter para continuar...");
    }
  }
};

const displayMenu = (): void => {
  console.log("\n===========================================");
  console.log("    POKEMON API USAGE ");
  console.log("===========================================\n");

  console.log("Selecciona una opción:");
  console.log("  1. Buscar Pokemon por nombre");
  console.log("  2. Buscar Pokemon por ID");
  console.log("  3. Obtener la cantidad de pokemons actuales");
  console.log("  4. Listar tipos de un Pokemon");
  console.log("  0. Salir");
  console.log("\n-------------------------------------------");
};

const displayPokemonInfo = (pokemon: Pokemon): void => {
  console.log("\n=== Información del Pokemon ===");
  console.log(`Nombre: ${pokemon.name.toUpperCase()}`);
  console.log(`ID: #${pokemon.id}`);
  console.log(`Altura: ${pokemon.height / 10} m`);
  console.log(`Peso: ${pokemon.weight / 10} kg`);
  console.log(`Habilidades: `);
  printAbilities(pokemon.abilities);
  console.log(`Tipos: `);
  printTypes(pokemon.types);
  console.log("===============================\n");
};

const searchByName = async (): Promise<void> => {
  const pokemonName = prompt("Ingresa el nombre del Pokemon:") || "";
  const pokemon = await getPokemonByName(pokemonName);
  displayPokemonInfo(pokemon);
};

const searchByID = async (): Promise<void> => {
  const idInput = prompt("Ingresa el ID del Pokemon:") || "";
  const id = parseInt(idInput, 10);
  const pokemon = await getPokemonByID(id);
  displayPokemonInfo(pokemon);
};

const getCurrentPokemonNumber = async (): Promise<void> => {
  const pokemonNumber = await getCurrentPokemonsNumber();
  console.log(`Cantidad de Pokemon actuales: ${pokemonNumber.count}`);
};

if (import.meta.main) {
  try {
    await main();
  } catch (error) {
    console.error("Error");
    console.error(error);
    Deno.exit(1);
  }
}
