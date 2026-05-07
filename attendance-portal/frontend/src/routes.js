import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import CheckInOut from "./components/CheckInOut";
import Timesheet from "./components/Timesheet";
import ApplyLeave from "./components/ApplyLeave";
import LeaveApproval from "./components/LeaveApproval";
import UserManagement from "./components/UserManagement";
import LeaveConfig from "./components/LeaveConfig";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/checkin" element={<CheckInOut />} />
        <Route path="/timesheet" element={<Timesheet />} />
        <Route path="/apply-leave" element={<ApplyLeave />} />
        <Route path="/leave-approval" element={<LeaveApproval />} />
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="/leave-config" element={<LeaveConfig />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
