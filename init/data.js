const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?..."
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
    geometry: {
      type: "Point",
      coordinates: [-118.7798, 34.0259]
    }
  },
  {
    title: "Modern Apartment in Tokyo",
    description: "Experience the vibrant city life in this modern Tokyo apartment...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1572120360610-d971b9b78842?..."
    },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
    geometry: {
      type: "Point",
      coordinates: [139.6917, 35.6895]
    }
  },
  {
    title: "Rustic Cabin in the Rockies",
    description: "Unplug and unwind in this cozy cabin nestled in the Rocky Mountains...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?..."
    },
    price: 1200,
    location: "Aspen",
    country: "United States",
    geometry: {
      type: "Point",
      coordinates: [-106.8175, 39.1911]
    }
  },
  {
    title: "Romantic Getaway in Paris",
    description: "Fall in love all over again in this enchanting Parisian apartment...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?..."
    },
    price: 1800,
    location: "Paris",
    country: "France",
    geometry: {
      type: "Point",
      coordinates: [2.3522, 48.8566]
    }
  },
  {
    title: "Tranquil Villa in Bali",
    description: "Relax and rejuvenate in this serene Balinese villa surrounded by lush greenery...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?..."
    },
    price: 1600,
    location: "Ubud",
    country: "Indonesia",
    geometry: {
      type: "Point",
      coordinates: [115.2625, -8.5069]
    }
  },
  {
    title: "Ski Chalet in the Alps",
    description: "Hit the slopes and cozy up by the fire in this luxurious Alpine chalet...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1580584126903-c17d4183043b?..."
    },
    price: 2500,
    location: "Chamonix",
    country: "France",
    geometry: {
      type: "Point",
      coordinates: [6.8694, 45.9237]
    }
  },
  {
    title: "Desert Glamping Adventure",
    description: "Experience the magic of the desert in this unique glamping retreat...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?..."
    },
    price: 1400,
    location: "Wadi Rum",
    country: "Jordan",
    geometry: {
      type: "Point",
      coordinates: [35.4194, 29.5766]
    }
  },
  {
    title: "Countryside B&B",
    description: "Enjoy a peaceful stay in this charming countryside bed and breakfast...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?..."
    },
    price: 1100,
    location: "Cotswolds",
    country: "United Kingdom",
    geometry: {
      type: "Point",
      coordinates: [-1.8433, 51.8330]
    }
  },
  {
    title: "City Loft with Skyline View",
    description: "Take in stunning skyline views from this trendy city loft...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?..."
    },
    price: 1900,
    location: "New York",
    country: "United States",
    geometry: {
      type: "Point",
      coordinates: [-74.0060, 40.7128]
    }
  },
  {
    title: "Island Bungalow",
    description: "Unwind in a private bungalow on this tropical island paradise...",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?..."
    },
    price: 1700,
    location: "Phuket",
    country: "Thailand",
    geometry: {
      type: "Point",
      coordinates: [98.3981, 7.8804]
    }
  }
];

  
module.exports = { data: sampleListings };
