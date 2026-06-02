const express = require('express');
const router = express.Router();
const salaryController = require('../controllers/salaryController');

// Salary routes
router.get('/', salaryController.getAllSalaries);
router.post('/', salaryController.createSalary);
router.put('/:id', salaryController.updateSalary);
router.delete('/:id', salaryController.deleteSalary);

module.exports = router;