import { MapPin, Info } from "lucide-react"; // Import an Info icon
import { Link } from "react-router";
import { useState, useEffect } from "react";

const FeaturedSpots = () => {
  const [spots, setSpots] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Loading state

  useEffect(() => {
    const fetchSpots = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/spots"); // your backend URL
        const data = await response.json();
        if (Array.isArray(data)) {
          setSpots(data);
        } else {
          console.error("Expected an array, got:", data);
          setSpots([]);
        }
      } catch (err) {
        console.log(err);
        setSpots([]);
      } finally {
        setIsLoading(false); // Done loading
      }
    };
    fetchSpots();
  }, []);


  if (isLoading) {
    return (
      <section className="bg-gray-50 text-[#004C33] py-20 px-8 md:px-16 text-center">
        <p className="text-xl font-semibold">Loading spots...</p>
      </section>
    );
  }

  return (
    <section id="spots" className="bg-gray-50 text-[#004C33] py-20 px-8 md:px-16">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Discover Favorite Campus Spots
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore some of the best locations around the University of South
          Florida — from cozy cafés to open lawns.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {spots.map((spot, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 flex flex-col"
          >
            <img
              src={spot.image_url}
              alt={spot.name}
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">{spot.name}</h3>
            <p className="text-gray-600 flex-grow">{spot.description}</p>
            <div className="mt-4 flex gap-2">
              <a
                href={spot.google_maps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#006747] font-semibold hover:text-[#004C33] transition"
              >
                <MapPin size={18} />
                View on Map
              </a>
              <Link
                to={`/spots/${spot.id}`}
              className="mt-2 bg-[#006747] text-white font-semibold py-2 px-4 rounded hover:bg-[#004C33] transition"
            >
              <Info />
            </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedSpots;
