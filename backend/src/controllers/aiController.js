import { Employee } from '../models/Employee.js';
import { generateRecommendations } from '../services/aiService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createError } from '../utils/createError.js';

export const recommend = asyncHandler(async (req, res) => {
  const { employeeId, employee, employees } = req.body;
  let records = [];

  if (employeeId) {
    const found = await Employee.findById(employeeId);
    if (!found) throw createError(404, 'Employee not found');
    records = [found];
  } else if (employee) {
    records = [employee];
  } else if (Array.isArray(employees) && employees.length > 0) {
    records = employees;
  } else {
    records = await Employee.find().sort({ performanceScore: -1 });
  }

  if (!records.length) {
    throw createError(400, 'No employee data available for recommendation');
  }

  const result = await generateRecommendations(records);

  res.json({
    success: true,
    data: result
  });
});
