import react from "react";

const FetchApi = () => {
  
  // this code will be rerendered again and again
    fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((error) => console.log(error));

  
    return (
      <div className="container effect-contaier">
        <ul>
          Data:
        </ul>
      </div>

    );
  }


export default FetchApi;
