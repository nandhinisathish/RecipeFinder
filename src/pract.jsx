// ✅ Imports
import React, { useState, useEffect } from "react";
import Search from "./components/Search";

// ✅ Static config
const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1/";
const API_SEARCH_URL = "search.php?s=";

const App = () => {
  // ✅ State
  const [searchTerm, setSearchTerm] = useState("");
  const [recipeList, setRecipeList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errMessage, setErrMessage] = useState("");

  // ✅ Event handler
  const handleSearch = (e) => {
    e.preventDefault();
    SearchRecipes();
  };

  // ✅ Function using state
  const SearchRecipes = async () => {
    // ...
  };

  return (
    <>
      <Search
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
      />
      {/* render recipe list */}
    </>
  );
};

// ✅ Export
export default App;
