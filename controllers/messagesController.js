const db = require("../db/queries");

async function showAllMessages(req, res) {
  const messages = await db.getAllMessages();
  const userIsMember = Boolean(res.locals.currentUser?.is_member);
  const userLoggedIn = Boolean(res.locals.currentUser);

  res.render("messages", {
    messages,
    userLoggedIn: userLoggedIn,
    userIsMember: userIsMember,
  });
}

module.exports = { showAllMessages };
