import  PokemonCard  from "./PokemonCard"
import "./CardGrid.css"

const CardGrid = ({ filteredPokemon, favorites, toggleFavorite }) => {
  return (
    <div className = "grid">
      {filteredPokemon.map((pokemon) => (
        <PokemonCard
          key={pokemon.id}
          pokemon={pokemon}
          favorites={favorites}
          toggleFavorite={toggleFavorite} />
      ))}
    </div>
  )
};

export default CardGrid;
