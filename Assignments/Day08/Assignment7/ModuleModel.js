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

async function getAllModules() {
  try {
    const [rows] = await db.execute("SELECT * FROM modules");
    return rows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function getModuleById(module_id) {
  try {
    const sql = "SELECT * FROM modules WHERE module_id = ?";
    const [rows] = await db.execute(sql, [module_id]);

    return rows[0] || null;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function getModulesByCourse(course_id) {
  try {
    const sql = "SELECT * FROM modules WHERE course_id = ?";
    const [rows] = await db.execute(sql, [course_id]);
    return rows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function createModule(course_id, module_name, description, planned_hours) {
  try {
    const sql =
      "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)";

    const [result] = await db.execute(sql, [
      course_id,
      module_name,
      description,
      planned_hours,
    ]);

    console.log("Module created successfully");
    return result.insertId;
  } catch (err) {
    console.error("Error creating module:", err);
  }
}

async function updateModule(module_id, module_name, description, planned_hours) {
  try {
    const sql = `
      UPDATE modules
      SET module_name = ?, description = ?, planned_hours = ?
      WHERE module_id = ?
    `;

    const [result] = await db.execute(sql, [
      module_name,
      description,
      planned_hours,
      module_id,
    ]);

    console.log("Affected Rows:", result.affectedRows);
    return result.affectedRows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function updateModuleStatus(module_id, status) {
  try {
    const sql = "UPDATE modules SET status = ? WHERE module_id = ?";

    const [result] = await db.execute(sql, [status, module_id]);

    console.log("Affected Rows:", result.affectedRows);
    return result.affectedRows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function deleteModule(module_id) {
  try {
    const sql = "DELETE FROM modules WHERE module_id = ?";
    const [result] = await db.execute(sql, [module_id]);

    console.log("Affected Rows:", result.affectedRows);
    return result.affectedRows;
  } catch (err) {
    console.error("Error deleting module:", err);
  }
}

async function main() {
  try {
    // 1. Get all modules
    const modules = await getAllModules();
    console.log("All Modules:", modules);

    // 2. Create a new module
    const moduleId = await createModule(
      1,
      "Introduction to JavaScript",
      "Learn JavaScript basics and fundamentals",
      20,
    );

    console.log("New Module ID:", moduleId);

    // 3. Get module by ID
    const module = await getModuleById(moduleId);
    console.log("Module By ID:", module);

    // 4. Get modules by course ID
    const courseModules = await getModulesByCourse(1);
    console.log("Modules By Course:", courseModules);

    // 5. Update module
    await updateModule(
      moduleId,
      "Advanced JavaScript",
      "Learn advanced JavaScript concepts",
      30,
    );

    // 6. Update module status
    await updateModuleStatus(moduleId, "INACTIVE");

    // 7. Delete module
    await deleteModule(moduleId);
  } catch (err) {
    console.error("Main Error:", err);
  } finally {
    await db.end();
  }
}

main();
