import mysql from "mysql2";

const pool = mysql.createPool({
  host:"localhost",
  user:"root",
  password:"DIVY2305",
  database:"interview ai db"
});

export default pool.promise();