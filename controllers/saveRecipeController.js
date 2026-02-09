const saveRecipes =require("../models/saveRecipeModel")

// add to saved
exports.addToSaveRecipeController = async (req,res)=>{
    console.log("Inside addToSaveRecipeController");
    const {id} = req.params
    const userId = req.userId
    const {name,image}=req.body
    console.log(id,userId,name,image);
    
    try {
        // check already in saved list
       const existingRecipe = await saveRecipes.findOne({recipeId:id,userId})
       if(existingRecipe){
        res.status(406).json("Recipe Already saved")
       }else{
        const newRecipe=new saveRecipes({
            recipeId:id,name,image,userId
        })
        await newRecipe.save()
        res.status(200).json(newRecipe)
       }
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}

// get from collection
exports.getUserSavedRecipeController = async (req,res)=>{
    console.log("Inside getUserSavedRecipeController");
    const userId = req.userId
    try {
       const userRecipes = await saveRecipes.find({userId})
        res.status(200).json(userRecipes)
       }catch (err) {
        res.status(500).json(err)
    }
    
}

// delete from collection
exports.deleteUserSavedRecipeController = async (req,res)=>{
    console.log("Inside deleteUserSavedRecipeController");
    const {id} =req.params
    try {
       const removeuserRecipes = await saveRecipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeuserRecipes)
       }catch (err) {
        res.status(500).json(err)
    }
    
}