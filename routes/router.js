const express = require("express")

const recipeController=require("../controllers/recipeController")
const testimonyController=require("../controllers/testimonyController")
const userController=require("../controllers/userController")
const downloadRecipeController=require("../controllers/downloadRecipeController")
const saveRecipeController=require("../controllers/saveRecipeController")
const jwtMiddleware = require("../middlewares/jwtMiddleware")

const router = new express.Router()

// all-recipes
router.get("/all-recipes",recipeController.getAllRecipesController)

// add-testimony
router.post("/add-testimony",testimonyController.addTestimonyController)

// register
router.post("/register",userController.addUserController)

// login
router.post("/login",userController.loginController)

// a-recipes
router.get("/recipe/:id/view",jwtMiddleware,recipeController.getARecipesController)

// related-recipes
router.get("/related-recipes",jwtMiddleware,recipeController.getRelatedRecipesController)

// download add-recipes
router.post("/recipe/:id/download",jwtMiddleware,downloadRecipeController.addToDownloadController)

// save add-recipes
router.post("/recipe/:id/save",jwtMiddleware,saveRecipeController.addToSaveRecipeController)

// get saved recipe
router.get("/get-user-recipe",jwtMiddleware,saveRecipeController.getUserSavedRecipeController)

// delete saved recipe
router.delete("/recipe/:id/remove",jwtMiddleware,saveRecipeController.deleteUserSavedRecipeController)

// downloads recipe
router.get("/user-downloads",jwtMiddleware,downloadRecipeController.getUserDownloadRecipeController)

// edit user
router.post("/user/edit",jwtMiddleware,userController.editUserController)

// get all user
router.get("/all-users",jwtMiddleware,userController.getAllUserController)

// get all downloads
router.get("/all-downloads",jwtMiddleware,downloadRecipeController.getAllDownloadRecipeController)

// get all testimonials
router.get("/all-testimonials",jwtMiddleware,testimonyController.getAllTestimonyController)

// get all approved testimonials
router.get("/approved-testimonials",testimonyController.getApprovedTestimonyController)

// update testimonials
router.get("/testimony/:id/update",jwtMiddleware,testimonyController.updateStatusTestimonyController)

// add-recipe
router.post("/add-recipe",jwtMiddleware,recipeController.addRecipeController)

// edit-recipe
router.put("/recipe/:id/edit",jwtMiddleware,recipeController.editRecipeController)

// delete-recipe
router.delete("/recipe/:id/delete",jwtMiddleware,recipeController.deleteRecipeController)





module.exports = router