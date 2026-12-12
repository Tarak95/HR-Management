require('dotenv').config()
const express = require ('express');
const dbConnection = require('./config/dbConnection');
const { registrationController, loginControler, logOutControler } = require('./controlers/authController');
const profileCreatController = require('./controlers/profileCreateController');
const app = express();

app.use(express.json());
dbConnection();



app.post('/registration', registrationController )
app.post('/login', loginControler )
app.post('/logout', logOutControler )

// PROFILE CREATE
app.post('/profilecreate',profileCreatController)

console.log(process.env.PORT)

const port = process.env.PORT ||8000;

app.listen(port, () =>{
    console.log(`Server Runing on port ${port}`);
})