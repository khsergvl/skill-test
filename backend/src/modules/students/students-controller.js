const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent, removeStudent } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    const queryParams = req.query;
    const students = await getAllStudents(queryParams);
    res.status(200).json({ success: true, students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
    const createStudentRequest = req.body;
    const student = await addNewStudent(createStudentRequest);
    res.status(200).json({ success: true, data: student });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const parsedUserId = parseInt(id, 10);
    const updateStudentRequest = { userId: parsedUserId, ...req.body };
    const student = await updateStudent(updateStudentRequest);
    res.status(200).json({ success: true, data: student });
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const parsedUserId = parseInt(id, 10);
    const student = await getStudentDetail(parsedUserId);
    res.status(200).json(student);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const parsedUserId = parseInt(id, 10);
    const updateUserStatusRequest = { userId: parsedUserId, ...req.body };
    const student = await setStudentStatus(updateUserStatusRequest);
    res.status(200).json({ success: true, data: student });
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const parsedUserId = parseInt(id, 10);
    const resultId = await removeStudent(parsedUserId);
    res.status(200).json({ success: true, id: resultId });
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
    handleDeleteStudent,
};
