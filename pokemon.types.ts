export interface PokemonsList {
  count: number;
}

export interface Pokemon {
  id: string;
  name: string;
  weight: number;
  height: number;
  types: PokemonTypes[];
  abilities: PokemonAbility[];
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
}

export interface PokemonTypes {
  type: {
    name: string;
    url: string;
  };
}

export const printAbilities = (abilities: PokemonAbility[]) => {
  abilities.forEach((ability) => {
    console.log(`- ${ability.ability.name}`);
  });
};

export const printTypes = (abilities: PokemonTypes[]) => {
  abilities.forEach((type) => {
    console.log(`- ${type.type.name}`);
  });
};
