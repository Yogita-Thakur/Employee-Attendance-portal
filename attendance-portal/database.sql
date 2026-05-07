CREATE TABLE Users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  passwordHash VARCHAR(255) NOT NULL,
  role VARCHAR(20) CHECK (role IN ('Employee','Manager','HR')),
  managerId INT REFERENCES Users(id),
  isActive BOOLEAN DEFAULT TRUE
);

CREATE TABLE Attendance (
  id SERIAL PRIMARY KEY,
  userId INT REFERENCES Users(id),
  date DATE NOT NULL,
  checkInTime TIMESTAMP,
  checkOutTime TIMESTAMP,
  totalHours INT
);

CREATE TABLE LeaveTypes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50),
  annualQuota INT
);

CREATE TABLE LeaveRequests (
  id SERIAL PRIMARY KEY,
  userId INT REFERENCES Users(id),
  leaveTypeId INT REFERENCES LeaveTypes(id),
  startDate DATE,
  endDate DATE,
  reason TEXT,
  status VARCHAR(20) CHECK (status IN ('Pending','Approved','Rejected')),
  remark TEXT,
  managerId INT REFERENCES Users(id)
);

-- Seed data
INSERT INTO Users (username, passwordHash, role) VALUES
('emp1','hashedpass','Employee'),
('mgr1','hashedpass','Manager'),
('hr1','hashedpass','HR');
