// подключаемся к локальной mongodb
const db = require('mongoose');

db.connect('mongodb://localhost:27017/orders');

module.exports = db;
