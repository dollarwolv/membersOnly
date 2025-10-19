const { Router } = require("express");
const signupController = require("../controllers/signupController");
const signupRouter = Router();

signupRouter.get("/", signupController.showForm);
signupRouter.post("/", signupController.signUp);

module.exports = signupRouter;
