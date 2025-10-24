const { poolPromise, sql } = require('../config/db');

async function findByEmail(email) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('email', sql.NVarChar(200), email)
    .query('SELECT * FROM dbo.users WHERE email = @email');
  return result.recordset[0];
}

async function createUser({name, email, password_hash, role='cliente'}) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('name', sql.NVarChar(150), name)
    .input('email', sql.NVarChar(200), email)
    .input('password_hash', sql.NVarChar(200), password_hash)
    .input('role', sql.VarChar(20), role)
    .query(`INSERT INTO dbo.users (name,email,password_hash,role) 
            VALUES (@name,@email,@password_hash,@role);
            SELECT SCOPE_IDENTITY() AS id;`);
  return result.recordset[0];
}

async function findById(id) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT id,name,email,role,is_active,created_at FROM dbo.users WHERE id=@id');
  return result.recordset[0];
}

module.exports = {
  findByEmail,
  createUser,
  findById
};
