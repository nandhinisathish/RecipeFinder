import "../css/RecipeCard.css";
import FavouriteButton from "./FavouriteButton";
//import { AppContext, useAppContext } from "../context/AppContext";

const RecipeCard = ({ recipe, handleRecipeClick}) => {
  
    const { strMeal, idMeal, strMealThumb } = recipe;
    return (
  
      <li className="recipe-card" onClick={() => {handleRecipeClick(recipe)}}>
        <img src={strMealThumb} alt={strMeal} />
        <p>{strMeal}</p>
        <FavouriteButton recipe={recipe} />

      </li>
   
  );
};

export default RecipeCard;
