require('dotenv').config()
const express = require ('express');
const dbConnection = require('./config/dbConnection');
const { registrationController } = require('./controlers/authController');
const app = express();

app.use(express.json());
dbConnection();



app.post('/registration', registrationController )

console.log(process.env.PORT)

const port = process.env.PORT ||8000;

app.listen(port, () =>{
    console.log(`Server Runing on port ${port}`);
})