const ex = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
const port =3000

const app = ex();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "tarun"));

const sessionOption={
    secret:"mysecretString",
    resave:false,
    saveUninitialized:true
}
app.use(session(sessionOption))

app.use(flash());

//recols middleware
app.use((req,res,next)=>{
res.locals.sucessMsg=req.flash("success")
res.locals.errMsg=req.flash("err")
    next();
})

app.get("/register", (req, res) => {
let { name = "anonymous" } = req.query;
req.session.name = name;

if(name==="anonymous"){
  req.flash("err", "user not found");  
}
else{
    req.flash("success", "Flash successful");
}
 res.redirect("/hellow");
});


app.get("/hellow", (req, res) => {

res.render("page.ejs", {name: req.session.name});
});

app.listen(port, () => {
    console.log(`http://localhost:${port}/register`);
});