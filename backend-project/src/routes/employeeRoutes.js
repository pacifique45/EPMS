const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

// Employee routes
router.get('/', employeeController.getAllEmployees);
router.get('/list', employeeController.getEmployeeList);
router.post('/', employeeController.createEmployee);

module.exports = router;