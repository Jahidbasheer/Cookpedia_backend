const downloadRecipes =require("../models/downloadModel")

// add to downloads
exports.addToDownloadController = async (req,res)=>{
    console.log("Inside addToDownloadController");
    const {id} = req.params
    const userId = req.userId
    const {name,image,cuisine}=req.body
    console.log(id,userId,name,image,cuisine);
    
    try {
       const existingRecipe = await downloadRecipes.findOne({recipeId:id})
       if(existingRecipe){
        existingRecipe.count+=1
        await existingRecipe.save()
        res.status(200).json(existingRecipe)
       }else{
        const newRecipe=new downloadRecipes({
            recipeId:id,recipeName:name,recipeCuisine:cuisine,count:1,userId,recipeImage:image
        })
        await newRecipe.save()
        res.status(200).json(newRecipe)
       }
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}

// get from downloads
exports.getUserDownloadRecipeController = async (req,res)=>{
    console.log("Inside getUserDownloadRecipeController");
    const userId = req.userId
    
    try {
       const allUserDownloads = await downloadRecipes.find({userId})   
        res.status(200).json(allUserDownloads)
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}

// get all downloads
exports.getAllDownloadRecipeController = async (req,res)=>{
    console.log("Inside getAllDownloadRecipeController");
    try {
       const allDownloads = await downloadRecipes.find()   
        res.status(200).json(allDownloads)
        
    } catch (err) {
        res.status(500).json(err)
    }
    
}