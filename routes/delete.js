module.exports = (app, db) => {
  app.delete('/order/:id', async (request, reply) => {
    let Order = require('../schema').Order;

    const { id } = request.params;

    if (!db.isValidObjectId(id)) {
      reply.code(404).send({ message: 'Order not found' });
      return;
    }

    const order = await Order.findByIdAndDelete(id);

    if (!order) {
      reply.code(404).send({ message: 'Order not found' });
      return;
    }

    reply.send({
      message: 'Order deleted successfully',
      order: {
        id: order.id,
        name: order.name,
        date: order.date
      }
    });
  });
};
