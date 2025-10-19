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
    `SELECT title, message, created_at, firstname, lastname 
     FROM messages 
     JOIN users ON users.id = messages.user_id 
     ORDER BY created_at DESC`
  );
  return rows;
}

async function userCorrect(id) {
  await pool.query("UPDATE users SET is_member = true WHERE id = $1", [id]);
}

module.exports = {
  createUser,
  getAllMessages,
  userCorrect,
};
