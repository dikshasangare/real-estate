// src/pages/PropertyDetails.jsx
import { useParams, useNavigate } from "react-router-dom";

const properties = [
  {
    id: 1,
    title: "Luxury House in New York",
    type: "house",
    location: "New York",
    price: 500000,
    rent: null,
    category: "sale",
    description:
      "A luxury house with modern design and beautiful views. Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    title: "Modern Apartment in Los Angeles",
    type: "apartment",
    location: "Los Angeles",
    price: 300000,
    rent: null,
    category: "sale",
    description:
      "A modern apartment in the heart of Los Angeles. Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    title: "Cozy Condo in New York",
    type: "condo",
    location: "New York",
    price: null,
    rent: 1500,
    category: "rent",
    description:
      "A cozy condo perfect for small families or couples.Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    title: "Spacious Apartment in New York",
    type: "apartment",
    location: "New York",
    price: null,
    rent: 2000,
    category: "rent",
    description:
      "Spacious apartment with 3 bedrooms and modern facilities.Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((p) => p.id.toString() === id);

  if (!property) {
    return (
      <p className="text-center text-gray-500 mt-10">Property not found.</p>
    );
  }
  const navigate = useNavigate();
  const handleViewMore = () => {
    navigate(`/properties?show=all`);
  };

  return (
    <div>
      {/* Banner Section */}
      <div className="relative -mt-20">
        <div
          className="bg-gradient-to-b from-red-500 to-red-800 h-[550px] flex flex-col items-center justify-center text-white px-4 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=90&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        >
          <div className="absolute inset-0 text-white bg-black/25"></div>
          <div className="relative z-10 text-center my-auto">
            <div className="text-lg md:text-xl mb-5">
              <div className="flex justify-center" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                  <li className="inline-flex items-center">
                    <a
                      href="/"
                      className="inline-flex items-center text-sm font-medium text-white hover:text-red-600"
                    >
                      <svg
                        className="w-3 h-3 me-2.5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                      </svg>
                      Home
                    </a>
                  </li>
                  <li aria-current="page">
                    <button
                      onClick={handleViewMore}
                      className="flex items-center cursor-pointer"
                    >
                      <svg
                        className="rtl:rotate-180 w-3 h-3 text-white mx-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 6 10"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m1 9 4-4-4-4"
                        />
                      </svg>
                      <span className="ms-1 text-sm font-medium text-white md:ms-2">
                        Properties
                      </span>
                    </button>
                  </li>
                  <li aria-current="page">
                    <div className="flex items-center">
                      <svg
                        className="rtl:rotate-180 w-3 h-3 text-white mx-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 6 10"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m1 9 4-4-4-4"
                        />
                      </svg>
                      <span className="ms-1 text-sm font-medium text-white md:ms-2">
                        {property.title}
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>

            <div className=" inline-flex text-5xl">
              <h1 className="text-center text-white text-5xl font-extrabold mb-2 font-serif pr-1">
                {property.category === "sale"
                  ? "Choose Your Home for Sale"
                  : "Choose Your Home for Rent"}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="md:col-span-2 space-y-8">
          {/* Image Gallery */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src={property.image}
              className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg hover:scale-105 transition"
            />
            <img
              src={property.image}
              className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg hover:scale-105 transition"
            />
          </div>

          {/* Property Info */}
          <div className="bg-white p-6 rounded-3xl shadow-xl">
            <h1 className="text-3xl font-bold text-gray-800">
              {property.title}
            </h1>
            <p className="text-gray-600 mt-1">📍 {property.location}</p>
            <p className="text-gray-600">🏠 {property.type}</p>
            <p className="text-red-600 font-bold text-2xl mt-2">
              {property.category === "sale"
                ? `$${property.price?.toLocaleString()}`
                : `$${property.rent}/month`}
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="flex items-center gap-2 bg-red-50 rounded-xl px-4 py-2 font-semibold">
                🛏 3 Beds
              </div>
              <div className="flex items-center gap-2 bg-red-50 rounded-xl px-4 py-2 font-semibold">
                🛁 2 Baths
              </div>
              <div className="flex items-center gap-2 bg-red-50 rounded-xl px-4 py-2 font-semibold">
                📐 1200 sqft
              </div>
            </div>

            {/* Description */}
            <div className="mt-6 text-gray-700">
              <h2 className="text-2xl font-semibold mb-2 border-b pb-1">
                Description
              </h2>
              <p className="text-gray-600">{property.description}</p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8 md:sticky md:top-20">
          {/* Schedule Tour */}
          <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition">
            <div className="p-6 text-white font-bold text-xl">
              Schedule a Tour
            </div>
            <form className="p-6 space-y-4 bg-white rounded-b-3xl">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-red-400"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-red-400"
              />
              <input
                type="date"
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-red-400"
              />
              <button className="w-full bg-red-500 text-white font-bold py-2 rounded-xl hover:bg-red-600 transition transform hover:-translate-y-1">
                Book Tour
              </button>
            </form>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-3xl shadow-xl p-6 hover:shadow-2xl transition">
            <h2 className="text-2xl font-bold mb-4 border-b pb-2">Reviews</h2>
            <div className="space-y-4">
              {["John Doe", "Jane Smith"].map((name, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl shadow hover:shadow-lg transition"
                >
                  <img
                    src={`https://randomuser.me/api/portraits/men/${
                      idx + 30
                    }.jpg`}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{name}</p>
                    <div className="flex gap-1 text-yellow-400">⭐⭐⭐⭐⭐</div>
                    <p className="text-gray-600 text-sm">
                      Great location and very clean!
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Agent */}
          <div className="bg-white rounded-3xl shadow-xl p-6 hover:shadow-2xl transition">
            <h2 className="text-2xl font-bold mb-4 border-b pb-2">
              Agent Info
            </h2>
            <div className="flex flex-col items-center gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="w-20 h-20 rounded-full object-cover shadow-lg"
              />
              <p className="font-semibold text-lg">Michael Realtor</p>
              <p className="text-gray-600">+1 (123) 456-7890</p>
              <div className="flex gap-4 mt-2">
                <button className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition">
                  Call
                </button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition">
                  Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-5xl mx-auto px-6 py-10">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-96 object-cover rounded-xl shadow-lg mb-6"
        />

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {property.title}
        </h1>
        <p className="text-gray-600 mb-2">📍 {property.location}</p>
        <p className="text-gray-600 mb-2">🏠 {property.type}</p>

        <p className="text-red-600 font-extrabold text-2xl mb-6">
          {property.category === "sale"
            ? `$${property.price?.toLocaleString()}`
            : `$${property.rent}/month`}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-700 mb-6">
          <p>🛏 3 Beds</p>
          <p>🛁 2 Baths</p>
          <p>📐 1200 sqft</p>
        </div>

        <div className="mt-6 text-gray-700 leading-relaxed">
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p>{property.description}</p>
        </div>
      </div>
    </div>
  );
}
