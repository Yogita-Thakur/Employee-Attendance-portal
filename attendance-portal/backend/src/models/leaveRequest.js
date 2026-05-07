module.exports = (sequelize, DataTypes) => {
  const LeaveRequest = sequelize.define("LeaveRequest", {
    userId: DataTypes.INTEGER,
    leaveTypeId: DataTypes.INTEGER,
    startDate: DataTypes.DATEONLY,
    endDate: DataTypes.DATEONLY,
    reason: DataTypes.TEXT,
    status: DataTypes.ENUM("Pending", "Approved", "Rejected"),
    remark: DataTypes.TEXT,
    managerId: DataTypes.INTEGER
  });
  return LeaveRequest;
};
