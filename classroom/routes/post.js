const ex=require("express")
const router=ex.Router()

//index ->post
router.get("/",(req,res)=>{
    res.send("get for post")
})
//show ->post
router.get("/:id",(req,res)=>{
    res.send("get for post id")
})

//post
router.post("/",(req,res)=>{
res.send("post for post")
})
//delete post
router.delete("/:id",(req,res)=>{
    res.send("delete for post id")
})
module.exports =router;