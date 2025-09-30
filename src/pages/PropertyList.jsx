import { Link, useLocation } from "react-router-dom";

const properties = [
  {
    id: 1,
    title: "Luxury House in New York",
    type: "house",
    location: "New York",
    price: 500000,
    rent: null,
    category: "sale",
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
    image:
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    title: "Cozy Condo in New York",
    type: "condo",
    location: "New York",
    price: 30000,
    rent: 1500,
    category: "rent",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    title: "Spacious Apartment in New York",
    type: "apartment",
    location: "New York",
    price: 40000,
    rent: 2000,
    category: "rent",
    image:
      "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

export default function PropertyList() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);

  const searchText = params.get("searchText") || "";
  const type = params.get("type") || "";
  const loc = params.get("location") || "";
  const minPrice = params.get("minPrice") || "";
  const maxPrice = params.get("maxPrice") || "";
  const activeTab = params.get("activeTab") || "";
  const show = params.get("show") || "";

  const filtered = properties.filter((item) => {
    const hasAnyFilter =
      searchText || type || loc || minPrice || maxPrice || activeTab || show;

    // If "show=all", always return all records
    if (show === "all") return true;

    // If no filters at all, return everything
    if (!hasAnyFilter) return true;

    // Category filter (only if activeTab is set)
    if (activeTab && item.category !== activeTab) return false;

    const matchesText = item.title
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesType = type ? item.type === type : true;
    const matchesLocation = loc ? item.location === loc : true;

    const priceField = item.category === "sale" ? item.price : item.rent;
    const matchesMin = minPrice ? priceField >= parseInt(minPrice) : true;
    const matchesMax = maxPrice ? priceField <= parseInt(maxPrice) : true;

    return (
      matchesText && matchesType && matchesLocation && matchesMin && matchesMax
    );
  });

  return (
    <div>
      <div className="relative -mt-20">
        {/* Banner Section */}
        <div
          className="bg-gradient-to-b from-red-500 to-red-800 h-[550px] flex flex-col items-center justify-center text-white px-4 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=90&w=1470&auto=format&fit=crop')",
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
                        Properties
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>

            <div className=" inline-flex text-5xl">
              <h1 className="text-center text-white text-5xl font-extrabold mb-2 font-serif pr-1">
                {activeTab === "sale"
                  ? "Choose Your Home for Sale"
                  : "Choose Your Home for Rent"}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 mt-5">
        <div className="max-w-5xl mx-auto px-6 text-center mb-10">
          <div className="relative flex items-center justify-center w-1/3 mb-3 mx-auto">
            <div className="flex-grow border-t border-red-400"></div>
            <span className="flex-shrink mx-4 text-red-500">
              {activeTab === "sale" ? "Homes for Sale" : "Homes for Rent"}
            </span>
            <div className="flex-grow border-t border-red-400"></div>
          </div>
          <h2 className="text-3xl font-semibold text-center mb-3">
            Explore Your Dream Home With Us
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-3xl mx-auto">
            Discover houses, apartments, and condos that match your lifestyle.
          </p>
        </div>

        <div className="my-20">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((p) => (
                <div
                  key={p.id}
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    {/* Left Side Image */}
                    <div className="relative h-64 md:h-auto">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 bg-red-500 text-white text-sm px-3 py-1 rounded-full shadow-md">
                        {p.category === "sale" ? "For Sale" : "For Rent"}
                      </span>
                    </div>
                    {/* Right Side Content */}
                    <div className="flex flex-col justify-between p-6">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-600 transition">
                          {p.title}
                        </h3>
                        <p className="text-gray-600 mt-2">🏠 {p.type}</p>
                        <p className="text-gray-600">📍 {p.location}</p>
                        <p className="text-red-600 font-semibold text-xl mt-4">
                          {p.category === "sale"
                            ? `$${p.price?.toLocaleString()}`
                            : `$${p.rent}/month`}
                        </p>
                      </div>

                      {/* Footer with Button */}
                      <div className="flex items-center justify-between mt-6">
                        <Link
                          to={`/property/${p.id}`}
                          className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-700 transition shadow-md"
                        >
                          View Details
                        </Link>
                        <button className="text-sm text-gray-500 hover:text-red-600 transition inline-flex">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="size-4 my-auto mr-1 text-red-700"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                            />
                          </svg>
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center">No results found</p>
          )}
        </div>
      </div>
    </div>
  );
}
