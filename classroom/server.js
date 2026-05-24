const ex=require("express")
const app=ex()
const port =3000
const user=require("./routes/user.js")
const post=require("./routes/post.js")




app.get("/",(req,res)=>{
    res.send("i am a root")
})
//user route
app.use("/user",user)
//post route
app.use("/post",post)
//connect -flash middleware 




app.listen(port,()=>{
    console.log(`http://localhost:${port}`)
})