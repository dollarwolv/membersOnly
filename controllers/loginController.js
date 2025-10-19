const passport = require("../config/passport");

function showForm(req, res) {
  const messages = req.session.messages;
  req.session.messages = [];
  res.render("login", { messages });
}

module.exports = {
  showForm,
};
