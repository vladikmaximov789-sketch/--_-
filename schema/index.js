const db = require('../db');

const orderSchema = new db.Schema({
  name: {
    type: String,
    required: true,   // поле name обязательно
    trim: true        // авто-удаление пробелов по краям
  },
  date: {
    type: Date,
    required: true,
    default: Date.now // текущее время при создании
  }
});

exports.Order = db.model('Order', orderSchema);
