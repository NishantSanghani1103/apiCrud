const mongoose = require("mongoose")
const adminSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: Number,
        unique: true,
        required: true
    }
})
const adminModel = mongoose.model("enquiry", adminSchema)
module.exports = { adminModel }