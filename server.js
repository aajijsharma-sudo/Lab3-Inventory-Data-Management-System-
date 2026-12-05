require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");

const departmentRoutes = require("./src/routes/departmentRoutes");
const courseRoutes = require("./src/routes/courseRoutes");
const studentRoutes = require("./src/routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect Database
connectDB();

// Middleware
app.use(express.json());

// Welcome Route
app.get("/", (req, res) => {
  res.json({
    project: "Lab 3 - Inventory and Data Management System",
    developer: "Ajij Sharma",
    rollNumber: "2501660020",
    endpoints: ["/departments", "/courses", "/students"],
  });
});

// API Routes
app.use("/departments", departmentRoutes);
app.use("/courses", courseRoutes);
app.use("/students", studentRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({ success: false, message: err.message || "Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
