const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'student_db',
  port: 3306
});

db.getConnection((error, connection) => {
  if (error) {
    console.error('❌ MySQL connection failed:', error.message);
    return;
  }

  console.log('✅ MySQL connected successfully');

  connection.release();
});

module.exports = db;