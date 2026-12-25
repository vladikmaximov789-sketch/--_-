module.exports = (app, db) => {
  app.put('/order/:id', async (request, reply) => {
    let Order = require('../schema').Order;

    const { id } = request.params;
    const name = request.body ? request.body.name : undefined;

    if (!name || String(name).trim() === '') {
      reply.code(400).send({ message: 'Field "name" is required' });
      return;
    }

    if (!db.isValidObjectId(id)) {
      reply.code(404).send({ message: 'Order not found' });
      return;
    }

    // меняется только name, date не трогаем
    const order = await Order.findByIdAndUpdate(
      id,
      { name: String(name).trim() },
      { new: true }
    );

    if (!order) {
      reply.code(404).send({ message: 'Order not found' });
      return;
    }

    // 204 No Content — ответ без тела
    reply.code(204).send();
  });
};
