const { rawListeners } = require("./models/login");
const listening=require("./models/listening")
module.exports.isLoggedIn=(req,res,next)=>{  
    //console.l(req)    req object
   // console.log(req.user)
   //console.log(req.path,"..",req.originalUrl)
if (!req.isAuthenticated()) {
    req.session.redirectUrl=req.originalUrl;
console.log("user not logged in");
req.flash("error", "you login first");
return res.redirect("/login");
    }
    next()
} 

//post-login 

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next()
}

//authorization   not permission to Edit & Delete
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let listing=await listening.findById(id)

    if(!listing.owner.equals(res.locals.currentUser._id)){
        req.flash("error","you have not permission to edit")
        return res.redirect(`/listen/${id}`)
    }
    next()
}