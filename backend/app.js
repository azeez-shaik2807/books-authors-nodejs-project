const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const routes = require('./routes');
const cors = require('cors');
const db = require('./configs/db');

const app = express();

app.use(cors());
app.use(bodyParser.json());

db.connect((err) => {
   if (err) {
      console.error('Error connecting to MySQL: ' + err.stack);
      return;
   }
   console.log('Connected to MySQL Database');
});

app.get('/', (req, res) => {
   res.send('Backend is running ✅');
});

app.get('/db-health', (req, res) => {
   db.ping((err) => {
      if (err) {
         return res.status(500).send('DB Not Connected: ' + err.message);
      }
      res.send('DB Connected ✅');
   });
});

app.use('/api', routes);

module.exports = app;
