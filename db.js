import mysql from "mysql2";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "myapp"
});

db.connect(err => {
    if (err) {
        console.log("Connection failed:", err);
    } else {
        console.log("Connected successfully");
    }
});

export default db;