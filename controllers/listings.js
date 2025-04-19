const { listingSchema } = require("../schema.js"); // adjust path if different
const Listing = require("../models/listing");
const expresserror = require("../utils/ExpressError"); // Assuming you have this


 //index
 module.exports.index = async (req , res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs" , {allListings});

  };
// new form 
  module.exports.rendernewform = (req,res) => {
    res.render("listings/new.ejs");
    };

    module.exports.showlisting = async(req,res) => {
      let {id} = req.params;
     const listing = await Listing.findById(id)
     .populate({
         path: "reviews",
         populate:{
            path:"author", 
         },
     })
     .populate("owner");
     if(!listing){
         req.flash("error", "Listing you requested for does not exist!");
         res.redirect("/listings");
     }
     console.log(listing);
     res.render("listings/show.ejs" , {listing});
  };

//crreate route

  module.exports.createlisting = async (req,res,next) => {
    let result =  listingSchema.validate(req.body);
    console.log(result);
    if(result.error) {
        throw new expresserror( 400, result.error);
    }
    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    await newListing.save();
    req.flash("success", "New listing created!");
    res.redirect("/listings");
     // console.log(newlisting);
 };

//edit listing 

 module.exports.editlisting =  async(req,res) => {
      let {id} = req.params;
      const listing = await Listing.findById(id);
      if(!listing){
         req.flash("error", "Listing you requested for does not exist!");
         res.redirect("/listings");
     }

     let originalimageurl =  listing.image.url;
   originalimageurl =   originalimageurl.replace("/upload", "/upload/w_250");
      res.render("listings/edit.ejs" , {listing, originalimageurl});
  
  };

//update listing 

  module.exports.updatelisting = async(req,res) => {
    // if(!req.body.listing) {
    //     throw new ExpressError( 400, "send valid data for listing");
    // }
    let {id} = req.params;
    
 let listing =  await  Listing.findByIdAndUpdate(id , {...req.body.listing});
if(typeof req.file !== "undefined"){
 let url = req.file.path;
 let filename = req.file.filename;
 listing.image = {url, filename};
 await listing.save();
}
  req.flash("success", "Listing updeted!");

  res.redirect(`/listings/${id}`);
};

// delete listing 

module.exports.distroylisting =  async(req,res) => {
  let {id} = req.params;
let deletedlisting = await Listing.findByIdAndDelete(id);
console.log(deletedlisting);
req.flash("success", "Listing Deleted!");

res.redirect("/listings");
};



// // const expresserror = require("../utils/ExpressError.js"); // make sure this exists

// //const { listingSchema } = require("../models/listing.js"); // Adjust the path if necessary

// //index
// module.exports.index = async (req , res) => {
//     const allListings = await Listing.find({});
//     res.render("listings/index.ejs" , {allListings});
// };

// // new form
// module.exports.rendernewform = (req,res) => {
//     res.render("listings/new.ejs");
// };

// module.exports.showlisting = async(req,res) => {
//     let {id} = req.params;
//     const listing = await Listing.findById(id)
//     .populate({
//         path: "reviews",
//         populate:{
//             path:"author",
//         },
//     })
//     .populate("owner");
//     if(!listing){
//         req.flash("error", "Listing you requested for does not exist!");
//         res.redirect("/listings");
//     }
//     console.log(listing);
//     res.render("listings/show.ejs" , {listing});
// };

// //create route
// module.exports.createlisting = async (req,res,next) => {
//     const { error } = listingSchema.validate(req.body); // Destructure the error from the validation result
//     if(error) {
//         const msg = error.details.map(el => el.message).join(',');
//         throw new expresserror( 400, msg);
//     }
//     const newListing = new Listing(req.body.listing);
//     console.log(req.user);
//     newListing.owner = req.user._id;
//     await newListing.save();
//     req.flash("success", "New listing created!");
//     res.redirect("/listings");
//      // console.log(newlisting);
// };