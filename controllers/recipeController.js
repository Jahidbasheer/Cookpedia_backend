const recipes = require("../models/recipeModel")

// get all recipes
exports.getAllRecipesController = async (req,res)=>{
    console.log("Inside getAllRecipesController");
    try {
        const allRecipes = await recipes.find()
        res.status(200).json(allRecipes)
    } catch (err) {
        res.status(500).json(err)
    }
    
}

// get a recipe
exports.getARecipesController = async (req,res)=>{
    console.log("Inside getARecipesController");
    const {id}=req.params
    try {
        const aRecipe = await recipes.findOne({_id:id})
        res.status(200).json(aRecipe)
    } catch (err) {
        res.status(500).json(err)
    }
    
}
// get related recipe
exports.getRelatedRecipesController = async (req,res)=>{
    console.log("Inside getRelatedRecipesController");
    const cuisine = req.query.cuisine
    try {
        const relatedRecipe = await recipes.find({cuisine})
        res.status(200).json(relatedRecipe)
    } catch (err) {
        res.status(500).json(err)
    }
    
}

// add recipe
exports.addRecipeController = async (req,res)=>{
    console.log("Inside addRecipeController");
    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body
    try {
        const existingRecipe= await recipes.findOne({name})
        if(existingRecipe){
            res.status(406).json("Recipe Already Exists...")
        }else{
            const newRecipe=new recipes({
                name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}

// edit recipe
exports.editRecipeController = async (req,res)=>{
    console.log("Inside editRecipeController");
    const {id}=req.params
    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body
    try {
       const updateRecipe=await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
       res.status(200).json(updateRecipe)
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}

// delete recipe
exports.deleteRecipeController = async (req,res)=>{
    console.log("Inside deleteRecipeController");
    const {id}=req.params
    
    try {
       const deleteRecipe=await recipes.findByIdAndDelete({_id:id})
       res.status(200).json(deleteRecipe)
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}

