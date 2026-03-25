import { useState } from 'react'
import './App.css'
import { pokemons } from "./Data"
import CardGrid from "./CardGrid"
import Title from "./Title"
import Filter from "./Filter"



function App() {

  const [selectedType, setSelectedType] = useState(null);


  const filteredPokemon = selectedType ? pokemons.filter((pokemon) => pokemon.type === selectedType) : pokemons;

  return (
    <>
    <Title />
    <Filter
      selectedType={selectedType}
      setSelectedType={setSelectedType}
    />

    <CardGrid filteredPokemon={filteredPokemon}/>
    </>
  )
}

export default App
