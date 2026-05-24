const mongoose=require("mongoose")
const {Schema}=mongoose;
const passportLocalMongoose=require("passport-local-mongoose").default

const loginSchema=new Schema({
    email:{
        type:String,
        required:true
    }
})
loginSchema.plugin(passportLocalMongoose)
//(username,password, salt +hash value ) automatic  Create karadega

const login=mongoose.model("login",loginSchema)
module.exports=login