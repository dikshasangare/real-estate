// src/pages/Home.jsx
import Typewriter from "../components/Typewriter";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link, useLocation } from "react-router-dom";
import Testimonials from "../components/Testimonials";

export default function Home() {
  const [activeTab, setActiveTab] = useState("sale");

  const [searchText, setSearchText] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const navigate = useNavigate();
  const handleSearch = () => {
    navigate(
      `/properties?searchText=${encodeURIComponent(
        searchText
      )}&type=${type}&location=${encodeURIComponent(
        location
      )}&minPrice=${minPrice}&maxPrice=${maxPrice}&activeTab=${activeTab}`
    );
  };

  const handleViewMore = () => {
    navigate(`/properties?show=all`);
  };

  const products = [
    {
      id: 1,
      image:
        "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg?auto=compress&cs=tinysrgb&w=600",
      oldPrice: "800,000",
      price: "500,000",
      beds: 3,
      baths: 2,
      sqft: "1,878",
      title: "Luxury House in New York",
      category: "sale",
      location: "New York",
    },
    {
      id: 2,
      image:
        "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=600",
      oldPrice: "800,000",
      price: "500,000",
      beds: 3,
      baths: 2,
      sqft: "1,878",
      title: "Modern Apartment in Los Angeles",
      location: "Oakland",
      category: "sale",
    },
    {
      id: 3,
      image:
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
      oldPrice: "800,000",
      price: "500,000",
      beds: 3,
      baths: 2,
      sqft: "1,878",
      title: "Cozy Condo in New York",
      location: "Oakland",
    },
  ];
  return (
    <div>
      {/* Hero Section */}

      <div className="relative -mt-20">
        {/* Banner Section */}
        <div
          className="relative bg-gradient-to-b from-red-500 to-red-800 h-[80vh] sm:h-screen flex flex-col items-center justify-center text-white px-4 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=90&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0')",
          }}
        >
          <div className="absolute inset-0 bg-black/25"></div>

          <div className="relative z-10 text-center px-4 sm:px-8">
            <div className="inline-flex flex-wrap justify-center text-xl sm:text-4xl md:text-5xl font-bold font-serif h-auto sm:h-20">
              <h1 className="text-white font-extrabold mb-2 pr-1">
                Find Your Dream
              </h1>
              <span className="inline-block">
                <Typewriter
                  words={[" home", " plaza", " apartment", " luxury villa"]}
                  className="font-semibold text-white capitalize font-serif"
                />
              </span>
            </div>

            <div className="text-base sm:text-lg md:text-xl mb-8">
              We Have Over Million Properties For You.
            </div>
          </div>
        </div>

        {/* Search Bar Section */}
        <div className="px-4">
          {/* Tab Header */}
          <div className="relative w-full sm:absolute sm:-bottom-10 sm:left-0 mt-10 sm:mt-0">
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
              {["sale", "rent"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold transition text-sm sm:text-base ${
                    activeTab === tab
                      ? "bg-red-500 text-white"
                      : "bg-white text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {tab === "sale" ? "For Sale" : "For Rent"}
                  {activeTab === tab && (
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] sm:border-l-[16px] border-r-[8px] sm:border-r-[16px] border-t-[8px] sm:border-t-[16px] border-transparent border-t-red-500"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div
              className="bg-white border border-gray-300 shadow-xl rounded-2xl mx-auto max-w-full sm:max-w-6xl px-4 sm:px-6 md:px-8 py-6 sm:py-10"
              style={{ boxShadow: "0px 0px 0px 8px rgba(255, 255, 255, 0.2)" }}
            >
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-2">
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder={
                    activeTab === "sale"
                      ? "Search properties for sale..."
                      : "Search properties for rent..."
                  }
                  className="flex-grow p-2 sm:p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base"
                />

                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="p-2 sm:p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-zinc-500 text-sm sm:text-base"
                >
                  <option value="">Property Type</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="condo">Condo</option>
                </select>

                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="p-2 sm:p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-zinc-500 text-sm sm:text-base"
                >
                  <option value="">Location</option>
                  <option>New York</option>
                  <option>Los Angeles</option>
                </select>

                {activeTab === "sale" && (
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Min Price"
                    className="p-2 sm:p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base"
                  />
                )}

                {activeTab === "rent" && (
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Monthly Rent Budget"
                    className="p-2 sm:p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base"
                  />
                )}

                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max Price"
                  className="p-2 sm:p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base"
                />

                <button
                  onClick={handleSearch}
                  className="bg-red-600 cursor-pointer text-white p-2 sm:p-3 justify-center rounded-md hover:bg-red-700 w-full sm:w-auto flex-shrink-0 mt-1 sm:mt-0 inline-flex items-center text-sm sm:text-base"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z"
                    />
                  </svg>
                  <span className="ml-1">Search Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Properties Section */}
      <section
        id="properties"
        className="pt-16 sm:pt-20 pb-16 sm:pb-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="relative flex items-center justify-center w-full sm:w-1/2 md:w-1/3 mb-4 sm:mb-2 mx-auto">
            <div className="flex-grow border-t border-red-400"></div>
            <span className="flex-shrink mx-4 text-sm sm:text-lg md:text-lg text-red-500 text-center">
              Featured Properties
            </span>
            <div className="flex-grow border-t border-red-400"></div>
          </div>

          <h2 className="text-xl sm:text-3xl md:text-3xl font-semibold text-center mb-6 sm:mb-10">
            These are our featured properties
          </h2>

          {/* Properties Grid */}
          <div className="w-full pt-6 sm:pt-5 pb-16 sm:pb-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {products.map((product) => (
                <div key={product.id} className="relative group mb-36 sm:mb-0">
                  {/* Image */}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-56 sm:h-64 md:h-64 lg:h-64 object-cover"
                  />

                  {/* Floating card */}
                  <div className="absolute -bottom-28 sm:-bottom-32 left-3 sm:left-5 right-3 sm:right-5 bg-white px-3 sm:px-4 py-4 sm:py-6 shadow-md group-hover:shadow-xl transition-shadow duration-300 ">
                    {/* Price row */}
                    <div className="flex flex-wrap items-center space-x-2 sm:space-x-3 text-sm sm:text-base">
                      <span className="line-through text-gray-400">
                        {product.oldPrice}
                      </span>
                      <span className="text-black font-bold text-lg">
                        ${product.price}
                      </span>
                      <span className="text-sm text-gray-400">/mo</span>
                    </div>

                    {/* Features row */}
                    <div className="flex flex-wrap items-center text-gray-500 text-sm sm:text-md my-3 sm:my-4 space-x-3 sm:space-x-4">
                      <span className="flex items-center space-x-1">
                        <span>🛏 {product.beds}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <span>🛁 {product.baths}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <span>📐 {product.sqft} sqft</span>
                      </span>
                    </div>

                    {/* Title & Location */}
                    <h3 className="my-2 sm:my-3 font-semibold text-base sm:text-lg text-gray-800">
                      {product.title}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {product.location}
                    </p>

                    {/* Pink corner button */}
                    <div className="absolute bottom-0 right-0 bg-red-400 text-white p-2 sm:p-3 rounded-tl-2xl">
                      <Link to={`/property/${product.id}`}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="w-4 h-4 sm:w-5 sm:h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* View More Button */}
          <div className="flex justify-center mt-0 sm:mt-32">
            <button
              onClick={handleViewMore}
              className="bg-red-600 cursor-pointer text-white py-3 sm:py-4 px-6 sm:px-8 justify-center rounded-full hover:bg-red-800 w-full sm:w-auto flex-shrink-0 mt-2 sm:mt-0 inline-flex items-center text-sm sm:text-base"
            >
              <span className="mr-1">View More</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 sm:w-6 sm:h-6 my-auto"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 10.28a.75.75 0 0 0 0-1.06l-3-3a.75.75 0 1 0-1.06 1.06l1.72 1.72H8.25a.75.75 0 0 0 0 1.5h5.69l-1.72 1.72a.75.75 0 1 0 1.06 1.06l3-3Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative flex items-center justify-center w-full sm:w-1/3 mb-3 mx-auto">
            <div className="flex-grow border-t border-red-400"></div>
            <span className="flex-shrink mx-3 sm:mx-4 text-red-500">
              About Us
            </span>
            <div className="flex-grow border-t border-red-400"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6 sm:mb-10">
            About Our Company To Find Houses
          </h2>
        </div>

        <div className="w-full pt-8 sm:pt-10 pb-8 sm:pb-10 px-4 sm:px-10 md:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
            {/* Image */}
            <div>
              <img
                src="https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                className="w-full h-64 sm:h-80 md:h-[500px] lg:h-[600px] object-cover"
              />
            </div>

            {/* Floating card */}
            <div className="bg-white px-5 sm:px-8 md:px-12 py-8 sm:py-10 md:py-16 md:-ml-16 lg:-ml-28 relative z-10 shadow-md">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-red-700 mb-3 sm:mb-4">
                We Put People First.
              </h2>
              <hr className="w-20 border-2 text-red-600 " />
              <p className="text-gray-600 text-sm sm:text-base mt-3 sm:mt-5 leading-relaxed mb-3 sm:mb-4">
                We are a trusted real estate agency with 10+ years of experience
                connecting buyers with their dream properties. A small river
                named Duden flows by their place and supplies it with the
                necessary regelialia. It is a paradisematic country, in which
                roasted parts of sentences fly into your mouth.
              </p>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                On her way she met a copy. The copy warned the Little Blind
                Text, that where it came from it would have been rewritten a
                thousand times and everything that was left from its origin
                would be the word "and" and the Little Blind Text should turn
                around and return to its own, safe country. But nothing the copy
                said could convince her and so it didn’t take long until a few
                insidious Copy Writers ambushed her, made her drunk with Longe
                and Parole and dragged her into their agency, where they abused
                her for their.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="">
        <div className="pb-10 md:pb-16 bg-gradient-to-b from-red-50 via-white to-red-50">
          <Testimonials />
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 md:py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative flex items-center justify-center w-full sm:w-1/3 mb-3 mx-auto">
            <div className="flex-grow border-t border-red-400"></div>
            <span className="flex-shrink mx-3 sm:mx-4 text-red-500">
              Contact Us
            </span>
            <div className="flex-grow border-t border-red-400"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-semibold text-center mb-6 sm:mb-10">
            Get in Touch
          </h2>

          <div className="flex flex-col md:flex-row items-stretch justify-center pt-6 sm:pt-5 gap-8 md:gap-12">
            <div
              className="card w-full md:w-1/2 h-fit px-4 sm:px-5 md:px-12 py-6 sm:py-8 md:py-5"
              id="form"
            >
              <h2 className="mb-4 text-xl sm:text-2xl md:text-2xl text-start font-bold">
                Ready to Get Started?
              </h2>
              <form id="contactForm">
                <div className="mb-2">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-3 my-2 border rounded-lg"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-3 my-2 border rounded-lg"
                  />
                  <textarea
                    rows="4"
                    placeholder="Your Message"
                    className="w-full p-3 my-2 border rounded-lg"
                  ></textarea>
                </div>
                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-red-800 text-white px-6 py-3 font-xl rounded-md sm:mb-0"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>

            <div className="w-full md:w-1/2 pr-0 md:pr-6">
              <p className="mt-3 mb-6 sm:mb-12 text-base sm:text-lg text-start text-gray-600">
                Class aptent taciti sociosqu ad litora torquent per conubia
                nostra, per inceptos himenaeos. Duis nec ipsum orci. Ut
                scelerisque sagittis ante, ac tincidunt sem venenatis ut.
              </p>
              <ul className="mb-6 md:mb-0 text-start space-y-4">
                {/* Address */}
                <li className="flex items-start">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-red-900 text-gray-50">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
                      <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"></path>
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="mb-1 text-lg font-medium leading-6 text-gray-900">
                      Our Address
                    </h3>
                    <p className="text-gray-600">
                      1230 Maecenas Street Donec Road
                    </p>
                    <p className="text-gray-600">New York, EEUU</p>
                  </div>
                </li>

                {/* Contact */}
                <li className="flex items-start">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-red-900 text-gray-50">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"></path>
                      <path d="M15 7a2 2 0 0 1 2 2"></path>
                      <path d="M15 3a6 6 0 0 1 6 6"></path>
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="mb-1 text-lg font-medium leading-6 text-gray-900">
                      Contact
                    </h3>
                    <p className="text-gray-600">Mobile: +1 (123) 456-7890</p>
                    <p className="text-gray-600">Mail: tailnext@gmail.com</p>
                  </div>
                </li>

                {/* Working Hours */}
                <li className="flex items-start">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-red-900 text-gray-50">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"></path>
                      <path d="M12 7v5l3 3"></path>
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="mb-1 text-lg font-medium leading-6 text-gray-900">
                      Working hours
                    </h3>
                    <p className="text-gray-600">
                      Monday - Friday: 08:00 - 17:00
                    </p>
                    <p className="text-gray-600">
                      Saturday &amp; Sunday: 08:00 - 12:00
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
