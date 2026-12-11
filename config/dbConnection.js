const mongoose = require('mongoose');

let dbConnection = () =>{
    mongoose.connect(
    process.env.DB_URL,
)
.then(()=> {
    console.log("Database Cunnected")
});
}

module.exports = dbConnection