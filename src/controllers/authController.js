import sql from "../config/db.js";

export const login = async (req, res) => {
  const { email } = req.body;

  try {
    const result = await sql.query`
      SELECT id, name, email 
      FROM Users 
      WHERE email = ${email}
    `;

    if (result.recordset.length === 0) {
      return res.status(401).json({ message: "Invalid email" });
    }

    res.json({
      message: "Login successful",
      user: result.recordset[0],
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
