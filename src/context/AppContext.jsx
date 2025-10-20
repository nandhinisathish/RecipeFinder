import { createContext, useContext, useState } from "react"; 

export const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {

  const [favourites, setFavourites] = useState([]); 

  const [user, setUser] = useState(null); 

  const logout = () => {setUser(null)}

  const ToggleFavouriteBtn = (recipe) => {
    setFavourites((prev) =>
      prev.includes(recipe.idMeal)
        ? prev.filter((id) => id !== recipe.idMeal)
        : [...prev, recipe]
    );
  };

  return (
    <AppContext.Provider value={{ favourites, ToggleFavouriteBtn, user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};