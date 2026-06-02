const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection Configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Change this to your MySQL password if you have one
  database: 'epms',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool;

// Initialize database and create all tables
async function initDatabase() {
  try {
    // Create connection without database first
    const tempPool = await mysql.createPool({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password
    });
    
    // Create database if not exists
    await tempPool.query('CREATE DATABASE IF NOT EXISTS epms');
    console.log('✅ Database ensured');
    
    await tempPool.end();
    
    // Create pool with database
    pool = await mysql.createPool(dbConfig);
    
    // ============ USERS TABLE ============
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        fullName VARCHAR(100),
        role VARCHAR(50) DEFAULT 'User',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Users table ready');
    
    // ============ EMPLOYEES TABLE ============
    await pool.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id INT PRIMARY KEY AUTO_INCREMENT,
        employeeCode VARCHAR(20) UNIQUE,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        department VARCHAR(50) NOT NULL,
        position VARCHAR(50) NOT NULL,
        salary DECIMAL(10,2) NOT NULL,
        joinDate DATE NOT NULL,
        status ENUM('active', 'inactive') DEFAULT 'active',
        phone VARCHAR(20),
        address TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Employees table ready');
    
    // ============ DEPARTMENTS TABLE ============
    await pool.query(`
      CREATE TABLE IF NOT EXISTS departments (
        id INT PRIMARY KEY AUTO_INCREMENT,
        code VARCHAR(20) UNIQUE,
        name VARCHAR(50) UNIQUE NOT NULL,
        manager VARCHAR(100) NOT NULL,
        employeeCount INT DEFAULT 0,
        budget DECIMAL(12,2) NOT NULL,
        location VARCHAR(100) NOT NULL,
        description TEXT,
        status ENUM('active', 'inactive') DEFAULT 'active',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Departments table ready');
    
    // ============ SALARIES TABLE ============
    await pool.query(`
      CREATE TABLE IF NOT EXISTS salaries (
        id INT PRIMARY KEY AUTO_INCREMENT,
        employeeId INT NOT NULL,
        employeeName VARCHAR(100) NOT NULL,
        department VARCHAR(50) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        month VARCHAR(20) NOT NULL,
        year INT NOT NULL,
        status ENUM('Paid', 'Pending') DEFAULT 'Pending',
        paymentDate DATE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Salaries table ready');
    
    // ============ REPORTS TABLE ============
    await pool.query(`
      CREATE TABLE IF NOT EXISTS reports (
        id INT PRIMARY KEY AUTO_INCREMENT,
        reportNumber VARCHAR(50) UNIQUE,
        title VARCHAR(200) NOT NULL,
        type VARCHAR(50) NOT NULL,
        generatedBy VARCHAR(100),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Reports table ready');
    
    // ============ PARKING SPOTS TABLE ============
    await pool.query(`
      CREATE TABLE IF NOT EXISTS parking_spots (
        id INT PRIMARY KEY AUTO_INCREMENT,
        spotNumber VARCHAR(10) UNIQUE NOT NULL,
        location VARCHAR(100) NOT NULL,
        type ENUM('Standard', 'VIP', 'Electric', 'Handicap') DEFAULT 'Standard',
        status ENUM('Available', 'Occupied', 'Reserved') DEFAULT 'Available',
        pricePerHour DECIMAL(10,2) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Parking Spots table ready');
    
    // ============ BOOKINGS TABLE ============
    await pool.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        bookingNumber VARCHAR(50) UNIQUE,
        spotNumber VARCHAR(10) NOT NULL,
        customerName VARCHAR(100) NOT NULL,
        customerEmail VARCHAR(100) NOT NULL,
        customerPhone VARCHAR(20),
        startTime DATETIME NOT NULL,
        endTime DATETIME NOT NULL,
        duration DECIMAL(10,2) DEFAULT 0,
        totalAmount DECIMAL(10,2) DEFAULT 0,
        status ENUM('Active', 'Completed', 'Cancelled') DEFAULT 'Active',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Bookings table ready');
    
    // Insert sample data
    await insertSampleData();
    
    // Check if admin exists
    const [adminCheck] = await pool.query('SELECT * FROM users WHERE username = ?', ['admin']);
    if (adminCheck.length === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await pool.query(
        'INSERT INTO users (username, email, password, fullName, role) VALUES (?, ?, ?, ?, ?)',
        ['admin', 'admin@epms.com', hashedPassword, 'System Administrator', 'Admin']
      );
      console.log('✅ Admin user created (admin / admin123)');
    }
    
    console.log('✅ All tables ready!');
    
  } catch (error) {
    console.error('❌ Database error:', error.message);
  }
}

// Insert sample data
async function insertSampleData() {
  try {
    // Sample Employees
    const [empCheck] = await pool.query('SELECT COUNT(*) as count FROM employees');
    if (empCheck[0].count === 0) {
      await pool.query(`
        INSERT INTO employees (employeeCode, name, email, department, position, salary, joinDate, phone) VALUES
        ('EMP001', 'John Doe', 'john@epms.com', 'IT', 'Senior Developer', 75000, '2023-01-15', '+1 234 567 8901'),
        ('EMP002', 'Jane Smith', 'jane@epms.com', 'HR', 'HR Manager', 65000, '2023-02-20', '+1 234 567 8902'),
        ('EMP003', 'Mike Johnson', 'mike@epms.com', 'Operations', 'Operations Manager', 70000, '2023-03-10', '+1 234 567 8903')
      `);
      console.log('✅ Sample employees inserted');
    }
    
    // Sample Departments
    const [deptCheck] = await pool.query('SELECT COUNT(*) as count FROM departments');
    if (deptCheck[0].count === 0) {
      await pool.query(`
        INSERT INTO departments (code, name, manager, employeeCount, budget, location) VALUES
        ('DEPT001', 'Information Technology', 'John Smith', 45, 500000, 'Floor 3'),
        ('DEPT002', 'Human Resources', 'Jane Doe', 12, 200000, 'Floor 2'),
        ('DEPT003', 'Operations', 'Mike Johnson', 78, 750000, 'Floor 1')
      `);
      console.log('✅ Sample departments inserted');
    }
    
    // Sample Parking Spots
    const [spotCheck] = await pool.query('SELECT COUNT(*) as count FROM parking_spots');
    if (spotCheck[0].count === 0) {
      await pool.query(`
        INSERT INTO parking_spots (spotNumber, location, type, status, pricePerHour) VALUES
        ('A01', 'North Building', 'Standard', 'Available', 2.5),
        ('A02', 'North Building', 'Standard', 'Occupied', 2.5),
        ('B01', 'South Building', 'VIP', 'Available', 5.0),
        ('B02', 'South Building', 'VIP', 'Reserved', 5.0),
        ('C01', 'East Building', 'Electric', 'Available', 3.5)
      `);
      console.log('✅ Sample parking spots inserted');
    }
    
    // Sample Salaries
    const [salaryCheck] = await pool.query('SELECT COUNT(*) as count FROM salaries');
    if (salaryCheck[0].count === 0) {
      await pool.query(`
        INSERT INTO salaries (employeeId, employeeName, department, amount, month, year, status) VALUES
        (1, 'John Doe', 'IT', 6250.00, 'March', 2024, 'Paid'),
        (2, 'Jane Smith', 'HR', 5416.67, 'March', 2024, 'Pending'),
        (3, 'Mike Johnson', 'Operations', 5833.33, 'March', 2024, 'Paid')
      `);
      console.log('✅ Sample salaries inserted');
    }
    
    // Sample Bookings
    const [bookingCheck] = await pool.query('SELECT COUNT(*) as count FROM bookings');
    if (bookingCheck[0].count === 0) {
      await pool.query(`
        INSERT INTO bookings (bookingNumber, spotNumber, customerName, customerEmail, customerPhone, startTime, endTime, duration, totalAmount, status) VALUES
        ('BK001', 'A01', 'John Customer', 'john@example.com', '1234567890', '2024-03-25 09:00:00', '2024-03-25 17:00:00', 8, 20.00, 'Completed'),
        ('BK002', 'B01', 'Jane Customer', 'jane@example.com', '0987654321', '2024-03-26 10:00:00', '2024-03-26 18:00:00', 8, 40.00, 'Active')
      `);
      console.log('✅ Sample bookings inserted');
    }
    
  } catch (error) {
    console.error('Error inserting sample data:', error);
  }
}

initDatabase();

// ============ AUTH ROUTES ============

app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, fullName } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    
    const [existing] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const email = `${username}@epms.com`;
    
    const [result] = await pool.query(
      'INSERT INTO users (username, email, password, fullName) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, fullName || '']
    );
    
    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      user: { id: result.insertId, username, fullName: fullName || '' }
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const [users] = await pool.query('SELECT * FROM users WHERE username = ? OR email = ?', [username, username]);
    
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const user = users[0];
    const isValid = await bcrypt.compare(password, user.password);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      'epms_secret_key',
      { expiresIn: '7d' }
    );
    
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        role: user.role
      }
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// ============ EMPLOYEE CRUD ============
app.get('/api/employees', async (req, res) => {
  try {
    const [employees] = await pool.query('SELECT * FROM employees ORDER BY createdAt DESC');
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

app.post('/api/employees', async (req, res) => {
  try {
    const { name, email, department, position, salary, joinDate, phone, address } = req.body;
    const employeeCode = `EMP${Date.now()}`;
    const [result] = await pool.query(
      'INSERT INTO employees (employeeCode, name, email, department, position, salary, joinDate, phone, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [employeeCode, name, email, department, position, salary, joinDate, phone, address]
    );
    const [newEmployee] = await pool.query('SELECT * FROM employees WHERE id = ?', [result.insertId]);
    res.status(201).json(newEmployee[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

app.put('/api/employees/:id', async (req, res) => {
  try {
    const { name, email, department, position, salary, joinDate, status, phone, address } = req.body;
    await pool.query(
      'UPDATE employees SET name = ?, email = ?, department = ?, position = ?, salary = ?, joinDate = ?, status = ?, phone = ?, address = ? WHERE id = ?',
      [name, email, department, position, salary, joinDate, status, phone, address, req.params.id]
    );
    const [updated] = await pool.query('SELECT * FROM employees WHERE id = ?', [req.params.id]);
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update employee' });
  }
});

app.delete('/api/employees/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM employees WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

// ============ DEPARTMENT CRUD ============
app.get('/api/departments', async (req, res) => {
  try {
    const [departments] = await pool.query('SELECT * FROM departments ORDER BY createdAt DESC');
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
});

app.post('/api/departments', async (req, res) => {
  try {
    const { name, manager, employeeCount, budget, location, description } = req.body;
    const code = `DEPT${Date.now()}`;
    const [result] = await pool.query(
      'INSERT INTO departments (code, name, manager, employeeCount, budget, location, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [code, name, manager, employeeCount || 0, budget, location, description]
    );
    const [newDept] = await pool.query('SELECT * FROM departments WHERE id = ?', [result.insertId]);
    res.status(201).json(newDept[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create department' });
  }
});

app.put('/api/departments/:id', async (req, res) => {
  try {
    const { name, manager, employeeCount, budget, location, description, status } = req.body;
    await pool.query(
      'UPDATE departments SET name = ?, manager = ?, employeeCount = ?, budget = ?, location = ?, description = ?, status = ? WHERE id = ?',
      [name, manager, employeeCount, budget, location, description, status, req.params.id]
    );
    const [updated] = await pool.query('SELECT * FROM departments WHERE id = ?', [req.params.id]);
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update department' });
  }
});

app.delete('/api/departments/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM departments WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete department' });
  }
});

// ============ SALARY CRUD ============
app.get('/api/salaries', async (req, res) => {
  try {
    const [salaries] = await pool.query('SELECT * FROM salaries ORDER BY year DESC, month DESC');
    res.json(salaries);
  } catch (error) {
    console.error('Error fetching salaries:', error);
    res.status(500).json({ error: 'Failed to fetch salaries: ' + error.message });
  }
});

app.post('/api/salaries', async (req, res) => {
  console.log('📝 Creating salary record - Request body:', req.body);
  
  try {
    const { employeeId, employeeName, department, amount, month, year, status, paymentDate } = req.body;
    
    // Validation
    if (!employeeId || !employeeName || !amount || !month || !year) {
      console.log('❌ Missing required fields');
      return res.status(400).json({ error: 'Missing required fields: employeeId, employeeName, amount, month, year are required' });
    }
    
    const [result] = await pool.query(
      `INSERT INTO salaries (employeeId, employeeName, department, amount, month, year, status, paymentDate) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [employeeId, employeeName, department || '', parseFloat(amount), month, year, status || 'Pending', paymentDate || null]
    );
    
    const [newSalary] = await pool.query('SELECT * FROM salaries WHERE id = ?', [result.insertId]);
    console.log('✅ Salary created:', newSalary[0]);
    res.status(201).json(newSalary[0]);
    
  } catch (error) {
    console.error('❌ Salary creation error:', error);
    res.status(500).json({ error: 'Failed to create salary: ' + error.message });
  }
});

app.put('/api/salaries/:id', async (req, res) => {
  console.log('📝 Updating salary:', req.params.id, req.body);
  
  try {
    const { status, paymentDate } = req.body;
    
    const [result] = await pool.query(
      'UPDATE salaries SET status = ?, paymentDate = ? WHERE id = ?',
      [status, paymentDate || new Date().toISOString().split('T')[0], req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Salary record not found' });
    }
    
    const [updated] = await pool.query('SELECT * FROM salaries WHERE id = ?', [req.params.id]);
    console.log('✅ Salary updated:', updated[0]);
    res.json(updated[0]);
  } catch (error) {
    console.error('❌ Salary update error:', error);
    res.status(500).json({ error: 'Failed to update salary: ' + error.message });
  }
});

// ============ REPORT CRUD ============
app.get('/api/reports', async (req, res) => {
  try {
    const [reports] = await pool.query('SELECT * FROM reports ORDER BY createdAt DESC');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

app.post('/api/reports', async (req, res) => {
  try {
    const { title, type, generatedBy } = req.body;
    const reportNumber = `RPT${Date.now()}`;
    const [result] = await pool.query(
      'INSERT INTO reports (reportNumber, title, type, generatedBy) VALUES (?, ?, ?, ?)',
      [reportNumber, title, type, generatedBy]
    );
    const [newReport] = await pool.query('SELECT * FROM reports WHERE id = ?', [result.insertId]);
    res.status(201).json(newReport[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create report' });
  }
});

// ============ PARKING SPOT CRUD ============
app.get('/api/parking-spots', async (req, res) => {
  try {
    const [spots] = await pool.query('SELECT * FROM parking_spots ORDER BY spotNumber');
    res.json(spots);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch parking spots' });
  }
});

app.post('/api/parking-spots', async (req, res) => {
  console.log('📝 Creating parking spot:', req.body);
  
  try {
    const { spotNumber, location, type, status, pricePerHour } = req.body;
    
    if (!spotNumber || !location || !pricePerHour) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const [result] = await pool.query(
      'INSERT INTO parking_spots (spotNumber, location, type, status, pricePerHour) VALUES (?, ?, ?, ?, ?)',
      [spotNumber, location, type || 'Standard', status || 'Available', pricePerHour]
    );
    
    const [newSpot] = await pool.query('SELECT * FROM parking_spots WHERE id = ?', [result.insertId]);
    console.log('✅ Parking spot created:', newSpot[0]);
    res.status(201).json(newSpot[0]);
  } catch (error) {
    console.error('❌ Parking spot creation error:', error);
    res.status(500).json({ error: 'Failed to create parking spot' });
  }
});

app.put('/api/parking-spots/:id', async (req, res) => {
  try {
    const { spotNumber, location, type, status, pricePerHour } = req.body;
    await pool.query(
      'UPDATE parking_spots SET spotNumber = ?, location = ?, type = ?, status = ?, pricePerHour = ? WHERE id = ?',
      [spotNumber, location, type, status, pricePerHour, req.params.id]
    );
    const [updated] = await pool.query('SELECT * FROM parking_spots WHERE id = ?', [req.params.id]);
    res.json(updated[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update parking spot' });
  }
});

app.delete('/api/parking-spots/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM parking_spots WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete parking spot' });
  }
});

// ============ BOOKING CRUD ============
app.get('/api/bookings', async (req, res) => {
  try {
    const [bookings] = await pool.query('SELECT * FROM bookings ORDER BY createdAt DESC');
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings: ' + error.message });
  }
});

app.post('/api/bookings', async (req, res) => {
  console.log('📝 Creating booking - Request body:', req.body);
  
  try {
    const { spotNumber, customerName, customerEmail, customerPhone, startTime, endTime, duration, totalAmount, status } = req.body;
    
    // Validation
    if (!spotNumber || !customerName || !customerEmail || !startTime || !endTime) {
      console.log('❌ Missing required fields');
      return res.status(400).json({ error: 'Missing required fields: spotNumber, customerName, customerEmail, startTime, endTime are required' });
    }
    
    const bookingNumber = `BK${Date.now()}${Math.floor(Math.random() * 1000)}`;
    
    const [result] = await pool.query(
      `INSERT INTO bookings (bookingNumber, spotNumber, customerName, customerEmail, customerPhone, startTime, endTime, duration, totalAmount, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [bookingNumber, spotNumber, customerName, customerEmail, customerPhone || null, startTime, endTime, duration || 0, totalAmount || 0, status || 'Active']
    );
    
    const [newBooking] = await pool.query('SELECT * FROM bookings WHERE id = ?', [result.insertId]);
    console.log('✅ Booking created:', newBooking[0]);
    res.status(201).json(newBooking[0]);
    
  } catch (error) {
    console.error('❌ Booking creation error:', error);
    res.status(500).json({ error: 'Failed to create booking: ' + error.message });
  }
});

app.put('/api/bookings/:id', async (req, res) => {
  console.log('📝 Updating booking:', req.params.id, req.body);
  
  try {
    const { status } = req.body;
    
    const [result] = await pool.query(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    const [updated] = await pool.query('SELECT * FROM bookings WHERE id = ?', [req.params.id]);
    console.log('✅ Booking updated:', updated[0]);
    res.json(updated[0]);
  } catch (error) {
    console.error('❌ Booking update error:', error);
    res.status(500).json({ error: 'Failed to update booking: ' + error.message });
  }
});

app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM bookings WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error('❌ Booking delete error:', error);
    res.status(500).json({ error: 'Failed to delete booking: ' + error.message });
  }
});

// ============ DASHBOARD STATS ============
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const [totalEmployees] = await pool.query('SELECT COUNT(*) as count FROM employees');
    const [totalDepartments] = await pool.query('SELECT COUNT(*) as count FROM departments');
    const [totalParkingSpots] = await pool.query('SELECT COUNT(*) as count FROM parking_spots');
    const [availableSpots] = await pool.query('SELECT COUNT(*) as count FROM parking_spots WHERE status = "Available"');
    const [activeBookings] = await pool.query('SELECT COUNT(*) as count FROM bookings WHERE status = "Active"');
    
    res.json({
      totalEmployees: totalEmployees[0].count || 0,
      totalDepartments: totalDepartments[0].count || 0,
      totalParkingSpots: totalParkingSpots[0].count || 0,
      availableSpots: availableSpots[0].count || 0,
      activeBookings: activeBookings[0].count || 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// ============ START SERVER ============
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 EPMS Server running on http://localhost:${PORT}`);
  console.log(`\n📊 Available Endpoints:`);
  console.log(`   GET/POST/PUT/DELETE /api/employees`);
  console.log(`   GET/POST/PUT/DELETE /api/departments`);
  console.log(`   GET/POST/PUT /api/salaries`);
  console.log(`   GET/POST /api/reports`);
  console.log(`   GET/POST/PUT/DELETE /api/parking-spots`);
  console.log(`   GET/POST/PUT/DELETE /api/bookings`);
  console.log(`\n💡 Demo admin: admin / admin123\n`);
});