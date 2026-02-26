const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    email:{type:String,required:true},
    password:String,
    name:String,
    age:Number
},{
    versionKey:false
});


const UserModel = mongoose.model("cricuser",userSchema);

module.exports = {
    UserModel
}

