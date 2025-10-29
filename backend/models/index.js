const Sequelize = require("sequelize");
const sequelize = require("../config/database");

// Import models
const Product = require("./Product");
const User = require("./User");
// require other models here if you have them, e.g.
// const Order = require("./Order");

const db = {
  sequelize,
  Sequelize,
  Product,
  User,
  // add other models here
};

module.exports = db;