const bcrypt = require("bcryptjs");
const pool = require("./pool");

async function createUser(username, firstname, lastname, password) {
  const hashedPassword = await bcrypt.hash(password, 10);
  await pool.query(
    `INSERT INTO users
    (firstname, lastname, username, password)
    VALUES ($1, $2, $3, $4)`,
    [firstname, lastname, username, hashedPassword]
  );
}

async function getAllMessages() {
  const { rows } = await pool.query(
    `SELECT messages.id, title, message, created_at, firstname, lastname
     FROM messages 
     JOIN users ON users.id = messages.user_id 
     ORDER BY created_at DESC`
  );
  return rows;
}

async function userCorrect(id) {
  await pool.query("UPDATE users SET is_member = true WHERE id = $1", [id]);
}

async function addMessage(messageTitle, messageBody, userId) {
  await pool.query(
    `INSERT INTO messages
     (title, message, user_id)
     VALUES ($1, $2, $3)`,
    [messageTitle, messageBody, userId]
  );
}

async function makeAdmin(id) {
  await pool.query(`UPDATE users SET is_admin = true WHERE id = $1`, [id]);
}

async function deleteMessage(id) {
  await pool.query("DELETE FROM messages WHERE id = $1", [id]);
}

module.exports = {
  createUser,
  getAllMessages,
  userCorrect,
  addMessage,
  makeAdmin,
  deleteMessage,
};
