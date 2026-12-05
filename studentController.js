const Student = require("../models/Student");
const Department = require("../models/Department");
const Course = require("../models/Course");

// Create Student (POST /students)
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    const populatedStudent = await Student.findById(student._id)
      .populate("department", "name code")
      .populate("courses", "title courseCode credits");
    res.status(201).json({ success: true, data: populatedStudent });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get All Students with Filtering & Search (GET /students?department=CSE&search=Rahul&semester=3&course=CS101)
exports.getStudents = async (req, res) => {
  try {
    const { department, course, semester, search } = req.query;
    const query = {};

    // Filter by Semester
    if (semester) {
      query.semester = Number(semester);
    }

    // Filter by Department (accepts ObjectId or Department Code like "CSE")
    if (department) {
      if (department.match(/^[0-9a-fA-F]{24}$/)) {
        query.department = department;
      } else {
        const deptDoc = await Department.findOne({ code: department.toUpperCase() });
        if (deptDoc) {
          query.department = deptDoc._id;
        } else {
          return res.status(200).json({ success: true, count: 0, data: [] });
        }
      }
    }

    // Filter by Course (accepts ObjectId or Course Code like "CS101")
    if (course) {
      if (course.match(/^[0-9a-fA-F]{24}$/)) {
        query.courses = course;
      } else {
        const courseDoc = await Course.findOne({ courseCode: course.toUpperCase() });
        if (courseDoc) {
          query.courses = courseDoc._id;
        } else {
          return res.status(200).json({ success: true, count: 0, data: [] });
        }
      }
    }

    // Search by Student Name or Email (case-insensitive)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const students = await Student.find(query)
      .populate("department", "name code")
      .populate("courses", "title courseCode credits");

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Single Student by ID (GET /students/:id)
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate("department", "name code")
      .populate("courses", "title courseCode credits");

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: "Invalid Student ID or Error: " + error.message });
  }
};

// Update Student (PUT /students/:id)
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("department", "name code")
      .populate("courses", "title courseCode credits");

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete Student (DELETE /students/:id)
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, message: "Student record deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
