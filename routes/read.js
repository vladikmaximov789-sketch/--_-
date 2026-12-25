module.exports = (app, db) => {
  // список всех заказов, сначала новые
  app.get('/orders', async (request, reply) => {
    let Order = require('../schema').Order;

    const orders = await Order.find({}).sort({ date: -1 });

    reply.send({
      count: orders.length,
      orders: orders.map(order => ({
        id: order.id,
        name: order.name,
        date: order.date
      }))
    });
  });

  // один заказ по ID
  app.get('/order/:id', async (request, reply) => {
    let Order = require('../schema').Order;

    const { id } = request.params;

    if (!db.isValidObjectId(id)) {
      reply.code(404).send({ message: 'Order not found' });
      return;
    }

    const order = await Order.findById(id);

    if (!order) {
      reply.code(404).send({ message: 'Order not found' });
      return;
    }

    reply.send({
      order: {
        id: order.id,
        name: order.name,
        date: order.date
      }
    });
  });
};
