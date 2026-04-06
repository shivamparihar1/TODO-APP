const mongoose = require("mongoose")

const TodoSchema = new mongoose.Schema({
    title:{
        type: String, 
        required: true,
    },
    description:{
        type: String,
        required: true,
    },
    
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
},
{
    timestamps:true,
})

const todo = mongoose.model("Todo", TodoSchema);
module.exports = todo;
