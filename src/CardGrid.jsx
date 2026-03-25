import  PokemonCard  from "./PokemonCard"
import "./CardGrid.css"

const CardGrid = ({ filteredPokemon }) => {
  return (
    <div className = "grid">
      {filteredPokemon.map((pokemon) => (
        <PokemonCard pokemon={pokemon} />
      ))}
    </div>
  )
};

export default CardGrid;
