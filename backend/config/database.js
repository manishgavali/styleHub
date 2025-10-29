const { Sequelize } = require("sequelize");
require("dotenv").config();

const DB_HOST = process.env.DB_HOST || "127.0.0.1";
const DB_PORT = process.env.DB_PORT || 3306;
const DB_NAME = process.env.DB_NAME || "stylehub_db";
const DB_USER = process.env.DB_USER || "root";
const DB_PASS = process.env.DB_PASS || process.env.DB_PASSWORD || "";

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "mysql", // ensure mysql dialect
  dialectOptions: {},
  logging: false,
  pool: { max: 10, min: 0, idle: 10000 }
});

module.exports = sequelize;
