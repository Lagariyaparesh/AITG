const mongoose = require("mongoose");
const Package = require("../models/package");

const MONGO_URL = "mongodb://127.0.0.1:27017/aitg";

main()
  .then(() => {
    console.log("connected to DB");
    seedDB();
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const samplePackages = [
  {
    title: "Mesmerizing Somnath & Dwarka Spiritual Tour",
    description: "Embark on a divine journey to two of the most sacred Jyotirlingas. Experience the evening Aarti at Somnath and the architectural marvel of Dwarkadhish Temple. This tour offers a perfect blend of spirituality and serenity along the Arabian Sea coastline.",
    image: {
      url: "https://images.unsplash.com/photo-1590050752117-23a9d7fc20c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      filename: "somnath_dwarka"
    },
    duration: "4 Days, 3 Nights",
    price: 12500,
    category: "Religious",
    itinerary: [
      { day: 1, title: "Arrival in Dwarka", description: "Arrival at Dwarka, Check-in to hotel. Evening visit to Dwarkadhish Temple and Gomti Ghat." },
      { day: 2, title: "Dwarka to Bet Dwarka", description: "Visit Bet Dwarka, Nageshwar Jyotirlinga, and Rukmani Temple. Evening free for local exploration." },
      { day: 3, title: "Dwarka to Somnath", description: "Drive to Somnath. En-route visit Porbandar (Kirti Mandir). Late evening visit to Somnath temple for Light & Sound show." },
      { day: 4, title: "Departure", description: "Early morning Darshan. Visit Triveni Ghat and Bhalka Tirth. Transfer to airport/railway station." }
    ],
    places: ["Dwarka", "Bet Dwarka", "Porbandar", "Somnath"],
    coordinates: { lat: 20.8880, lng: 70.4012 }
  },
  {
    title: "Gir Lion Safari & Wildlife Adventure",
    description: "Witness the majestic Asiatic Lions in their natural habitat. Explore the dense forests of Sasan Gir, home to diverse wildlife including leopards, sambar deer, and over 300 species of birds. An absolute must for nature lovers and photographers.",
    image: {
      url: "https://images.unsplash.com/photo-1547407139-3c921a66005c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      filename: "gir_safari"
    },
    duration: "3 Days, 2 Nights",
    price: 8900,
    category: "Nature",
    itinerary: [
      { day: 1, title: "Arrival at Gir", description: "Arrival at Sasan Gir, check-in to jungle resort. Evening nature walk and bird watching." },
      { day: 2, title: "Lion Safari Day", description: "Early morning Jeep Safari in Gir National Park. Afternoon visit to Gir Interpretation Zone (Devaliya)." },
      { day: 3, title: "Local Culture & Return", description: "Visit local Siddi community village. Afternoon departure." }
    ],
    places: ["Sasan Gir", "Devaliya", "Kamleshwar Dam"],
    coordinates: { lat: 21.1243, lng: 70.6056 }
  },
  {
    title: "Rann of Kutch: White Desert Experience",
    description: "Experience the magic of the endless white salt desert under the moonlight. This tour takes you to the heart of Kutch, where traditional crafts meet surreal landscapes. Visit the Rann Utsav and indulge in authentic Kutchi cuisine.",
    image: {
      url: "https://images.unsplash.com/photo-1626290074637-2fb0d7fd2201?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      filename: "rann_kutch"
    },
    duration: "5 Days, 4 Nights",
    price: 18500,
    category: "Adventure",
    itinerary: [
      { day: 1, title: "Arrival in Bhuj", description: "Explore Bhuj city, Aina Mahal and Prag Mahal. Evening at local market." },
      { day: 2, title: "Bhuj to Dhordo (Tent City)", description: "Transfer to the White Desert. Evening witness the sunset at the Great Rann." },
      { day: 3, title: "Kalo Dungar Visit", description: "Visit the highest point in Kutch, Kalo Dungar (Black Hill) and Gandhi Nu Gam (artisan village)." },
      { day: 4, title: "Mandvi Beach", description: "Day trip to Mandvi Beach and Vijay Vilas Palace. Evening return to Bhuj." },
      { day: 5, title: "Departure", description: "Visit local craft villages before heading to Bhuj airport." }
    ],
    places: ["Bhuj", "Dhordo", "Kalo Dungar", "Mandvi"],
    coordinates: { lat: 23.8343, lng: 69.5100 }
  }
];

const seedDB = async () => {
  await Package.deleteMany({});
  await Package.insertMany(samplePackages);
  console.log("data was initialized");
};
