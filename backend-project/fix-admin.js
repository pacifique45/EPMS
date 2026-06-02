const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function fixAdmin() {
  const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Your MySQL password
    database: 'EPMS'
  });
  
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  // Update or insert admin
  connection.execute(
    'UPDATE Users SET password = ? WHERE username = ?',
    [hashedPassword, 'admin'],
    (err, result) => {
      if (err) {
        console.error('Error:', err);
      } else if (result.affectedRows === 0) {
        connection.execute(
          'INSERT INTO Users (username, email, password, fullName, role) VALUES (?, ?, ?, ?, ?)',
          ['admin', 'admin@smartpark.com', hashedPassword, 'System Administrator', 'admin']
        );
        console.log('Admin created');
      } else {
        console.log('Admin password updated');
      }
      console.log('Username: admin');
      console.log('Password: admin123');
      connection.end();
    }
  );
}

fixAdmin();