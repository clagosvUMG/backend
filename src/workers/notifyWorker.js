const { Worker } = require('bullmq');
const { redisConnection } = require('../config/redis');
const { logInfo } = require('../utils/logger');

// Worker que escucha la cola
const worker = new Worker('notifications', async (job) => {
  if (job.name === 'ticketCreated') {
    logInfo(`Nuevo ticket creado: ID ${job.data.ticketId} por usuario ${job.data.userId}`);
    // Aquí podrías enviar un correo o notificación
  }
}, { connection: redisConnection });

worker.on('completed', job => logInfo(`Job completado: ${job.id}`));
worker.on('failed', (job, err) => console.error(`Job falló: ${job.id}`, err));
