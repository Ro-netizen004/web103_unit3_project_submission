import { pool } from "./database.js";

// Your spots data
const spots = [
  {
    name: "USF Library",
    description: "Perfect for relaxing and studying.",
    image_url:
      "https://lib.usf.edu/wp-content/uploads/2025/03/20171020-ucm-library-30-md-1.jpg",
    location: "Library Lawn",
    google_maps: "https://www.google.com/maps/search/?api=1&query=USF+Library",
    hours: "Open 24 hours",
    category: "Study / Relaxation",
    rating: 4.8,
    contact: "library@usf.edu",
  },
  {
    name: "Marshall Student Center",
    description:
      "A central hub for food, events, and meeting friends between classes.",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaF320zNKeSGT1BdbJAicrV5js0aaLSXebUQ&s",
    location: "Marshall Student Center",
    google_maps:
      "https://www.google.com/maps/search/?api=1&query=Marshall+Student+Center+USF",
    hours: "7:00 AM - 10:00 PM",
    category: "Food / Events",
    rating: 4.6,
    contact: "msc@usf.edu",
  },
  {
    name: "SubWay by Cooper Hall",
    description:
      "Grab a sub before class or use the comfy seating for a study session.",
    image_url:
      "https://intlstudentplacement.wordpress.com/wp-content/uploads/2009/04/usf_sign.jpg?w=1400",
    location: "Cooper Hall",
    google_maps:
      "https://www.google.com/maps/search/?api=1&query=Subway+Cooper+Hall+USF",
    hours: "6:30 AM - 9:00 PM",
    category: "Fast food / Study",
    rating: 4.5,
    contact: "subway@usf.edu",
  },
  {
    name: "Rec Center",
    description:
      "Stay active with state-of-the-art gym facilities, courts, and classes.",
    image_url:
      "https://www.usf.edu/student-affairs/campus-rec/images/memberships/the-rec-photo.png",
    location: "Rec Center",
    google_maps: "https://www.google.com/maps/search/?api=1&query=USF+Rec+Center",
    hours: "5:00 AM - 11:00 PM",
    category: "Fitness / Recreation",
    rating: 4.7,
    contact: "reccenter@usf.edu",
  },
  {
    name: "Castor Beach",
    description:
      "A peaceful beach spot surrounded by greenery and sand, with beach chairs.",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPlPlTIBdy6EKEWx3ZgpptGYm7_rbPWn_WvQ&s",
    location: "Castor Beach",
    google_maps: "https://www.google.com/maps/search/?api=1&query=Castor+Beach+USF",
    hours: "Open 24 hours",
    category: "Relaxation",
    rating: 4.4,
    contact: "castorbeach@usf.edu",
  },
  {
    name: "The Bull Fountain",
    description:
      "Iconic USF landmark — a must-see photo spot and student favorite.",
    image_url:
      "https://images.fineartamerica.com/images-medium-large-5/usf-bulls-fountain-karl-greeson.jpg",
    location: "The Bull Fountain",
    google_maps: "https://www.google.com/maps/search/?api=1&query=Bull+Fountain+USF",
    hours: "Open 24 hours",
    category: "Landmark / Sightseeing",
    rating: 4.9,
    contact: "info@usf.edu",
  },
];

async function seedSpots() {
  try {
    for (const spot of spots) {
      await pool.query(
        `
        INSERT INTO spots (name, description, image_url, location, google_maps, hours, category, rating, contact)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      `,
        [
          spot.name,
          spot.description,
          spot.image_url,
          spot.location,
          spot.google_maps,
          spot.hours,
          spot.category,
          spot.rating,
          spot.contact,
        ]
      );
    }

    console.log("All spots seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Error seeding spots:", err);
    process.exit(1);
  }
}

seedSpots();
