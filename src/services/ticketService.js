const ticketModel = require('../models/ticketModel');
const { addTicketCreatedJob } = require('../jobs/notifyJob');

async function createTicket(userId, data) {
  const { title, description, priority } = data;
  const ticket = await ticketModel.createTicket({ title, description, created_by: userId, priority });

  // Encola una notificación (BullMQ)
  //await addTicketCreatedJob({ ticketId: ticket.id, title, userId });

  return { message: 'Ticket creado', ticketId: ticket.id };
}

async function getTickets(user) {
  if (user.role === 'cliente') {
    return ticketModel.listTicketsByUser(user.id);
  } else if (user.role === 'tecnico') {
    return ticketModel.listTicketsAssignedTo(user.id);
  } else {
    return ticketModel.listAllTickets();
  }
}

async function updateStatus(ticketId, userId, { status, comment }) {
  await ticketModel.updateTicketStatus(ticketId, status, userId, comment);
  return { message: 'Estado actualizado' };
}

module.exports = { createTicket, getTickets, updateStatus };
