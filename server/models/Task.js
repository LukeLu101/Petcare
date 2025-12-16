const { DataTypes } = require("sequelize");
module.exports = (sequelize) =>
  sequelize.define(
    "Task",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: DataTypes.STRING, allowNull: false },
      dueDate: { type: DataTypes.DATE },
      completed: { type: DataTypes.BOOLEAN, defaultValue: false }
    },
    { timestamps: true }
  );