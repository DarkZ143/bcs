"use client";

import { motion } from "framer-motion";
import { Building, Home, Factory, Landmark } from "lucide-react";

export default function Expertise() {
  const expertise = [
    { icon: <Home size={38} />, title: "Residential Construction", desc: "High-quality housing and apartment complexes tailored for modern living." },
    { icon: <Building size={38} />, title: "Commercial Projects", desc: "Office spaces, malls, and business centers designed for efficiency and elegance." },
    { icon: <Factory size={38} />, title: "Industrial Infrastructure", desc: "Heavy-duty structures meeting international safety and durability standards." },
    { icon: <Landmark size={38} />, title: "Urban Development", desc: "Smart city and infrastructure projects that redefine urban landscapes." },
  ];

  return (
    <section className="py-20 bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-yellow-700 mb-10"
        >
          Our Expertise
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {expertise.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-yellow-50 border-t-4 border-yellow-600 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all"
            >
              <div className="text-yellow-600 mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
