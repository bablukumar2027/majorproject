const { listingSchema } = require("../schema.js"); // adjust path if different
const Listing = require("../models/listing");
const mbxgeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient =mbxgeocoding({ accessToken: mapToken });


// index
 module.exports.index = async (req , res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs" , {allListings});

  };

    // filter by category
module.exports.filterByCategory = async (req, res) => {
  const categoryParam = req.params.category;
  const formattedCategory = categoryParam.replace(/-/g, ' '); // e.g., "iconic-cities" → "Iconic Cities"

  try {
    const listings = await Listing.find({
      category: new RegExp(`^${formattedCategory}$`, 'i') // case-insensitive
    });
    res.render("listings/index.ejs", {
      allListings: listings,
      selectedCategory: formattedCategory
    });
  } catch (err) {
    console.error("Error filtering listings by category:", err);
    res.status(500).send("Internal Server Error");
  }
};

// new form 
  module.exports.rendernewform = (req,res) => {
    res.render("listings/new.ejs");
    };
//show roue controllers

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

    let response =  await geocodingClient
   .forwardGeocode({
      query: req.body.listing.location,
      limit: 1
    })
      .send()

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

    newListing.geometry = response.body.features[0].geometry;
    let savedlisting = await newListing.save();
    console.log(savedlisting);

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