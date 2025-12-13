const { Pool } = require("pg");
const pools = {};

function getPool(databaseName) {
  if (!pools[databaseName]) {
    pools[databaseName] = new Pool({
      host: "db",
      port: 5432,
      user: "user123",
      password: "password123",
      database: databaseName,
    });
  }
  return pools[databaseName];
}

module.exports = getPool;
