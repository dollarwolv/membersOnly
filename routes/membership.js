const { Router } = require("express");
const membershipController = require("../controllers/membershipController");
const membershipRouter = Router();

membershipRouter.get("/", membershipController.showForm);
membershipRouter.post("/", membershipController.makeMember);

module.exports = membershipRouter;
