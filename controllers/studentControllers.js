// controllers/studentController.js

const Student = require('../models/student');

const handleMongooseError = (res, error) => {
    if (error.name === 'ValidationError') {
        return res.status(400).json({ message: 'Validation failed', details: error.message });
    }
    if (error.name === 'CastError') {
        return res.status(400).json({ message: `Invalid ID format: ${error.value}` });
    }
    res.status(500).json({ message: 'An internal server error occurred', error: error.message });
};

exports.createStudent = async (req, res) => {
    try {
        const newStudent = await Student.create(req.body);
        res.status(201).json(newStudent);
    } catch (error) {
        handleMongooseError(res, error);
    }
};

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find({});
        res.status(200).json(students);
    } catch (error) {
        handleMongooseError(res, error);
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        
        res.status(200).json(student);
    } catch (error) {
        handleMongooseError(res, error);
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found for update' });
        }

        res.status(200).json(student);
    } catch (error) {
        handleMongooseError(res, error);
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found for deletion' });
        }

        res.status(200).json({ 
            message: 'Student deleted successfully', 
            deletedRecord: student 
        });
    } catch (error) {
        handleMongooseError(res, error);
    }
};
