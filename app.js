const Fastify = require('fastify');
const db = require('./db');

const app = Fastify({
  logger: true
});

require('./routes')(app, db);

const start = async () => {
  try {
    await app.listen({ port: 3000 });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
