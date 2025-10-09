// src/pages/PropertyDetails.jsx
import { useParams, useNavigate } from "react-router-dom";
import React, { useState } from "react";

const properties = [
  {
    id: 1,
    title: "Luxury House in New York",
    type: "house",
    location: "New York",
    price: 500000,
    rent: null,
    category: "sale",
    beds: 3,
    baths: 2,
    sqft: "1,878",
    description:
      "A luxury house with modern design and beautiful views. Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    title: "Modern Apartment in Los Angeles",
    type: "apartment",
    location: "Los Angeles",
    price: 300000,
    rent: null,
    category: "sale",
    beds: 3,
    baths: 2,
    sqft: "1,878",
    description:
      "A modern apartment in the heart of Los Angeles. Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    title: "Cozy Condo in New York",
    type: "condo",
    location: "New York",
    price: null,
    rent: 1500,
    beds: 3,
    baths: 2,
    sqft: "1,878",
    category: "rent",
    description:
      "A cozy condo perfect for small families or couples.Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    title: "Spacious Apartment in New York",
    type: "apartment",
    location: "New York",
    price: null,
    rent: 2000,
    beds: 3,
    baths: 2,
    sqft: "1,878",
    category: "rent",
    description:
      "Spacious apartment with 3 bedrooms and modern facilities.Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.",
    image:
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600",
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

  const today = new Date();
  const formattedDate = today.toISOString().split("T")[0];

  // Get current time in HH:MM format
  const formattedTime = today.toTimeString().slice(0, 5);

  const [date, setDate] = useState(formattedDate);
  const [time, setTime] = useState(formattedTime);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      date,
      time,
      adults,
      children,
    };

    console.log("Form Submitted:", formData);
    alert(`Booking Details:
    Date: ${date}
    Time: ${time}
    Adults: ${adults}
    Children: ${children}`);
  };

  return (
    <div>
      {/* Banner Section */}
      <div className="relative -mt-20">
        <div
          className="bg-gradient-to-b from-red-500 to-red-800 h-[450px] sm:h-[500px] md:h-[550px] flex flex-col items-center justify-center text-white px-4 sm:px-6 md:px-10 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=90&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0')",
          }}
        >
          <div className="absolute inset-0 text-white bg-black/25"></div>
          <div className="relative z-10 text-center my-auto px-2 sm:px-4">
            {/* Breadcrumb */}
            <div className="text-base sm:text-lg md:text-xl mb-5">
              <div className="flex justify-center" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse flex-wrap justify-center">
                  <li className="inline-flex items-center">
                    <a
                      href="/"
                      className="inline-flex items-center text-sm sm:text-base font-medium text-white hover:text-red-300 transition-colors"
                    >
                      <svg
                        className="w-3 h-3 sm:w-4 sm:h-4 me-2.5"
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
                        className="rtl:rotate-180 w-3 h-3 sm:w-4 sm:h-4 text-white mx-1"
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
                      <span className="ms-1 text-sm sm:text-base font-medium text-white md:ms-2">
                        Properties
                      </span>
                    </button>
                  </li>

                  <li aria-current="page">
                    <div className="flex items-center">
                      <svg
                        className="rtl:rotate-180 w-3 h-3 sm:w-4 sm:h-4 text-white mx-1"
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
                      <span className="ms-1 text-sm sm:text-base font-medium text-white md:ms-2 break-words text-center">
                        {property.title}
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>

            {/* Title */}
            <div className="inline-flex text-3xl sm:text-4xl md:text-5xl">
              <h1 className="text-center text-white font-extrabold mb-2 font-serif leading-tight px-2">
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
          <div className="grid sm:grid-cols-4 grid-cols-1 gap-2">
            <div className="sm:col-span-3">
              <div className="md:inline-flex">
                <h1 className="text-xl md:text-3xl font-bold text-gray-800">
                  {property.title}
                </h1>
                <div className="my-5 md:my-auto mx-0 md:mx-4">
                  <span className="bg-red-500  text-white text-xs md:text-sm py-2 px-5 rounded-full">
                    {property.category === "sale" ? "For Sale" : "For Rent"}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-gray-600 inline-flex text-sm md:text-lg my-2 capitalize">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    class="size-5 my-auto mr-2"
                  >
                    <path d="M8.543 2.232a.75.75 0 0 0-1.085 0l-5.25 5.5A.75.75 0 0 0 2.75 9H4v4a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1a1 1 0 1 1 2 0v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V9h1.25a.75.75 0 0 0 .543-1.268l-5.25-5.5Z" />
                  </svg>
                  {property.type}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm md:text-lg mt-1 inline-flex">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    class="size-5 my-auto mr-2"
                  >
                    <path
                      fill-rule="evenodd"
                      d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  {property.location}
                </p>
              </div>
            </div>
            <div className="md:text-end">
              <p className="text-red-600 font-bold text-lg md:text-2xl mt-2">
                {property.category === "sale"
                  ? `$${property.price?.toLocaleString()}`
                  : `$${property.rent}/month`}
              </p>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 gap-4 mt-10">
            <img
              src={property.image}
              className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg hover:scale-105 transition"
            />
          </div>

          {/* Property Info */}
          <div className="bg-white p-4 md:p-6 rounded-3xl shadow-xl border border-gray-200">
            <div class="flex items-center space-x-3 mb-5 md:mb-10">
              <div class="w-0.5 h-12 bg-red-700"></div>
              <div class="md:ml-1 md:mr-4 text-start tracking-widest">
                <h3 class="capitalize text-red-700 font-bold text-xl sm:text-2xl md:text-2xl lg:text-2xl">
                  Property Details
                </h3>
              </div>
              <div class="flex-1 border-t border-red-400"></div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="flex items-center gap-2 bg-red-50 rounded-xl px-4 py-2 font-semibold">
                🛏 {property.beds} Beds
              </div>
              <div className="flex items-center gap-2 bg-red-50 rounded-xl px-4 py-2 font-semibold">
                🛁 {property.baths} Baths
              </div>
              <div className="flex items-center gap-2 bg-red-50 rounded-xl px-4 py-2 font-semibold">
                📐 {property.sqft} sqft
              </div>
            </div>
          </div>

          <div className="bg-white p-4 md:p-6 rounded-3xl shadow-xl border border-gray-200">
            {/* Description */}
            <div className=" text-gray-700">
              <div class="flex items-center space-x-3 mb-5 md:mb-10">
                <div class="w-0.5 h-12 bg-red-700"></div>
                <div class="md:ml-1 md:mr-4 text-start tracking-widest">
                  <h3 class="capitalize text-red-700 font-bold text-xl sm:text-2xl md:text-2xl lg:text-2xl">
                    Description
                  </h3>
                </div>
                <div class="flex-1 border-t border-red-400"></div>
              </div>
              <p className="text-gray-600 text-sm md:text-lg">
                {property.description}
              </p>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-3xl shadow-xl p-5 md:p-6 border border-gray-200">
            <div class="flex items-center space-x-3 mb-10">
              <div class="w-0.5 h-12 bg-red-700"></div>
              <div class="md:ml-1 md:mr-4 text-start tracking-widest">
                <h3 class="capitalize text-red-700 font-bold text-xl sm:text-2xl md:text-2xl lg:text-2xl">
                  Reviews
                </h3>
              </div>
              <div class="flex-1 border-t border-red-400"></div>
            </div>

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
        </div>

        {/* Right Column */}
        <div className="space-y-8 md:sticky md:top-20">
          {/* Schedule Tour */}
          <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition">
            <div className="p-6 text-white font-bold text-xl">
              Schedule a Tour
            </div>
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4 bg-white rounded-b-3xl shadow-lg max-w-md mx-auto"
            >
              {/* Date */}
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-400 rounded focus:ring-2 focus:ring-red-400"
                required
              />

              {/* Time */}
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-2 border border-gray-400 rounded focus:ring-2 focus:ring-red-400"
                required
              />

              {/* Adults */}
              <div className="px-4 ">
                <label className="font-medium">Adults</label>
                <div className="flex items-center space-x-7 my-5">
                  <button
                    type="button"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="p-2 bg-red-400 text-lg rounded text-white hover:bg-red-700"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      class="size-5"
                    >
                      <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
                    </svg>
                  </button>
                  <span>{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults(adults + 1)}
                    className="p-2 bg-red-400 text-lg rounded text-white hover:bg-red-700"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      class="size-5"
                    >
                      <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="px-4">
                <label className="font-medium">Children</label>
                <div className="flex items-center space-x-7 my-5">
                  <button
                    type="button"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="p-2 bg-red-400 text-lg rounded text-white hover:bg-red-700"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      class="size-5"
                    >
                      <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
                    </svg>
                  </button>
                  <span>{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren(children + 1)}
                    className="p-2 bg-red-400 text-lg rounded text-white hover:bg-red-700"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      class="size-5"
                    >
                      <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="border border-gray-200"></div>
              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-red-500 text-white font-bold py-2 rounded-xl hover:bg-red-600 transition transform hover:-translate-y-1"
              >
                Book Tour
              </button>
            </form>
          </div>

          {/* Agent */}
          <div className="bg-white rounded-3xl shadow-xl p-5 md:p-6 hover:shadow-2xl transition border border-gray-200">
            <div class="flex items-center space-x-3 mb-5 md:mb-10">
              <div class="w-0.5 h-12 bg-red-700"></div>
              <div class="md:ml-1 md:mr-4 text-start tracking-widest">
                <h3 class="capitalize text-red-700 font-bold text-xl sm:text-2xl md:text-2xl lg:text-2xl">
                  Agent Info
                </h3>
              </div>
              <div class="flex-1 border-t border-red-400"></div>
            </div>

            <div className="flex flex-row items-center gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="w-20 h-20 rounded-full object-cover shadow-lg"
              />
              <div>
                <p className="font-semibold text-xl">Michael Realtor</p>
                <p className="font-normal text-sm">Agent of Property</p>
              </div>
            </div>
            <div className="p-5">
              <div>
                <p className="text-gray-600 inline-flex text-lg my-2 capitalize">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    class="size-5 my-auto mr-5"
                  >
                    <path
                      fill-rule="evenodd"
                      d="m7.539 14.841.003.003.002.002a.755.755 0 0 0 .912 0l.002-.002.003-.003.012-.009a5.57 5.57 0 0 0 .19-.153 15.588 15.588 0 0 0 2.046-2.082c1.101-1.362 2.291-3.342 2.291-5.597A5 5 0 0 0 3 7c0 2.255 1.19 4.235 2.292 5.597a15.591 15.591 0 0 0 2.046 2.082 8.916 8.916 0 0 0 .189.153l.012.01ZM8 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  302 Av Park, New York
                </p>
              </div>
              <div>
                <p className="text-gray-600 inline-flex text-lg my-2 capitalize">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    class="size-5 my-auto mr-5"
                  >
                    <path
                      fill-rule="evenodd"
                      d="m3.855 7.286 1.067-.534a1 1 0 0 0 .542-1.046l-.44-2.858A1 1 0 0 0 4.036 2H3a1 1 0 0 0-1 1v2c0 .709.082 1.4.238 2.062a9.012 9.012 0 0 0 6.7 6.7A9.024 9.024 0 0 0 11 14h2a1 1 0 0 0 1-1v-1.036a1 1 0 0 0-.848-.988l-2.858-.44a1 1 0 0 0-1.046.542l-.534 1.067a7.52 7.52 0 0 1-4.86-4.859Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  (234) 0200 17813
                </p>
              </div>
              <div>
                <p className="text-gray-600 inline-flex text-lg my-2 capitalize">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    class="size-5 my-auto mr-5"
                  >
                    <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                    <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
                  </svg>
                  lisa@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
