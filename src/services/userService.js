const { poolPromise } = require('../config/db');

async function getAllUsers() {
  const pool = await poolPromise;
  const result = await pool.request().query('SELECT id,name,email,role,is_active FROM dbo.users');
  return result.recordset;
}

module.exports = { getAllUsers };
