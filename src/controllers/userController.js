import sql from "../config/db.js";

export const getUsers = async (req, res) => {
  try {
    const result = await sql.query`SELECT id, name, email FROM Users`;
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
