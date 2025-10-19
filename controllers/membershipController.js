const db = require("../db/queries");

function showForm(req, res) {
  //   console.log(res.locals.currentUser);
  res.render("membership", {
    user: res.locals.currentUser,
    wrongPassword: false,
  });
}

async function makeMember(req, res) {
  const { secret } = req.body;
  const secretCorrect = secret === "cheese pizza";
  if (secretCorrect) {
    await db.userCorrect(res.locals.currentUser.id);
    res.locals.currentUser.is_member = true;
    res.redirect("/");
  } else {
    res.render("membership", {
      user: res.locals.currentUser,
      wrongPassword: true,
    });
  }
}

module.exports = { showForm, makeMember };
