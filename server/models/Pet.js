const { DataTypes } = require("sequelize");
module.exports = (sequelize) =>
  sequelize.define(
    "Pet",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING, allowNull: false },
      type: { type: DataTypes.STRING },
      breed: { type: DataTypes.STRING },
      notes: { type: DataTypes.TEXT }
    },
    { timestamps: true }
  );