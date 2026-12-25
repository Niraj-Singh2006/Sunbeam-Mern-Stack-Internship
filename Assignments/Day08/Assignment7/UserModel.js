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
async function getUsersById(user_id) {
  try {
    const sql = "SELECT * FROM Users WHERE user_id = ?";
    const [rows, cols] = await db.execute(sql, [user_id]);
    console.log(rows);
  } catch (err) {
    console.log("ERROR:", err);
  }
}
async function getUsersByEmail(email) {
  try {
    const sql = "SELECT * FROM Users WHERE email = ?";
    const [rows, cols] = await db.execute(sql, [email]);
    console.log(rows);
  } catch (err) {
    console.log("ERROR:", err);
  }
}
async function createUser(
  user_id,
  name,
  email,
  password,
  phone,
  designation,
  role,
  status,
) {
  try {
    const sql =
      "INSERT INTO users (user_id,name, email, password, phone, designation, role, status) VALUES (?,?, ?, ?, ?, ?, ?, ?)";
    const [rows, cols] = await db.execute(sql, [
      user_id,
      name,
      email,
      password,
      phone,
      designation,
      role,
      status,
    ]);
    console.log("User created successfully");
  } catch (err) {
    console.error("Error creating user:", err);
  }
}
async function updateUser(user_id, name, email, phone, designation) {
  try {
    const sql = `UPDATE users SET name=?,email=?, phone =?, designation=? WHERE user_id=?`;
    const [result] = await db.execute(sql, [
      name,
      email,
      phone,
      designation,
      user_id,
    ]);
    console.log("Affected Rows:", result.affectedRows);
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function updateUserStatus(user_id, status) {
  try {
    const sql = "UPDATE Users SET status =? WHERE user_id =?";
    const [result] = await db.execute(sql, [status, user_id]);
    console.log(result.affectedRows);
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function deleteUser(user_id) {
  try {
    const sql = "DELETE FROM users WHERE user_id = ?";
    const [rows, cols] = await db.execute(sql, [user_id]);
    console.log("Affected Rows:", rows.affectedRows);
  } catch (err) {
    console.error("Error deleting user:", err);
  }
}

async function main() {
  try {
    // 1. Get all users
    const users = await getAllUsers();
    console.log("All Users:", users);

    // 2. Create a new user
    const newUserId = 11;
    const testEmail = `teststudent${Date.now()}@gmail.com`;
    await createUser(
      newUserId,
      "Test Student",
      testEmail,
      "password123",
      "9876543220",
      "Student",
      "STUDENT",
      "ACTIVE",
    );
    await getUsersById(newUserId);

    await getUsersByEmail(testEmail);

    await updateUser(
      newUserId,
      "Updated Student",
      testEmail,
      "9876543221",
      "Trainee",
    );

    await updateUserStatus(newUserId, "INACTIVE");

    await deleteUser(newUserId);
  } catch (err) {
    console.error("Main Error:", err);
  } finally {
    await db.end();
  }
}

main();
