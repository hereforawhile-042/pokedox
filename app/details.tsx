import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView } from "react-native";


export default function Details() {

    const {name} = useLocalSearchParams();
    const [pokemon, setPokemon] = useState<any>([])

    const fetchPokemon = async()=>{
         try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
            const data = await response.json();
        } catch (error) {
            
        }
    }

    useEffect(()=>{
       
    },[])
 
  return (
    <ScrollView contentContainerStyle={{
      gap: 16,
      padding: 16,
    }}>
      
    </ScrollView>
  );
}
