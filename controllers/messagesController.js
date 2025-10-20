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

function showAddMessage(req, res) {
  res.render("addMessage");
}

async function addMessage(req, res) {
  const userLoggedIn = Boolean(res.locals.currentUser);
  if (userLoggedIn) {
    const { title, message } = req.body;
    const userId = res.locals.currentUser.id;
    await db.addMessage(title, message, userId);
    res.redirect("/messages");
  } else {
    res.redirect("/messages/add-message");
  }
}

module.exports = { showAllMessages, showAddMessage, addMessage };
