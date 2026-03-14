import { useState } from "react";
import { useEffect } from "react";
const URL = "https://dummyjson.com/recipes/search?q=";
const debouceFn = (fn, delay) => {
  let timerID;
  return function (...args) {
    clearTimeout(timerID);
    timerID = setTimeout(() => {
      fn(args);
    }, delay);
  };
};
function App() {
  const [searchTxt, setsearchTxt] = useState("");
  const [recipes, setRecipes] = useState([]);
  const fetchRecipe = async (txt) => {
    const res = await fetch(URL + txt);
    const data = await res.json();
    setRecipes(data.recipes);
  };
  const deboucFetch = debouceFn(fetchRecipe, 700);
  // useEffect(() => {
  //   deboucFetch();
  // }, [searchTxt]);
  const handleChange = (e) => {
    let txt = e.target.value;
    console.log(txt);
    setsearchTxt(txt);
    // if (searchTxt.length > 0)
    deboucFetch(txt);
    // else setRecipes([]);
  };
  return (
    <>
      <h2>React Recipes Search</h2>
      <input
        placeholder="Enter Text here"
        onChange={(e) => {
          handleChange(e);
        }}
      ></input>
      <div className="recipes">
        {recipes.map((recipe) => {
          return (
            <div key={recipe.id} className="recipe">
              {recipe.name}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
