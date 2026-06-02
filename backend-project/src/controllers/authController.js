const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getConnection } = require('../config/database');

const generateToken = (user) => {
  return jwt.sign(
    { 
      id: user.id, 
      username: user.username, 
      email: user.email,
      role: user.role 
    },
    process.env.JWT_SECRET || 'smartpark_secret_key_2025',
    { expiresIn: '24h' }
  );
};

const authController = {
  async register(req, res) {
    try {
      console.log('📝 Registration request:', req.body);
      
      const { username, email, password, fullName } = req.body;
      
      // Validation
      if (!username || !email || !password) {
        return res.status(400).json({ 
          success: false,
          error: 'Username, email, and password are required' 
        });
      }
      
      if (password.length < 6) {
        return res.status(400).json({ 
          success: false,
          error: 'Password must be at least 6 characters' 
        });
      }
      
      const connection = await getConnection();
      
      // Check if user exists
      const [existingUsers] = await connection.execute(
        'SELECT * FROM Users WHERE username = ? OR email = ?',
        [username, email]
      );
      
      if (existingUsers.length > 0) {
        return res.status(400).json({ 
          success: false,
          error: 'Username or email already exists' 
        });
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Insert user
      const [result] = await connection.execute(
        'INSERT INTO Users (username, email, password, fullName, role) VALUES (?, ?, ?, ?, ?)',
        [username, email, hashedPassword, fullName || null, 'user']
      );
      
      console.log('✅ User created with ID:', result.insertId);
      
      // Generate token
      const token = generateToken({ 
        id: result.insertId, 
        username, 
        email, 
        role: 'user' 
      });
      
      res.status(201).json({
        success: true,
        message: 'Registration successful',
        token,
        user: {
          id: result.insertId,
          username,
          email,
          fullName: fullName || '',
          role: 'user'
        }
      });
      
    } catch (error) {
      console.error('❌ Registration error:', error);
      res.status(500).json({ 
        success: false,
        error: error.message || 'Registration failed'
      });
    }
  },

  async login(req, res) {
    try {
      console.log('🔐 Login request:', req.body.username);
      
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ 
          success: false,
          error: 'Username and password are required' 
        });
      }
      
      const connection = await getConnection();
      
      // Find user
      const [users] = await connection.execute(
        'SELECT * FROM Users WHERE username = ? OR email = ?',
        [username, username]
      );
      
      if (users.length === 0) {
        return res.status(401).json({ 
          success: false,
          error: 'Invalid credentials' 
        });
      }
      
      const user = users[0];
      
      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);
      
      if (!isValidPassword) {
        return res.status(401).json({ 
          success: false,
          error: 'Invalid credentials' 
        });
      }
      
      // Update last login
      await connection.execute(
        'UPDATE Users SET lastLogin = NOW() WHERE id = ?',
        [user.id]
      );
      
      const token = generateToken({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      });
      
      console.log('✅ Login successful for:', username);
      
      res.json({
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName || '',
          role: user.role
        }
      });
      
    } catch (error) {
      console.error('❌ Login error:', error);
      res.status(500).json({ 
        success: false,
        error: error.message || 'Login failed'
      });
    }
  }
};

module.exports = authController;