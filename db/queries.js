const bcrypt = require("bcryptjs");
const pool = require("./pool");

async function createUser(username, firstname, lastname, password) {
  const hashedPassword = await bcrypt.hash(password, 10);
  pool.query(
    `INSERT INTO users
    (firstname, lastname, username, password)
    VALUES ($1, $2, $3, $4)`,
    [firstname, lastname, username, hashedPassword]
  );
}

module.exports = {
  createUser,
};
