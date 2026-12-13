import { createContext, useEffect, useContext, useState } from "react";

const FavoriteContext = createContext();

export default function FavoriteProvider({children}){
    const [favorite, setFavorite] = useState(() => {
        const favorites = localStorage.getItem("Favorites")
        return favorites ? JSON.parse(favorites) : [];
    });

    useEffect(() => {
        localStorage.setItem("Favorites", JSON.stringify(favorite))
    },[favorite])

    function toggleFavorite(id){
      if(favorite.includes(id)){
        setFavorite(favorite.filter((favId) => favId !== id)); // Remove
      }
      else {
        setFavorite([...favorite, id]); // Add
      }
    }


    return(
        <FavoriteContext.Provider value={{favorite, toggleFavorite}}>
            {children}
        </FavoriteContext.Provider>
    )
}

export function useFavorite(){
    return useContext(FavoriteContext);
}