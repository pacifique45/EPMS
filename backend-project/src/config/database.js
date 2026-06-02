const mysql = require('mysql2');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'EPMS',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
};

let pool = null;

const connectDB = () => {
  try {
    pool = mysql.createPool(dbConfig);
    
    // Test connection
    pool.getConnection((err, connection) => {
      if (err) {
        console.error('❌ Database connection failed:', err.message);
        console.error('Please check your MySQL credentials in .env file');
        process.exit(1);
      } else {
        console.log('✅ Connected to MySQL database');
        connection.release();
      }
    });
  } catch (error) {
    console.error('❌ Database connection error:', error);
    process.exit(1);
  }
};

const getConnection = () => {
  if (!pool) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return pool.promise();
};

const query = async (sql, params = []) => {
  const connection = await getConnection();
  try {
    const [rows] = await connection.execute(sql, params);
    return rows;
  } catch (error) {
    throw error;
  }
};

const initDatabase = async () => {
  // Create a separate connection without database selected for initial setup
  const setupConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: process.env.DB_PORT || 3306
  };
  
  const setupConnection = mysql.createConnection(setupConfig);
  
  try {
    // Connect for setup
    await new Promise((resolve, reject) => {
      setupConnection.connect((err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    
    console.log('🔧 Running database setup...');
    
    // Create database
    await new Promise((resolve, reject) => {
      setupConnection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'EPMS'}\``, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
    console.log('✅ Database created/verified');
    
    // Use the database
    await new Promise((resolve, reject) => {
      setupConnection.query(`USE \`${process.env.DB_NAME || 'EPMS'}\``, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
    
    // Create Department table
    await new Promise((resolve, reject) => {
      setupConnection.query(`
        CREATE TABLE IF NOT EXISTS Department (
          DepartmentCode VARCHAR(10) PRIMARY KEY,
          DepartmentName VARCHAR(100) NOT NULL,
          GrossSalary DECIMAL(10,2) NOT NULL,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
    console.log('✅ Department table ready');
    
    // Insert default departments
    const defaultDepartments = [
      ['CW', 'Carwash', 300000],
      ['ST', 'Stock', 200000],
      ['MC', 'Mechanic', 450000],
      ['ADMS', 'Administration Staff', 600000]
    ];
    
    for (const dept of defaultDepartments) {
      await new Promise((resolve, reject) => {
        setupConnection.query(
          'INSERT IGNORE INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)',
          dept,
          (err, result) => {
            if (err) reject(err);
            else resolve(result);
          }
        );
      });
    }
    console.log('✅ Default departments inserted');
    
    // Create Employee table
    await new Promise((resolve, reject) => {
      setupConnection.query(`
        CREATE TABLE IF NOT EXISTS Employee (
          employeeNumber VARCHAR(20) PRIMARY KEY,
          FirstName VARCHAR(50) NOT NULL,
          LastName VARCHAR(50) NOT NULL,
          Position VARCHAR(100) NOT NULL,
          Address TEXT,
          Telephone VARCHAR(20),
          Gender VARCHAR(10),
          hiredDate DATE,
          DepartmentCode VARCHAR(10),
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode) ON DELETE SET NULL,
          INDEX idx_employee_number (employeeNumber),
          INDEX idx_department (DepartmentCode)
        )
      `, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
    console.log('✅ Employee table ready');
    
    // Create Salary table
    await new Promise((resolve, reject) => {
      setupConnection.query(`
        CREATE TABLE IF NOT EXISTS Salary (
          id INT AUTO_INCREMENT PRIMARY KEY,
          employeeNumber VARCHAR(20),
          GrossSalary DECIMAL(10,2) NOT NULL,
          TotalDeduction DECIMAL(10,2) NOT NULL,
          NetSalary DECIMAL(10,2) NOT NULL,
          month VARCHAR(20) NOT NULL,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber) ON DELETE CASCADE,
          INDEX idx_employee (employeeNumber),
          INDEX idx_month (month)
        )
      `, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
    console.log('✅ Salary table ready');
    
    // Create Users table
    await new Promise((resolve, reject) => {
      setupConnection.query(`
        CREATE TABLE IF NOT EXISTS Users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(50) UNIQUE NOT NULL,
          email VARCHAR(100) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          fullName VARCHAR(100),
          role ENUM('admin', 'user') DEFAULT 'user',
          isActive BOOLEAN DEFAULT TRUE,
          lastLogin TIMESTAMP NULL,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_username (username),
          INDEX idx_email (email)
        )
      `, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
    console.log('✅ Users table ready');
    
    // Check if admin user exists
    const adminExists = await new Promise((resolve, reject) => {
      setupConnection.query('SELECT id FROM Users WHERE username = ? LIMIT 1', ['admin'], (err, results) => {
        if (err) reject(err);
        else resolve(results && results.length > 0);
      });
    });
    
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await new Promise((resolve, reject) => {
        setupConnection.query(
          'INSERT INTO Users (username, email, password, fullName, role) VALUES (?, ?, ?, ?, ?)',
          ['admin', 'admin@smartpark.com', hashedPassword, 'System Administrator', 'admin'],
          (err, result) => {
            if (err) reject(err);
            else resolve(result);
          }
        );
      });
      console.log('✅ Default admin user created (username: admin, password: admin123)');
    } else {
      console.log('✅ Admin user already exists');
    }
    
    console.log('🎉 Database initialization completed successfully');
    
  } catch (error) {
    console.error('❌ Database initialization error:', error.message);
    console.log('⚠️  Continuing with existing database...');
  } finally {
    // Close setup connection
    setupConnection.end();
  }
};

const PORT = process.env.PORT || 5000;

module.exports = {
  connectDB,
  getConnection,
  query,
  initDatabase,
  PORT,
  dbConfig
};