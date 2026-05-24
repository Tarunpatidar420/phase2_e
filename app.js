const ex=require("express")
const app=ex()
const port =3000;
const path=require("path")
const mongoose=require("mongoose")
const dns=require("dns")
dns.setServers(["8.8.8.8","1.1.1.1"])

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
app.use(ex.static(path.join(__dirname,"/public/css")))
app.use(ex.static(path.join(__dirname,"/public")))
app.use(ex.urlencoded({ extended: true }));
app.use(ex.json());
const methodOverride=require("method-override")
app.use(methodOverride("_method"))
const ejsMate=require("ejs-mate");
//express -sesssion
const session=require("express-session")
const flash=require("connect-flash")
const passport=require("passport")
const LocalStrategy=require("passport-local")
const login=require("./models/login.js")

app.engine("ejs",ejsMate)

const { wrap } = require("module");
const expressErr=require("./utils/expressErr.js")

// listing routes
const listingRoutes=require("./routes/listing.js")
//review route
const reviewRoutes=require("./routes/review.js");
const { serialize } = require("v8");

//signup
const signupRoutes=require("./routes/signup.js")

//express session
const sessionOption={
    secret:"mysecretString",
    resave:false,
    saveUninitialized:false,

    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true
    }
}
app.use(session(sessionOption))
app.use(flash())


app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy(login.authenticate()))
passport.serializeUser(login.serializeUser())
passport.deserializeUser(login.deserializeUser())

// res.locals  middleware p.
app.use((req,res,next)=>{
    res.locals.sucessMsg=req.flash("success")
    res.locals.errMsg=req.flash("error")
    res.locals.currentUser=req.user;
    next();
})
//demo user login
app.get("/demouser",async(req,res)=>{
    let fakeUser=new login({
        email:"tarun@gmail.com",
        username:"tarun"
    })
    let registerUser= await login.register(fakeUser,"password")
    res.send(registerUser)
})

main()
.then(()=>{
    console.log("connection successfull")
})
.catch((err)=>{
    console.log(err)
})
async function main() {
    mongoose.connect("mongodb://127.0.0.1:27017/part_a")
    
}
// listing routes
app.use("/listen",listingRoutes)
//review routes
app.use("/listen/:id/review",reviewRoutes)
//signup
app.use("/",signupRoutes)




app.all("/{*any}",(req,res,next)=>{
    next(new expressErr(404,"page not found"))
})
//custum err middleware
app.use((err,req,res,next)=>{
let {statusCode=500,message="Something went wrong"} = err;
res.status(statusCode);
res.render("err.ejs",{err});
});

app.listen(port,()=>{
    console.log(`http://localhost:${port}/listen`)
    })