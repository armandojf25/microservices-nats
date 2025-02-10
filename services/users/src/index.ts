import { connect, JSONCodec } from 'nats';
import { v4 as uuid } from 'uuid';

const jc = JSONCodec();
const users = new Map<string, any>();

async function main() {
  const nc = await connect({ servers: process.env.NATS_URL || 'nats://localhost:4222' });
  console.log('[Users] Connected to NATS');

  const sub = nc.subscribe('users.*');
  for await (const msg of sub) {
    const data = jc.decode(msg.data) as any;
    const action = msg.subject.split('.')[1];

    if (action === 'create') {
      const user = { id: uuid(), ...data, createdAt: new Date().toISOString() };
      users.set(user.id, user);
      msg.respond(jc.encode(user));
      nc.publish('events.user.created', jc.encode(user));
    } else if (action === 'get') {
      const user = users.get(data.id);
      msg.respond(jc.encode(user || { error: 'Not found' }));
    }
  }
}

main().catch(console.error);
