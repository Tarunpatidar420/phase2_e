const ex=require("express")
const app=ex()
const port =3000

const cookieParser=require("cookie-parser")

app.use(cookieParser("secreatedCode"))

// send cookie
app.get("/sendCookies",(req,res)=>{
    res.cookie("greet","hellow")
    res.cookie("madein","india")

    res.send("Cookies Sent")
})

// read cookie
app.get("/readCookies",(req,res)=>{
    console.log(req.cookies)
    res.send(req.cookies)
})
//send signed cookie
app.get("/sendSignedCookie",(req,res)=>{
    res.cookie("color","red",{signed:true})
    res.send("we are send signed cookie")
})
//verify the signed cookie
app.get("/verify",(req,res)=>{
    res.send(req.signedCookies)
})

app.listen(port,()=>{
    console.log(`http://localhost:${port}/sendCookies`)
})