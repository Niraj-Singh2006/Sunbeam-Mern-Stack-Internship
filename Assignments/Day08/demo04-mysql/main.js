const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_APPDB,
  allowPublicKeyRetrieval: true,
  connectionLimit: 10,
  waitForConnections: true,
});

async function getAllUsers() {
  try {
    const [rows] = await db.execute("SELECT * FROM Users");
    return rows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}
async function getUsersByEmail() {
  try {
    const sql = "SELECT * FROM Users WHERE email = ?";
    const [rows] = await db.execute(sql, [newPasswd, userId]);
    return result.affectedRows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function updatePassword(userId, newPasswd) {
  try {
    const sql = "UPDATE users SET passwd=? WHERE id=?";
    const [result] = await db.execute(sql, [newPasswd, userId]);
    return result.affectedRows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function main() {
  try {
    const count = await updatePassword(1, "admin#123");
    console.log("Passwords changed:", count);
  } catch (err) {
    console.log("ERROR: ", err);
  } finally {
    await db.end();
  }
}

main();
