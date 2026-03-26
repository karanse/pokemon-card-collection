import { useState } from 'react'
import './App.css'
import { pokemons } from "./Data"
import CardGrid from "./CardGrid"
import Title from "./Title"
import Filter from "./Filter"
import SearchBar from './SearchBar'



function App() {

  const [selectedType, setSelectedType] = useState(null);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]);
  };

  const filteredPokemon = pokemons
    .filter((pokemon) => selectedType ? pokemon.type === selectedType:   pokemons)
    .filter((pokemon) => pokemon.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
    .filter((pokemon) => showFavorites ? favorites.includes(Number(pokemon.id)) : true
  );


  return (
    <>
    <Title />
    <Filter
      selectedType={selectedType}
      setSelectedType={setSelectedType}
    />
    <SearchBar
      search={search}
      setSearch={setSearch}
      showFavorites={showFavorites}
      setShowFavorites={setShowFavorites}
      />

    <CardGrid
      filteredPokemon={filteredPokemon}
      favorites={favorites}
      toggleFavorite={toggleFavorite}
    />
    </>
  )
}

export default App
