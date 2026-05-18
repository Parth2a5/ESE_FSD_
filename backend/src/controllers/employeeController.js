import { Employee } from '../models/Employee.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createError } from '../utils/createError.js';
import { normalizeEmployeePayload, validateEmployeePayload } from '../validators/employeeValidator.js';

export const addEmployee = asyncHandler(async (req, res) => {
  const payload = normalizeEmployeePayload(req.body);
  const errors = validateEmployeePayload(payload);

  if (errors.length) {
    throw createError(400, errors.join(', '));
  }

  const employee = await Employee.create(payload);

  res.status(201).json({
    success: true,
    message: 'Employee stored successfully',
    data: employee
  });
});

export const getEmployees = asyncHandler(async (req, res) => {
  const employees = await Employee.find().sort({ performanceScore: -1, experience: -1, name: 1 });

  res.json({
    success: true,
    count: employees.length,
    data: employees
  });
});

export const searchEmployees = asyncHandler(async (req, res) => {
  const { department, skill, minScore, maxScore, minExperience } = req.query;
  const filter = {};

  if (department) filter.department = new RegExp(`^${department}$`, 'i');
  if (skill) filter.skills = { $regex: skill, $options: 'i' };
  if (minScore || maxScore) {
    filter.performanceScore = {};
    if (minScore) filter.performanceScore.$gte = Number(minScore);
    if (maxScore) filter.performanceScore.$lte = Number(maxScore);
  }
  if (minExperience) filter.experience = { $gte: Number(minExperience) };

  const employees = await Employee.find(filter).sort({ performanceScore: -1, name: 1 });

  res.json({
    success: true,
    count: employees.length,
    data: employees
  });
});

export const updateEmployee = asyncHandler(async (req, res) => {
  const payload = normalizeEmployeePayload(req.body, true);

  Object.keys(payload).forEach((key) => {
    if (payload[key] === undefined || payload[key] === '' || Number.isNaN(payload[key])) {
      delete payload[key];
    }
  });

  const errors = validateEmployeePayload(payload, true);
  if (errors.length) {
    throw createError(400, errors.join(', '));
  }

  const employee = await Employee.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true
  });

  if (!employee) {
    throw createError(404, 'Employee not found');
  }

  res.json({
    success: true,
    message: 'Employee updated successfully',
    data: employee
  });
});

export const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findByIdAndDelete(req.params.id);

  if (!employee) {
    throw createError(404, 'Employee not found');
  }

  res.json({
    success: true,
    message: 'Employee removed successfully'
  });
});
