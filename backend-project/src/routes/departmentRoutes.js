const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/departmentController');

// Department routes
router.get('/', departmentController.getAllDepartments);
router.get('/list', departmentController.getDepartmentList);
router.post('/', departmentController.createDepartment);

module.exports = router;