
import { typeData } from "./Data"
import "./PokemonCard.css";


const PokemonCard = ({ pokemon, favorites, toggleFavorite }) => {
  const isFavorite = favorites.includes(pokemon.id);
  const color = typeData[pokemon.type.toLowerCase()].color;
  const lightColor = color + "20";
  const mediumColor = color + "40";

  return (
    <div
      className = "card"
      style = {{
        backgroundColor: lightColor,
        border: `2px solid ${color}`
    }}>
      <button
        className="favorite-btn"
        onClick={() => toggleFavorite(pokemon.id)}>
           {isFavorite ? "⭐" : "☆"}
        </button>
      <img
        src= {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
        alt={pokemon.name}
        style={{
          backgroundColor: mediumColor,
          border: mediumColor
        }}
        className = "card-image"></img>
      <div
        className = "card-header">
          <h2>{pokemon.name}</h2>
          <h3
            className = "type-badge"
            style = {{backgroundColor: color}}>{pokemon.type}</h3>
        </div>
        <div
          className = "card-stats">
            <span className="hp"
            style={{color: color}}>♥ {pokemon.hp}</span>
            <span>⚔️ {pokemon.attack}</span>
          </div>
    </div>
  )
};

export default PokemonCard;
