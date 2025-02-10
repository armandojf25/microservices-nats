import { connect, JSONCodec } from 'nats';
import { v4 as uuid } from 'uuid';

const jc = JSONCodec();
const orders = new Map<string, any>();

async function main() {
  const nc = await connect({ servers: process.env.NATS_URL || 'nats://localhost:4222' });
  console.log('[Orders] Connected to NATS');

  const sub = nc.subscribe('orders.*');
  for await (const msg of sub) {
    const data = jc.decode(msg.data) as any;
    const action = msg.subject.split('.')[1];

    if (action === 'create') {
      const order = { id: uuid(), ...data, status: 'pending', createdAt: new Date().toISOString() };
      orders.set(order.id, order);
      msg.respond(jc.encode(order));
      nc.publish('events.order.created', jc.encode(order));
    } else if (action === 'get') {
      const order = orders.get(data.id);
      msg.respond(jc.encode(order || { error: 'Not found' }));
    }
  }
}

main().catch(console.error);
