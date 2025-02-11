const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",  // Change if your MySQL username is different
  password: "password",  // Add your MySQL password if set
  database: "dokan",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

module.exports = db;
