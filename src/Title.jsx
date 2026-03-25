import pokemonLogo from "./assets/pokemon.png";

const Title = () => {
  return (
    <div className="title">
      <img src={pokemonLogo} alt="Pokemon Title" />
      <h2 className="sub-title"
          style={{
            fontStyle: "italic",
            padding: "5px"
          }}>Gotta catch 'em all!</h2>
    </div>

  )

}

export default Title;
