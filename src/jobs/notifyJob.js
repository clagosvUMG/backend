const { Queue } = require('bullmq');
const { redisConnection } = require('../config/redis');

const notificationQueue = new Queue('notifications', { connection: redisConnection });

// Agregar trabajo a la cola
async function addTicketCreatedJob(data) {
  await notificationQueue.add('ticketCreated', data);
}

module.exports = { addTicketCreatedJob };
