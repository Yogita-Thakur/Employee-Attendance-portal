module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    username: DataTypes.STRING,
    passwordHash: DataTypes.STRING,
    role: DataTypes.ENUM("Employee", "Manager", "HR"),
    managerId: DataTypes.INTEGER,
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
  });
  return User;
};
