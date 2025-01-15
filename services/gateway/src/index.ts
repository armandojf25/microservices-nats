import Fastify from 'fastify';
import { connect, JSONCodec } from 'nats';

const app = Fastify({ logger: true });
const jc = JSONCodec();

let nc: Awaited<ReturnType<typeof connect>>;

app.post('/api/users', async (req) => {
  const response = await nc.request('users.create', jc.encode(req.body), { timeout: 5000 });
  return jc.decode(response.data);
});

app.get('/api/users/:id', async (req: any) => {
  const response = await nc.request('users.get', jc.encode({ id: req.params.id }), { timeout: 5000 });
  return jc.decode(response.data);
});

app.post('/api/orders', async (req) => {
  const response = await nc.request('orders.create', jc.encode(req.body), { timeout: 5000 });
  return jc.decode(response.data);
});

async function start() {
  nc = await connect({ servers: process.env.NATS_URL || 'nats://localhost:4222' });
  console.log('Connected to NATS');
  await app.listen({ port: 3000, host: '0.0.0.0' });
}

start().catch(console.error);
