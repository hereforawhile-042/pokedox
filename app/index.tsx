import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

const colorsByType = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#130623ff",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};


export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  const fetchPokemon = async () => {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=20");
      const data = await response.json();

      const detailedPokemon = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        })
      );

      setPokemons(detailedPokemon);
    } catch (err) {
      console.error("Error fetching Pokémon:", err);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  return (
    <ScrollView contentContainerStyle={{
      gap: 16,
      padding: 16,
    }}>
      {pokemons.map((pokemon) => (
        <Link key={pokemon.name} href={{pathname: "/details", params: {name: pokemon.name}}}
        style={{
          alignItems: "center",
          // @ts-ignore
          backgroundColor: colorsByType[pokemon.types?.[0]?.type?.name] + 50,
          padding: 20,
          borderRadius: 20,
        }}>
          <View>
            <Text style={{ fontSize: 20, fontWeight: "bold" }}>{pokemon.name}</Text>
            <Text>{pokemon.types?.[0]?.type?.name}</Text>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <Image source={{ uri: pokemon.image }} style={{ width: 150, height: 150 }} />
              <Image source={{ uri: pokemon.imageBack }} style={{ width: 150, height: 150 }} />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}
