const ex=require("express")
const session = require("express-session")
const app=ex()
const port =3000


const sessionOption={
    secret:"mysecretString",
    resave:false,
    saveUninitialized:true
}
app.use(session(sessionOption))


app.get("/",(req,res)=>{
    res.send("we are in expressSession")
})
//request count
app.get("/requestCount",(req,res)=>{
 if(req.session.count){
    req.session.count++;
 }
 else{
    req.session.count=1;
 }
  res.send(`requestCount${req.session.count}`)
})

//register
app.get("/register",(req,res)=>{
    let{name="anonyms"}=req.query;
    console.log(req.session)
    req.session.name=name
    console.log(req.session.name)
    res.send(name)
})
//hellow
app.get("/hellow",(req,res)=>{
    res.send(`hello, ${req.session.name}`)
})


app.listen(port,()=>{
    console.log(`http://localhost:${port}`)
})