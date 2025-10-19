const db = require("../db/queries");

async function showAllMessages(req, res) {
  const messages = await db.getAllMessages();
  console.log(messages);
  res.render("messages", { messages });
}

module.exports = { showAllMessages };
