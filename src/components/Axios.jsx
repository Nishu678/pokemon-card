import { useState, useEffect } from "react";
import { getMovie } from "../service/Getapi";

const FetchApi = () => {
  const [apiData, setApiData] = useState(null);
 

  const API = "https://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=1";

  const fetchPokemon = async () => {
    
    try {
    //   const res = await axios.get(API);
      const res = await getMovie();
      setApiData(res);
  
    } catch (error) {
      console.log("Error message:", error.message );
      console.log("Error status:", error.response.status );
      console.log("Error data:", error.response.data );
      
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  console.log(apiData);


  if (apiData) {
    return (
      <section className="container">
        <header>
          <h1>Lets Catch Pokemon</h1>
        </header>
        <ul className="card-demo">
          <li className="pokemon-card">
            <figure>
              <img
                src={apiData.sprites.other.dream_world.front_default}
                alt={apiData.name}
                className="pokemon-image"
              />
            </figure>
            <h1>{apiData.name}</h1>
            <div className="grid-three-cols">
              <p className="pokemon-info">
                Height: <span>{apiData.height}</span>
              </p>
              <p className="pokemon-info">
                Weight: <span>{apiData.weight}</span>
              </p>
              <p className="pokemon-info">
                speed: <span>{apiData.stats[5].base_stat}</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
    );
  }
};

export default FetchApi;
