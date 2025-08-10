const mongoose = require("mongoose")

mongoose.connect("")
    .then(() => {
        console.log("mongodb connected");
    })
    .catch(() => {
        console.log("not connected");
    })


const LogInSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
})

const collection = new mongoose.model("collection", LogInSchema)

module.exports = collection