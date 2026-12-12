require('dotenv').config()
const express = require ('express');
const dbConnection = require('./config/dbConnection');
const { registrationController, logoutControler, loginControler } = require('./controlers/authController');
const app = express();

app.use(express.json());
dbConnection();



app.post('/registration', registrationController )
app.post('/login', loginControler )

console.log(process.env.PORT)

const port = process.env.PORT ||8000;

app.listen(port, () =>{
    console.log(`Server Runing on port ${port}`);
})