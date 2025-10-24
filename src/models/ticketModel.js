const { poolPromise, sql } = require('../config/db');

async function createTicket({title, description, created_by, priority='media'}) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('title', sql.NVarChar(250), title)
    .input('description', sql.NVarChar(sql.MAX), description)
    .input('created_by', sql.Int, created_by)
    .input('priority', sql.VarChar(20), priority)
    .query(`INSERT INTO dbo.tickets (title, description, created_by, priority) 
            VALUES (@title,@description,@created_by,@priority);
            SELECT SCOPE_IDENTITY() as id;`);
  return result.recordset[0];
}

async function listTicketsByUser(userId) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('userId', sql.Int, userId)
    .query(`SELECT t.*, u.name as created_by_name, a.name as assigned_to_name
            FROM dbo.tickets t
            LEFT JOIN dbo.users u ON t.created_by = u.id
            LEFT JOIN dbo.users a ON t.assigned_to = a.id
            WHERE t.created_by = @userId`);
  return result.recordset;
}

async function listTicketsAssignedTo(userId) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('userId', sql.Int, userId)
    .query(`SELECT t.*, u.name as created_by_name FROM dbo.tickets t
            LEFT JOIN dbo.users u ON t.created_by = u.id
            WHERE t.assigned_to = @userId`);
  return result.recordset;
}

async function getTicketById(id) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT * FROM dbo.tickets WHERE id=@id');
  return result.recordset[0];
}

async function updateTicketStatus(id, to_status, changed_by, comment) {
  const pool = await poolPromise;
  const trx = await pool.request();
  // update ticket
  await trx.input('id', sql.Int, id)
    .input('to_status', sql.VarChar(50), to_status)
    .query('UPDATE dbo.tickets SET status=@to_status, updated_at=SYSDATETIME() WHERE id=@id');

  // insert ticket history
  await trx.input('ticket_id', sql.Int, id)
    .input('from_status', sql.VarChar(50), null)
    .input('to_status', sql.VarChar(50), to_status)
    .input('changed_by', sql.Int, changed_by)
    .input('comment', sql.NVarChar(sql.MAX), comment)
    .query(`INSERT INTO dbo.ticket_history (ticket_id, from_status, to_status, changed_by, comment)
            VALUES (@ticket_id, @from_status, @to_status, @changed_by, @comment)`);
  return true;
}

module.exports = {
  createTicket,
  listTicketsByUser,
  listTicketsAssignedTo,
  getTicketById,
  updateTicketStatus
};
