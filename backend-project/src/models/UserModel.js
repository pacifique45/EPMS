const bcrypt = require('bcryptjs');

class UserModel {
  constructor(data = {}) {
    this.id = data.id || null;
    this.username = data.username || '';
    this.email = data.email || '';
    this.password = data.password || '';
    this.fullName = data.fullName || '';
    this.role = data.role || 'user';
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.lastLogin = data.lastLogin || null;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  async hashPassword() {
    if (this.password) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  }

  async comparePassword(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
  }

  validate() {
    const errors = {};
    
    if (!this.username) {
      errors.username = 'Username is required';
    }
    if (this.username && this.username.length < 3) {
      errors.username = 'Username must be at least 3 characters';
    }
    if (!this.email) {
      errors.email = 'Email is required';
    }
    if (this.email && !this.validateEmail(this.email)) {
      errors.email = 'Invalid email format';
    }
    if (!this.password) {
      errors.password = 'Password is required';
    }
    if (this.password && this.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    return errors;
  }

  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  toJSON() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      fullName: this.fullName,
      role: this.role,
      isActive: this.isActive,
      lastLogin: this.lastLogin,
      createdAt: this.createdAt
    };
  }
}

module.exports = UserModel;