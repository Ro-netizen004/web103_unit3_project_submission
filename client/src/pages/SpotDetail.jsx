import { MapPin } from "lucide-react";
import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";

const SpotDetail = () => {
  const { id } = useParams();
  const [spot, setSpot] = useState(null);
  const [relatedSpots, setRelatedSpots] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSpot = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/spots/${id}`);
        const data = await response.json();
        setSpot(data.spot);
        setRelatedSpots(data.relatedSpots || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSpot();
  }, [id]);

  if (isLoading)
    return (
      <p className="text-center mt-16 text-xl font-semibold text-gray-500">
        Loading spot details...
      </p>
    );
  if (!spot)
    return (
      <p className="text-center mt-16 text-xl font-semibold text-red-500">
        Spot not found.
      </p>
    );

  return (
    <section className="max-w-5xl mx-auto p-8">
      <div className="bg-white rounded-3xl shadow-lg p-6 md:p-10 mb-12">
        <h1 className="text-4xl font-bold mb-6 text-[#004C33]">{spot.name}</h1>
        <img
          src={spot.image_url}
          alt={spot.name}
          className="w-full h-72 md:h-96 object-cover rounded-2xl mb-6 shadow-inner"
        />
        <p className="mb-4 text-gray-700 text-lg">{spot.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-gray-600">
          <p>
            <strong className="text-gray-800">Location:</strong> {spot.location}
          </p>
          <p>
            <strong className="text-gray-800">Category:</strong> {spot.category}
          </p>
          <p>
            <strong className="text-gray-800">Hours:</strong> {spot.hours}
          </p>
          <p>
            <strong className="text-gray-800">Contact:</strong> {spot.contact}
          </p>
        </div>
        <a
          href={spot.google_maps}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-white bg-[#006747] hover:bg-[#004C33] px-5 py-3 rounded-xl font-semibold transition"
        >
          <MapPin size={20} /> View on Map
        </a>
      </div>

      {relatedSpots.length > 0 && (
        <div className="mt-8">
          <h2 className="text-3xl font-bold mb-6 text-[#004C33]">
            Related Spots
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedSpots.map((related) => (
              <Link
                key={related.id}
                to={`/spots/${related.id}`}
                className="bg-white rounded-2xl p-4 hover:shadow-xl transition transform hover:-translate-y-1 flex flex-col"
              >
                <img
                  src={related.image_url}
                  alt={related.name}
                  className="w-full h-44 md:h-48 object-cover rounded-xl mb-3 shadow-sm"
                />
                <h3 className="font-semibold text-lg mb-1 text-[#004C33]">
                  {related.name}
                </h3>
                <p className="text-gray-500 text-sm">{related.category}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default SpotDetail;
