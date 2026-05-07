module.exports = (sequelize, DataTypes) => {
  const Attendance = sequelize.define("Attendance", {
    userId: DataTypes.INTEGER,
    date: DataTypes.DATEONLY,
    checkInTime: DataTypes.DATE,
    checkOutTime: DataTypes.DATE,
    totalHours: DataTypes.FLOAT
  });
  return Attendance;
};
