const mysql = require("mysql2");

// Copy this file to db.js and enter your local MySQL connection settings.
// db.js is excluded from Git. Do not put real credentials in this example.
const db = mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: "YOUR_MYSQL_USER",
    password: "YOUR_MYSQL_PASSWORD",
    database: "mydbproject",
    dateStrings: true
});

db.connect((err) => {
    if (err) {
        console.error("DB 연결 실패:", err.code);
    } else {
        console.log("DB 연결 성공");
    }
});

module.exports = db;
