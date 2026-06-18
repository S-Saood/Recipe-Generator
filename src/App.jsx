import React, {useState}from 'react'
import ReactMarkdown from "react-markdown";
import OutdoorGrillOutlinedIcon from "@mui/icons-material/OutdoorGrillOutlined";



const API_KEY =import.meta.env.VITE_GEMINI_API_KEY;

function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  // Update ingredients state
  function handleChange(event) {
    setIngredients(event.target.value);
  }

  // Generate recipe using Gemini API
  async function handleClick() {
    // Prevent empty input
    if (!ingredients.trim()) {
      alert("Please enter some ingredients");
      return;
    }

    setLoading(true);
    setRecipe("");

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `
Create a recipe using these ingredients: ${ingredients}

Return the recipe in markdown format:

# Recipe Name

## Ingredients
- Ingredient 1
- Ingredient 2

## Steps
1. Step One
2. Step Two

## Tips
- Tip 1
- Tip 2
                    `,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();

      const generatedRecipe =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No recipe generated.";

      setRecipe(generatedRecipe);
      setIngredients("");
    } catch (error) {
      console.error("Error:", error);
      setRecipe("Failed to generate recipe.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">

      <header>
        <nav>
          <p className="icon">
            <OutdoorGrillOutlinedIcon />
            Recipe Generator
          </p>
        </nav>
      </header>

      <div className="header">
        <h1>Let's create a delicious recipe for you</h1>
        <p>
          Enter the ingredients you have, and we'll generate a delicious recipe
          for you.
        </p>
      </div>

      <div className="main-layout">

        {/* Left Side Form */}
        <div className="form-box">
          <h3>Your Ingredients</h3>

          <textarea
            value={ingredients}
            onChange={handleChange}
            placeholder="Enter ingredients like rice, onion, tomato, chicken..."
          />

          <p>Enter ingredients separated by commas</p>

          <button onClick={handleClick} disabled={loading}>
            {loading ? "Generating..." : "Generate Recipe"}
          </button>
        </div>

        {/* Right Side Output */}
        <div className="output-screen">

          {loading && (
            <div className="recipe-box">
              <p>Generating your recipe...</p>
            </div>
          )}

          {!loading && recipe && (
            <div className="recipe-box">
              <ReactMarkdown>{recipe}</ReactMarkdown>
            </div>
          )}

          {!loading && !recipe && (
            <div className="recipe-box">
              <h3>Recipe Output</h3>
              <p>Your generated recipe will appear here.</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default App;