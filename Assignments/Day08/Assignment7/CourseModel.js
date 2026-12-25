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

async function getAllCourses() {
  try {
    const [rows] = await db.execute("SELECT * FROM courses");
    return rows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function getCourseById(course_id) {
  try {
    const sql = "SELECT * FROM courses WHERE course_id = ?";
    const [rows] = await db.execute(sql, [course_id]);
    return rows[0] || null;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function createCourse(
  course_name,
  description,
  startDate,
  endDate,
  totalPlannedHours,
) {
  try {
    const sql =
      "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)";

    const [result] = await db.execute(sql, [
      course_name,
      description,
      startDate,
      endDate,
      totalPlannedHours,
    ]);

    console.log("Course created successfully");
    return result.insertId;
  } catch (err) {
    console.error("Error creating course:", err);
  }
}

async function updateCourse(
  courseId,
  course_name,
  description,
  startDate,
  endDate,
  totalPlannedHours,
) {
  try {
    const sql = `
      UPDATE courses
      SET course_name = ?, description = ?, start_date = ?,
          end_date = ?, total_planned_hours = ?
      WHERE course_id = ?
    `;

    const [result] = await db.execute(sql, [
      course_name,
      description,
      startDate,
      endDate,
      totalPlannedHours,
      courseId,
    ]);

    console.log("Affected Rows:", result.affectedRows);
    return result.affectedRows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function updateCourseStatus(course_id, status) {
  try {
    const sql = "UPDATE courses SET status = ? WHERE course_id = ?";

    const [result] = await db.execute(sql, [status, course_id]);

    console.log("Affected Rows:", result.affectedRows);
    return result.affectedRows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function deleteCourse(course_id) {
  try {
    const sql = "DELETE FROM courses WHERE course_id = ?";
    const [result] = await db.execute(sql, [course_id]);

    console.log("Affected Rows:", result.affectedRows);
    return result.affectedRows;
  } catch (err) {
    console.error("Error deleting course:", err);
  }
}

async function getCoursesByStatus(status) {
  try {
    const sql = "SELECT * FROM courses WHERE status = ?";
    const [rows] = await db.execute(sql, [status]);

    return rows;
  } catch (err) {
    console.log("ERROR:", err);
  }
}

async function main() {
  try {
    // 1. Get all courses
    const courses = await getAllCourses();
    console.log("All Courses:", courses);

    // 2. Create a new course
    const courseId = await createCourse(
      "Full Stack Development",
      "Learn frontend and backend development",
      "2026-01-01",
      "2026-06-30",
      120,
    );

    console.log("New Course ID:", courseId);

    // 3. Get course by ID
    const course = await getCourseById(courseId);
    console.log("Course By ID:", course);

    // 4. Update course
    await updateCourse(
      courseId,
      "Advanced Full Stack Development",
      "Updated course description",
      "2026-01-01",
      "2026-07-30",
      150,
    );

    // 5. Update course status
    await updateCourseStatus(courseId, "INACTIVE");

    // 6. Get courses by status
    const inactiveCourses = await getCoursesByStatus("INACTIVE");
    console.log("Inactive Courses:", inactiveCourses);

    // 7. Delete course
    await deleteCourse(courseId);
  } catch (err) {
    console.error("Main Error:", err);
  } finally {
    await db.end();
  }
}

main();
