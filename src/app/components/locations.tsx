"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";

const ongoingProjects = [
  "/projects/ongoing1.png",
  "/projects/ongoing2.jpg",
  "/projects/ongoing3.jpg",
  "/projects/ongoing4.jpg",
  "/projects/ongoing5.jpg",
  "/projects/ongoing6.jpg",
  // Add more image paths as needed
];

export default function OurLocations() {
  const [search, setSearch] = useState("");

  const allLocations = [
    "New Delhi",
    "Noida",
    "Lucknow",
    "Indore",
    "Chennai",
    "Varanasi",
    "Mumbai",
    "Rajasthan",
    "Singrauli",
    "Sonbhadra",
    "Prayagraj",
    "Bihar",
    "Jharkhand",
    "Dhanbad",
    "Kolkata",
  ];

  const filtered = allLocations.filter((loc) =>
    loc.toLowerCase().includes(search.toLowerCase())
  );

  

  return (
    <div className="projects-page bg-gradient-to-b from-white to-yellow-50 text-gray-900">
      

      {/* 🔍 Location Search Section */}
      <section className="py-20 text-center bg-yellow-50">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-700 mb-4">
          Our Locations
        </h2>
        <p className="max-w-3xl mx-auto text-gray-700 mb-10">
          We operate across multiple cities delivering world-class infrastructure projects.
        </p>

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-12">
          <input
            type="text"
            placeholder="Search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-2 border-yellow-400 focus:border-yellow-600 rounded-xl px-5 py-3 text-lg outline-none shadow-sm focus:shadow-md transition-all duration-300"
          />
        </div>

        {/* Filtered Locations */}
        <AnimatePresence>
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6"
            >
              {filtered.map((city, i) => (
                <motion.div
                  key={city}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="bg-white border-t-4 border-yellow-600 rounded-2xl py-8 px-6 shadow-md hover:shadow-lg hover:scale-105 transition-all"
                >
                  <div className="flex justify-center mb-4 text-yellow-700">
                    <MapPin size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">{city}</h3>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.p
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-600 text-lg mt-10"
            >
              No locations found for “{search}”.
            </motion.p>
          )}
        </AnimatePresence>
      </section>

      
      {/* 🏗️ Ongoing Projects Horizontal Scroll */}
      <section className="py-20 px-6 bg-yellow-50">
        <h2 className="text-3xl font-bold text-yellow-700 mb-6 text-center">
          Ongoing Projects
        </h2>
        <div className="flex gap-6 overflow-x-auto scrollbar-hide px-4">
          {ongoingProjects.map((img, idx) => (
            <Image
              key={idx}
              src={img}
              alt={`Ongoing Project ${idx + 1}`}
              width={300}
              height={200}
              className="rounded-xl shadow-md flex-shrink-0"
            />
          ))}
        </div>
      </section>

      
    </div>
  );
}
