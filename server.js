const express = require('express');
require('dotenv').config();
require('./database/database');

const mongoose = require('mongoose');
const PORT = process.env.PORT || 6020;
const PlayerRoute = require('./router/player');
const db = process.env.DATABASE_URI;

const app = express();
app.use(express.json());
app.use(PlayerRoute);

mongoose.connect(db).then(()=>{
    console.log(`Successfully connected to database`);

    app.listen(PORT,()=>{
    console.log(`Server is runnng o port: ${PORT}`);
     });

}) .catch((error) => {
  console.log(`cannot connect to database because: ${error.message}`);
})

