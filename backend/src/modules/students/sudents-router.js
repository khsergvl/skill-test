const express = require("express");
const router = express.Router();
const studentController = require("./students-controller");
const { validateRequest } = require("../../utils");
const { StudentIdSchema, StudentCreateSchema, StudentChangeStatusSchema, StudentUpdateSchema, StudentFindAllSchema } = require("./students-schema");


router.get("", validateRequest(StudentFindAllSchema), studentController.handleGetAllStudents);
router.post("", validateRequest(StudentCreateSchema), studentController.handleAddStudent);
router.get("/:id", validateRequest(StudentIdSchema), studentController.handleGetStudentDetail);
router.post("/:id/status", validateRequest(StudentChangeStatusSchema), studentController.handleStudentStatus);
router.put("/:id", validateRequest(StudentUpdateSchema), studentController.handleUpdateStudent);
router.delete("/:id", validateRequest(StudentIdSchema), studentController.handleDeleteStudent);

module.exports = { studentsRoutes: router };
