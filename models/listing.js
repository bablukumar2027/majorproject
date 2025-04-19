   const mongoose = require("mongoose");
   const Review = require("./review.js")
 
// Listing Schema
const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  
  // image: {
  //   // type: String,
  //   // default: "https://unsplash.com/photos/a-blue-building-with-a-window-and-a-roof-5cWJ5FPtGWM",
  //   // set: (v) =>
  //   //   v === ""
  //   //     ? "https://unsplash.com/photos/a-stop-sign-in-front-of-a-tall-building-j_pFS7wQK2Q"
  //   //     : v,
  // },
  image: {
    url: String,
    filename: String,
  },

  price: {
    type: Number,
  },

  location: {
    type: String,
  },

  country: {
    type: String,
  },

  // Correct way to store reviews (as ObjectId references)
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review",
    },
  ],

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

listingSchema.post("findOneAndDelete", async (listing) =>{
  if(listing){
    await Review.deleteMany({_id : {$in: listing.reviews}});

  };
})

// Export Listing model
const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
