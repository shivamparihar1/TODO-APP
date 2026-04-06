const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required:[true, "Password is required"]
    }
},{applyTimestamps:true})

const user = mongoose.model("User", UserSchema);

module.exports = user;