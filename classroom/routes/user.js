const ex=require("express")
const router=ex.Router()

//index ->user
router.get("/",(req,res)=>{
    res.send("get for user")
})
//show ->user
router.get("/:id",(req,res)=>{
    res.send("get for user id")
})

//post ->users
router.post("/",(req,res)=>{
res.send("post for user")
})
//delete user
router.delete("/:id",(req,res)=>{
    res.send("delete for user id")
})
module.exports =router;