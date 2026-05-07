const express = require("express");
const app = express();
const authRoutes = require("./routes/auth");
const attendanceRoutes = require("./routes/attendance");
const leaveRoutes = require("./routes/leave");
const userRoutes = require("./routes/users");

app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/leave", leaveRoutes);
app.use("/users", userRoutes);

app.listen(4000, () => console.log("Backend running on port 4000"));
