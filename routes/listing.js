const ex=require("express")
const router=ex.Router()

const wrapAsysc = require("../utils/wrapAsysc.js");
const expressErr=require("../utils/expressErr.js")// jab parent dir ke andar jate hia
const{listingSchema}=require("../schema.js");
const listening=require("../models/listening.js")
const {isLoggedIn, isOwner}=require("../middleware.js")

//  listingSchema  validation middleware
const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((e) => e.message).join(",");
         console.log(errMsg)
        throw new expressErr(400, errMsg);
    } else {
        next();
    }
};
//created new listing
router.post("/",isLoggedIn,validateListing, wrapAsysc(async (req, res, next) => {
console.log("REQ BODY =", req.body);
 let result = listingSchema.validate(req.body);
 if(result.error){
console.log(result.error.details[0].message);
throw new expressErr(
            400,
            result.error.details[0].message
        );}
const newListen = new listening(req.body.arr);
//console.log(req.user )
newListen.owner=req.user._id;
await newListen.save();
//flash msg 
req.flash("success","new listing created")
console.log("DATA SAVED");
res.redirect("/listen");

}));


router.get("/",async(req,res)=>{
  let alldata=await  listening.find({})
 
  res.render("listing/index.ejs",{alldata})
})
//new route form 

router.get("/new", isLoggedIn,(req, res) => {

 
console.log("logged in user =", req.user);
 res.render("listing/new.ejs");
});
//show route
router.get("/:id",wrapAsysc(async(req,res)=>{
let{id}=req.params;
const showdata=await listening.findById(id).populate("reviews").populate("owner")
//flash msg
if(!showdata){
    req.flash("err","these listing not exist")
     return res.redirect("/listen")
}
//console.log(listening)

res.render("listing/show.ejs",{mydata:showdata})

}))
//edit 

router.get("/:id/edit",isLoggedIn,isOwner,wrapAsysc( async(req,res)=>{
    let {id}=req.params;
    const listendata=await listening.findById(id)
    
    res.render("listing/edit.ejs",{yourdata: listendata})
}))
//update 
router.put("/:id", isLoggedIn,isOwner,validateListing,wrapAsysc( async(req,res)=>{
    if(!req.body.arr){
    throw new expressErr(404,"send valid data")
   }
    let {id}=req.params;
    
   await listening.findByIdAndUpdate(id,{...req.body.arr})
   //flash msg 
req.flash("success","update listing successfully")
   res.redirect(`/listen/${id}`)
}))
//delete list
router.delete("/:id",isLoggedIn,isOwner,wrapAsysc( async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await listening.findByIdAndDelete(id)
    console.log("this is deleted",deletedListing)
    //flash msg 
req.flash("success","delete listing flash successfully")
    res.redirect("/listen")
}))
module.exports=router

