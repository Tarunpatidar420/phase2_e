const ex=require("express")
const router=ex.Router({mergeParams:true})
const listening=require("../models/listening.js")
const wrapAsysc = require("../utils/wrapAsysc.js");// jab parent dir ke andar jate hia
const expressErr=require("../utils/expressErr.js")
const{reviewSchema}=require("../schema.js");
const review = require("../models/review.js");
const { isLoggedIn } = require("../middleware.js");

//review validation middleware

const validatereview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((e) => e.message).join(",");
         console.log(errMsg)
        throw new expressErr(400, errMsg);
    } else {
        next();
    }
};
//review

router.post("/",isLoggedIn,validatereview,wrapAsysc( async (req, res) => {
 let foundListening = await listening.findById(req.params.id);
 let newReview = new review(req.body.review);
newReview.author=req.user._id;
//console.log(newReview)

foundListening.reviews.push(newReview);
await newReview.save();
 await foundListening.save();
console.log("new review saved");
res.redirect(`/listen/${foundListening._id}`);
}));

//delete review
router.delete("/:reviewId",wrapAsysc(async(req,res)=>{
    let{id,reviewId}=req.params;
    await listening.findByIdAndUpdate(id,{$pull:{review:reviewId}})

    await review.findByIdAndDelete(reviewId)
    res.redirect(`/listen/${id}`)
}))
module.exports=router


