const { Router } = require("express");
const messagesController = require("../controllers/messagesController");
const messagesRouter = Router();

messagesRouter.get("/", messagesController.showAllMessages);
messagesRouter.get("/add-message", messagesController.showAddMessage);
messagesRouter.post("/add-message", messagesController.addMessage);

module.exports = messagesRouter;
