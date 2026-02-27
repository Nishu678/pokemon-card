import axios from 'axios'

const api=axios.create({
    baseURL: "https://www.omdbapi.com/",
});

//create a get req fun
export const getMovie=()=>{
    return api.get("?i=tt3896198&apikey=1c12799f&s=titanic&page=1");
};
