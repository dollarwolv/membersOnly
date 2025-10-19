const { Router } = require("express");
const loginController = require("../controllers/loginController");
const loginRouter = Router();
const passport = require("../config/passport");
const { body, validationResult } = require("express-validator");

const validateLogin = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Please enter a valid email."),
  body("password").trim().notEmpty().withMessage("Password is required."),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const messages = errors.array().map((err) => err.msg);
      return res.status(400).render("login", { messages });
    }
    next();
  },
];

loginRouter.get("/", loginController.showForm);
loginRouter.post(
  "/",
  validateLogin,
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
    failureMessage: true,
  })
);

module.exports = loginRouter;
