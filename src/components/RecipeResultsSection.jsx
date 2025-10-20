import Spinner from "./Spinner";
import '../css/RecipeResultsSection.css';
import RecipeCard from "./RecipeCard";
import { useContext } from "react";

const RecipeResultsSection = ({dataProps}) => {

  const {isLoading, errMessage, recipeList, handleRecipeClick} = dataProps;

  return (<section className="all-recipes">
    
    <h2 className="all-recipes-title">All Recipes</h2>

    {isLoading ? (
    <Spinner/>
    ) : errMessage ? (
      <p>{errMessage}</p>
    ) : (
      <ul className="all-recipes-list">
        {recipeList.map((recipe) => (
          <RecipeCard  key={recipe.idMeal} recipe={recipe} handleRecipeClick={handleRecipeClick} />
      
        ))}
      </ul>
    )}

    {errMessage && <p className="text-red-500">{errMessage}</p>}
 
  </section>);

};

export default RecipeResultsSection;
