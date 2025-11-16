import React, { useState } from "react";
import bmw from "../assets/bmw.jpg";
import tesla from "../assets/tesla.jpg";
import toyota from "../assets/toyota.jpg";
import kia from "../assets/kia.jpg";
import ford from "../assets/ford.jpg";
import audi from "../assets/audi.jpg";
import { Car, MapPin, Users, Cog, Fuel, Star, ArrowRight } from "lucide-react";

// ------- CAR DATA -------
const cars = [
  {
    id: 1,
    name: "Tesla Model 3",
    brand: "tesla",
    year: 2023,
    location: "San Francisco",
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    price: 89,
    rating: 4.8,
    badges: ["Autopilot", "Premium Audio", "+2 more"],
    type: "Electric",
    status: "Available",
    image: tesla,
  },
  {
    id: 2,
    name: "BMW X5",
    brand: "bmw",
    year: 2023,
    location: "New York",
    seats: 7,
    transmission: "Automatic",
    fuel: "Gasoline",
    price: 149,
    rating: 4.7,
    badges: ["Leather Seats", "Navigation", "+2 more"],
    type: "Luxury SUV",
    status: "Available",
    image: bmw,
  },
  {
    id: 3,
    name: "Audi A4",
    brand: "audi",
    year: 2023,
    location: "Los Angeles",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    price: 79,
    rating: 4.6,
    badges: ["Virtual Cockpit", "Heated Seats", "+2 more"],
    type: "Sedan",
    status: "Available",
    image: audi,
  },
  {
    id: 4,
    name: "Toyota Auris",
    brand: "toyota",
    year: 2022,
    location: "Mumbai",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    price: 49,
    rating: 4.4,
    badges: ["Reliable", "Fuel Efficient", "+1 more"],
    type: "Sedan",
    status: "Available",
    image: toyota,
  },
  {
    id: 5,
    name: "Ford Explorer",
    brand: "ford",
    year: 2021,
    location: "Phoenix",
    seats: 7,
    transmission: "Automatic",
    fuel: "Petrol",
    price: 69,
    rating: 4.5,
    badges: ["Spacious", "All-wheel drive"],
    type: "SUV",
    status: "Available",
    image: ford,
  },
  {
    id: 6,
    name: "Kia Sportage",
    brand: "kia",
    year: 2022,
    location: "London",
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    price: 65,
    rating: 4.3,
    badges: ["Hybrid", "Modern Interior"],
    type: "Crossover",
    status: "Available",
    image: kia,
  },
];

const brands = ["all", "tesla", "bmw", "audi", "toyota", "ford", "kia"];

const FeaturedCars = () => {
  const [selectedBrand, setSelectedBrand] = useState("all");

  // Filtering Logic
  const filteredCars =
    selectedBrand === "all"
      ? cars
      : cars.filter((car) => car.brand === selectedBrand);

  return (
    <section className="bg-gray-200 py-0 sm:px-16 px-4">
      <div className="max-w-7xl mx-auto text-center mb-12 head-reveal">
        <h2 className="sm:text-4xl text-3xl font-bold flex justify-center items-center gap-2 py-10">
          <Car className="w-12 h-12 text-blue-500" />
          <span className="text-gray-800">Featured Cars</span>
        </h2>

        <p className="text-gray-600 text-lg py-3 ">
          Discover our handpicked selection of premium vehicles, perfect for any journey.
        </p>

        {/* FILTER BUTTONS */}
        <div className="flex gap-4 justify-center mb-10 mt-5 flex-wrap">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-5 py-2 rounded-full text-sm border ${
                selectedBrand === brand
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* CAR GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-y">
        {filteredCars.map((car) => (
          <div
            key={car.id}
            className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition hover:-translate-y-3"
          >
            <div className="relative">
              <img
                src={car.image}
                alt={car.name}
                className="rounded-md w-full h-52 object-cover"
              />
              <span className="absolute top-2 left-2 bg-white text-xs px-2 py-1 rounded-full">
                {car.type}
              </span>
              <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                {car.status}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">{car.name}</h3>
                <div className="text-yellow-500 flex items-center gap-1">
                  <Star className="w-5 h-5" />
                  {car.rating}
                </div>
              </div>

              <p className="text-sm text-gray-500">{car.year}</p>

              <div className="flex items-center text-sm text-gray-500 my-4 gap-1">
                <MapPin className="w-4 h-4" /> {car.location}
              </div>

              <div className="flex sm:items-center sm:flex-row flex-col sm:gap-10 gap-2 mt-2 text-gray-600 text-sm">
                <span className="inline-flex items-center gap-1">
                  <Users className="w-4 h-4 text-blue-500" /> {car.seats} seats
                </span>
                <span className="inline-flex items-center gap-1">
                  <Cog className="w-4 h-4 text-blue-500" /> {car.transmission}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Fuel className="w-4 h-4 text-blue-500" /> {car.fuel}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mt-3">
                {car.badges.map((badge, i) => (
                  <span
                    key={i}
                    className="bg-gray-50 text-xs px-2 py-1 rounded-full border border-gray-200"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="mt-4">
                <p className="text-lg font-bold text-blue-500">
                  ${car.price}
                  <span className="text-sm font-normal text-gray-500">/day</span>
                </p>
              </div>

              <div className="flex sm:flex-row flex-col mt-4 gap-3">
                <button className="border px-3 py-2 rounded hover:bg-gray-300">
                  View Details
                </button>
                <button className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mx-auto flex items-center justify-center mt-12 bg-blue-500 py-3 px-5 text-white rounded hover:bg-blue-700">
        View All Cars <ArrowRight className="w-5 h-5 ml-2" />
      </button>
    </section>
  );
};

export default FeaturedCars;
