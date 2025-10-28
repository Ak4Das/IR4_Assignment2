/* Connect with DB */
const connectWithDB = require("./db/db.connect")
connectWithDB()

/* server setup */
require("dotenv").config()
const PORT = process.env.PORT
const express = require("express")
const app = express()
app.listen(PORT, () => {
  console.log("Server started at port: ", PORT)
})

/* recipe model */
const recipeData = require("./model/recipe.model")

/* QUESTION - 12 */
async function deleteRecipeById(recipeId) {
  try {
    const deletedRecipe = await recipeData.findByIdAndDelete(recipeId)
    return deletedRecipe
  } catch (error) {
    console.log("Recipe not found.", error)
  }
}

app.delete("/recipe/delete/:recipeId", async (req, res) => {
  try {
    const deletedRecipe = await deleteRecipeById(req.params.recipeId)
    res
      .status(200)
      .json({
        message: "Recipe deleted successfully.",
        deletedRecipe: deletedRecipe,
      })
  } catch (error) {
    res.status(500).json({ error: "Failed to delete Recipe. " })
  }
})

/* QUESTION - 11 */
async function updateRecipeByTitle(title, dataToUpdate) {
  try {
    const updatedRecipe = await recipeData.findOneAndUpdate(
      { title: title },
      dataToUpdate,
      {
        new: true,
      }
    )
    return updatedRecipe
  } catch (error) {
    throw error
  }
}

app.use(express.json())
app.post("/recipe/update/:title", async (req, res) => {
  try {
    const updatedRecipe = await updateRecipeByTitle(req.params.title, req.body)
    console.log(updatedRecipe)
    if (updatedRecipe) {
      res.status(200).json({ message: "Recipe updated Successfully" })
    } else {
      res.status(404).json({ error: "Recipe not found" })
    }
  } catch (error) {
    res.status(500).json({ error: "failed to update Recipe.", error })
  }
})

/* QUESTION - 10 */
async function updateRecipe(recipeId, dataToUpdate) {
  try {
    const updatedRecipe = await recipeData.findByIdAndUpdate(
      recipeId,
      dataToUpdate,
      {
        new: true,
      }
    )
    return updatedRecipe
  } catch (error) {
    throw error
  }
}

app.use(express.json())
app.post("/recipe/id/:recipeId", async (req, res) => {
  try {
    const updatedRecipe = await updateRecipe(req.params.recipeId, req.body)
    if (updatedRecipe) {
      res.status(200).json({ message: "Recipe updated Successfully" })
    } else {
      res.status(404).json({ error: "Recipe not found" })
    }
  } catch (error) {
    res.status(500).json({ error: "failed to update Recipe." })
  }
})

/* QUESTION - 9 */
async function readRecipeByDifficultyLevel(difficulty) {
  try {
    const recipe = await recipeData.find({ difficulty: difficulty })
    return recipe
  } catch (error) {
    throw error
  }
}

app.get("/recipe/difficulty/:difficulty", async (req, res) => {
  try {
    const recipe = await readRecipeByDifficultyLevel(req.params.difficulty)
    if (recipe.length !== 0) {
      res.status(200).json({ recipe: recipe })
    } else {
      res.status(404).json({ error: "no recipe found." })
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch recipe." })
  }
})

/* QUESTION - 8 */
async function readRecipeByAuthor(author) {
  try {
    const recipe = await recipeData.find({ author: author })
    return recipe
  } catch (error) {
    throw error
  }
}

app.get("/recipe/author/:author", async (req, res) => {
  try {
    const recipe = await readRecipeByAuthor(req.params.author)
    if (recipe.length !== 0) {
      res.status(200).json({ recipe: recipe })
    } else {
      res.status(404).json({ error: "no recipe found." })
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch recipe." })
  }
})

/* QUESTION - 7 */
async function readRecipeByTitle(title) {
  try {
    const recipe = await recipeData.find({ title: title })
    return recipe
  } catch (error) {
    throw error
  }
}

app.get("/recipe/:title", async (req, res) => {
  try {
    const recipe = await readRecipeByTitle(req.params.title)
    if (recipe.length !== 0) {
      res.status(200).json({ recipe: recipe })
    } else {
      res.status(404).json({ error: "no recipe found." })
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch recipe." })
  }
})

/* QUESTION - 6 */
async function getAllRecipes() {
  try {
    const recipes = await recipeData.find()
    return recipes
  } catch (error) {
    throw error
  }
}

app.get("/allRecipes", async (req, res) => {
  try {
    const recipes = await getAllRecipes()
    if (recipes.length !== 0) {
      res.status(200).json({ recipes: recipes })
    } else {
      res.status(404).json({ error: "no recipe found." })
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch recipes." })
  }
})

/* QUESTION - 3,4,5 */
app.use(express.json())
async function addRecipe(recipe) {
  try {
    const Recipe = new recipeData(recipe)
    await Recipe.save()
    return Recipe
  } catch (error) {
    throw error
  }
}
app.post("/recipes", async (req, res) => {
  try {
    const savedRecipe = await addRecipe(req.body)
    res
      .status(200)
      .json({ message: "Recipe added successfully", Recipe: savedRecipe })
  } catch (error) {
    res.status(404).json("Failed to add Recipe")
  }
})
