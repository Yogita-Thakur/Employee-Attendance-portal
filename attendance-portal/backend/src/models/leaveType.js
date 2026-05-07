module.exports = (sequelize, DataTypes) => {
  const LeaveType = sequelize.define("LeaveType", {
    name: DataTypes.STRING,
    annualQuota: DataTypes.INTEGER
  });
  return LeaveType;
};
