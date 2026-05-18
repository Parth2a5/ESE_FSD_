import express from 'express';
import {
  addEmployee,
  deleteEmployee,
  getEmployees,
  searchEmployees,
  updateEmployee
} from '../controllers/employeeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getEmployees).post(addEmployee);
router.get('/search', searchEmployees);
router.route('/:id').patch(updateEmployee).delete(deleteEmployee);

export default router;
