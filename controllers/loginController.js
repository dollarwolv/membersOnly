const passport = require("../config/passport");

function showForm(req, res) {
  res.render("login");
}

module.exports = {
  showForm,
};
