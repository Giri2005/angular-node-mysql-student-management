const express = require('express');
const cors = require('cors');

const db = require('./db');

const app = express();

const PORT = 3000;


// ================================
// MIDDLEWARE
// ================================

app.use(cors());

app.use(express.json());


// ================================
// HOME / HEALTH CHECK
// ================================

app.get('/', (req, res) => {

  res.json({
    message: 'Student API is running'
  });

});


// ================================
// READ - GET ALL STUDENTS
// ================================

app.get('/api/students', (req, res) => {

  const sql = 'SELECT * FROM students';

  db.query(sql, (error, results) => {

    if (error) {

      console.error(
        '❌ Failed to fetch students:',
        error.message
      );

      return res.status(500).json({
        error: 'Failed to fetch students'
      });

    }

    console.log(
      'Students sent:',
      results
    );

    res.json(results);

  });

});


// ================================
// CREATE - ADD STUDENT
// ================================

app.post('/api/students', (req, res) => {

  const {
    name,
    department,
    year,
    college
  } = req.body;


  // Basic validation

  if (
    !name ||
    !department ||
    !year ||
    !college
  ) {

    return res.status(400).json({

      error: 'All fields are required'

    });

  }


  const sql = `
    INSERT INTO students
    (name, department, year, college)
    VALUES (?, ?, ?, ?)
  `;


  const values = [
    name,
    department,
    year,
    college
  ];


  db.query(
    sql,
    values,
    (error, result) => {

      if (error) {

        console.error(
          '❌ Failed to add student:',
          error.message
        );

        return res.status(500).json({

          error: 'Failed to add student'

        });

      }


      console.log(
        'Student added:',
        result.insertId
      );


      res.status(201).json({

        message: 'Student added successfully',

        studentId: result.insertId

      });

    }
  );

});


// ================================
// UPDATE - EDIT STUDENT
// ================================

app.put('/api/students/:id', (req, res) => {

  const studentId = req.params.id;


  const {
    name,
    department,
    year,
    college
  } = req.body;


  // Basic validation

  if (
    !name ||
    !department ||
    !year ||
    !college
  ) {

    return res.status(400).json({

      error: 'All fields are required'

    });

  }


  const sql = `
    UPDATE students
    SET
      name = ?,
      department = ?,
      year = ?,
      college = ?
    WHERE id = ?
  `;


  const values = [
    name,
    department,
    year,
    college,
    studentId
  ];


  db.query(
    sql,
    values,
    (error, result) => {

      if (error) {

        console.error(
          '❌ Failed to update student:',
          error.message
        );

        return res.status(500).json({

          error: 'Failed to update student'

        });

      }


      if (result.affectedRows === 0) {

        return res.status(404).json({

          error: 'Student not found'

        });

      }


      console.log(
        'Student updated:',
        studentId
      );


      res.json({

        message: 'Student updated successfully'

      });

    }
  );

});


// ================================
// DELETE - DELETE STUDENT
// ================================

app.delete('/api/students/:id', (req, res) => {

  const studentId = req.params.id;


  const sql = `
    DELETE FROM students
    WHERE id = ?
  `;


  db.query(
    sql,
    [studentId],
    (error, result) => {

      if (error) {

        console.error(
          '❌ Failed to delete student:',
          error.message
        );

        return res.status(500).json({

          error: 'Failed to delete student'

        });

      }


      if (result.affectedRows === 0) {

        return res.status(404).json({

          error: 'Student not found'

        });

      }


      console.log(
        'Student deleted:',
        studentId
      );


      res.json({

        message: 'Student deleted successfully'

      });

    }
  );

});


// ================================
// START SERVER
// ================================

app.listen(PORT, () => {

  console.log(
    `🚀 Server running at http://localhost:${PORT}`
  );

});