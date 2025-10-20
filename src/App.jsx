import { AppContext, useAppContext } from "./context/AppContext";
import { useState, useEffect } from "react";
import "./App.css";
import Search from "./components/Search";
import RecipeResultsSection from "./components/RecipeResultsSection";
import RecipeModal from "./components/RecipeModal";
import FavouriteRecipes from "./components/FavouriteRecipes";
import Header from "./components/Header";

const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const API_SEARCH_URL = "/search.php?s=";
const API_RANDOM_URL = "/random.php";
const API_LOOKUP_URL = "/lookup.php?i=";

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
  },
};

const App = () => {
  
  const [searchTerm, setSearchTerm] = useState("");

  const [errMessage, setErrMessage] = useState("");

  const [recipeList, setRecipeList] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const [randomRecipe, setRandomRecipe] = useState(null);

  const handleRecipeClick = (recipe) => {
    console.log("handleRecipeClick called:", recipe.strMeal);
    setSelectedRecipe(recipe);
  };

  const CloseModal = () => {
    setSelectedRecipe(null);
  };

  const SearchRecipes = async () => {
    // Initially setting up the state for loading as true.
    setIsLoading(true);
    // Initially setting up the state for error as "", as nothing has happened.
    setErrMessage("");

    try {
      const endPoint = `${API_BASE_URL}${API_SEARCH_URL}${searchTerm}`;

      const response = await fetch(endPoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error(`Failed to fetch recipes`);
      }

      const data = await response.json();

      console.log(data);

      if (data.Response === "False") {
        setErrMessage(
          data.Error || `Failed to fetch the recipe for the ${searchTerm}`
        );

        setRecipeList([]); // In case, data takes longer time to load

        return;
      }

      setRecipeList(data.meals || []);
    } catch (error) {
      console.error(`Error fetcing recipes  - ${error.message}`);
      setErrMessage(`Error fetching recip`);
    } finally {
      // If success or failed to fetch data, we want to stop loading.
      // If success - will display the recipe list from try block or
      // Failed - will display the error message from catch block
      setIsLoading(false);
    }
  };

  const getRandomRecipe = async () => {
    // Initially setting up the state for loading as true.
    setIsLoading(true);
    // Initially setting up the state for error as "", as nothing has happened.
    setErrMessage("");
  try {
    const endpoint = `${API_BASE_URL}${API_RANDOM_URL}`;
    const response = await fetch(endpoint, API_OPTIONS);

    if (!response.ok) {
      throw new Error(`Failed to fetch random recipe`);
    }
        const data = await response.json();

          console.log(data);

  
      if (data.meals && data.meals.length > 0) {
        setSelectedRecipe(data.meals[0]); // Open the modal with random recipe
      }
    } catch (error) {
      console.error("Failed to fetch random recipe:", error.message);
    } finally {
      // If success or failed to fetch data, we want to stop loading.
      // If success - will display the recipe list from try block or
      // Failed - will display the error message from catch block
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Setting debounce logic for API call
    const timer = setTimeout(() => {
      if (searchTerm.trim()) {
        SearchRecipes();
      }
    }, 1000); // wait 1000 ms/1sec

    return () => clearTimeout(timer); // resetting timer, when user types again
  }, [searchTerm]);

  return (
    <>
      <div className="app-wrapper">
        <div className="background-image"></div>

        <Header
          onRandomRecipeClick={getRandomRecipe}
          randomRecipe={randomRecipe}
        />
        <h2 className="welcome-heading">Welcome to Recipe finder!!!</h2>

        <Search
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onRandomRecipeClick={getRandomRecipe}
        />
        <RecipeResultsSection
          dataProps={{ isLoading, errMessage, recipeList, handleRecipeClick }}
        />
        <FavouriteRecipes handleRecipeClick={handleRecipeClick} />
        {selectedRecipe && (
          <RecipeModal recipe={selectedRecipe} closeModal={CloseModal} />
        )}
      </div>
    </>
  );
};

export default App;
