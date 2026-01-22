import sql from "mssql";

const config = {
  user: "myapp_user",
  password: "MyApp@123",
  server: "DESKTOP-5ATS80P",
  database: "MyApp",
  port: 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

export const connectDB = async () => {
  try {
    await sql.connect(config);
    console.log("✅ MSSQL Connected Successfully");
  } catch (error) {
    console.error("❌ DB Connection Failed FULL ERROR:");
    console.error(error);
  }
};

export default sql;
