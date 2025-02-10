import { connect, JSONCodec } from 'nats';

const jc = JSONCodec();

async function main() {
  const nc = await connect({ servers: process.env.NATS_URL || 'nats://localhost:4222' });
  console.log('[Notifications] Connected to NATS');

  const sub = nc.subscribe('events.>');
  for await (const msg of sub) {
    const data = jc.decode(msg.data) as any;
    console.log(`[Notification] ${msg.subject}:`, JSON.stringify(data, null, 2));
    // In production: send email, push notification, Slack message, etc.
  }
}

main().catch(console.error);
