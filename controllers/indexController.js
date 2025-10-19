function showHomepage(req, res) {
  res.render("index", { user: res.locals.currentUser });
}

module.exports = {
  showHomepage,
};
