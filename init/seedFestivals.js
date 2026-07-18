const mongoose = require("mongoose");
const Festival = require("../models/festival.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/aitg";

async function main() {
    await mongoose.connect(MONGO_URL);
}

const seedFestivals = [
    {
        name: "Navratri",
        description: "The world's longest dance festival dedicated to Goddess Durga. Enjoy nine nights of vibrant Garba and Dandiya with colorful attire and energetic music.",
        location: "Gujarat",
        dates: "October",
        image: {
            url: "https://images.unsplash.com/photo-1599408225852-670f5e7f1e62?q=80&w=2070&auto=format&fit=crop",
            filename: "festival-navratri"
        }
    },
    {
        name: "Rann Utsav",
        description: "A cultural extravaganza in the white desert of Kutch. Experience folk music, traditional crafts, and mesmerizing moonlit nights in luxury tents.",
        location: "Kutch, Gujarat",
        dates: "November - February",
        image: {
            url: "https://images.unsplash.com/photo-1623190829337-b91c12746401?q=80&w=2070&auto=format&fit=crop",
            filename: "festival-rann"
        }
    },
    {
        name: "Uttarayan",
        description: "The International Kite Festival where the sky turns into a colorful sea of soaring kites. A unique celebration marking the change of seasons.",
        location: "Gujarat",
        dates: "January 14th",
        image: {
            url: "https://images.unsplash.com/photo-1562215354-20a89759392e?q=80&w=2070&auto=format&fit=crop",
            filename: "festival-kite"
        }
    },
    {
        name: "Janmashtami",
        description: "Celebrate the divine birth of Lord Krishna with rhythmic 'Dahi Handi' rituals and spiritual energy in the holy city of Dwarka.",
        location: "Dwarka, Gujarat",
        dates: "August/September",
        image: {
            url: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?q=80&w=2070&auto=format&fit=crop",
            filename: "festival-krishna"
        }
    },
    {
        name: "Tarnetar Fair",
        description: "A spectacular traditional fair known for its colorful umbrellas, folk ornaments, and matchmaking rituals based on ancient legends.",
        location: "Surendranagar, Gujarat",
        dates: "August/September",
        image: {
            url: "https://images.unsplash.com/photo-1558238211-1405e602492f?q=80&w=2070&auto=format&fit=crop",
            filename: "festival-tarnetar"
        }
    }
];

const seedDB = async () => {
    await Festival.deleteMany({});
    await Festival.insertMany(seedFestivals);
    console.log("data was initialized");
};

main()
    .then(async () => {
        console.log("connected to DB");
        await seedDB();
        mongoose.connection.close();
    })
    .catch((err) => {
        console.log(err);
    });
