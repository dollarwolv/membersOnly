const { Router } = require("express");
const adminRouter = Router();
const db = require("../db/queries");

adminRouter.get("/", async (req, res) => {
  const id = res.locals.currentUser.id;
  await db.makeAdmin(id);
  res.redirect("/");
  console.log("u now a admin");
});

module.exports = adminRouter;
