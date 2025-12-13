const express = require("express");
const getPool = require("./db");
const cors = require("cors");

const port = 1337;

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

//routes
app.get("/databases", async (req, res) => {
  const pool = getPool("db1");
  try {
    const data = await pool.query(
      "SELECT datname FROM pg_database WHERE datistemplate = false"
    );
    res.json(data.rows);
  } catch (err) {
    console.log(err);
    res.status(500);
  }
});

app.get("/schemas", async (req, res) => {
  const { database } = req.query;

  try {
    const pool = getPool(database);

    const result = await pool.query(`
      SELECT schema_name
      FROM information_schema.schemata
      WHERE schema_name NOT LIKE 'pg_%'
        AND schema_name != 'information_schema'
      ORDER BY schema_name;
    `);
    console.log(result.rows);

    res.json(result.rows.map((r) => r.schema_name));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get("/tables", async (req, res) => {
  const { database, schema } = req.query;

  try {
    const pool = getPool(database);

    const result = await pool.query(
      `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = $1
        AND table_type = 'BASE TABLE'
      ORDER BY table_name;
      `,
      [schema]
    );
    console.log(result.rows);

    res.json(result.rows.map((r) => r.table_name));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/table-preview", async (req, res) => {
  const { database, schema, table } = req.query;

  // simple validation
  if (!/^[a-zA-Z0-9_]+$/.test(schema) || !/^[a-zA-Z0-9_]+$/.test(table)) {
    return res.status(400).json({ error: "Invalid identifier" });
  }

  const pool = getPool(database);

  try {
    const result = await pool.query(
      `SELECT * FROM "${schema}"."${table}" LIMIT 50`
    );

    res.json({
      columns: result.fields.map((f) => f.name),
      rows: result.rows,
    });
    console.log(result.rows);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/", (req, res) => {
  const { name } = req.body;
  res.status(200).send({ message: `YOUR KEYS WERE ${name}` });
});

app.post("/execute", async (req, res) => {
  const { query } = req.body;
  try {
    await pool.query(query);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.listen(port, () => console.log(`Server has started on port: ${port}`));
