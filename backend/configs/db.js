const mysql = require('mysql2');

const db = mysql.createConnection({
   host: 'book-rds.c4xqmugwkbat.us-east-1.rds.amazonaws.com',
   port: '3306',
   user: 'admin',
   password: 'Prashanth123',
   database: 'react_node_app'
});

module.exports = db;
