import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "sales_dashboard",
});

export const connectDB = async () => {
  try {
    await db.execute("select * from product");
    console.log("db connected successfully");
  } catch (error) {
    console.log("error", error);
  }
};

export default db;
