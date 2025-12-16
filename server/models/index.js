const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false
  }
);

const User = require("./User")(sequelize);
const Pet = require("./Pet")(sequelize);
const Task = require("./Task")(sequelize);

// Associations
User.hasMany(Pet, { foreignKey: "userId" });
Pet.belongsTo(User, { foreignKey: "userId" });

Pet.hasMany(Task, { foreignKey: "petId", onDelete: "CASCADE" });
Task.belongsTo(Pet, { foreignKey: "petId" });

module.exports = { sequelize, User, Pet, Task };
