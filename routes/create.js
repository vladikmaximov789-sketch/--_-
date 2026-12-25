module.exports = (app, db) => {
  app.post('/order', async (request, reply) => {
    let Order = require('../schema').Order;

    const name = request.body ? request.body.name : undefined;

    if (!name || String(name).trim() === '') {
      reply.code(400).send({ message: 'Field "name" is required' });
      return;
    }

    const order = new Order({ name });
    await order.save();

    reply.code(201).send({
      message: 'Order created successfully',
      order: {
        id: order.id,
        name: order.name,
        date: order.date
      }
    });
  });
};
