const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");
const passport = require("../config/passport");

function showForm(req, res) {
  res.render("signup");
}

const validateUser = [
  body("username")
    .trim()
    .isEmail()
    .withMessage(`Email address should be an email address.`),
  body("firstname")
    .trim()
    .notEmpty()
    .withMessage("Fist name can not be empty.")
    .isAlpha()
    .withMessage("First name should only contain characters."),
  body("lastname")
    .trim()
    .notEmpty()
    .withMessage("Last name can not be empty.")
    .isAlpha()
    .withMessage("Last name should only contain characters."),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password can not be empty.")
    .isLength({ min: 8, max: 38 })
    .withMessage("Password should contain between 8 and 38 characters."),
  body("passwordConfirmation")
    .trim()
    .custom((value, { req }) => {
      return value === req.body.password;
    })
    .withMessage("Passwords don't match. Please try again."),
];

const signUp = [
  validateUser,
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("signup", { errors: errors.array() });
    }
    const { username, firstname, lastname, password } = matchedData(req);
    try {
      await db.createUser(username, firstname, lastname, password);
      passport.authenticate("local", (err, user, info) => {
        if (err) return next(err);
        if (!user) {
          return res.status(401).render("signup", {
            errors: [
              { msg: info && info.message } ||
                "Login failed. Please try again.",
            ],
          });
        }
        req.logIn(user, (err) => {
          if (err) return next(err);
          return res.redirect("/");
        });
      })(req, res, next);
    } catch (err) {
      return next(err);
    }
  },
];

module.exports = {
  showForm,
  signUp,
};
