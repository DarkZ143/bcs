"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Collaboration() {
  const partners = [
    { name: "Larsen & Toubro", logo: "/collab/img1.jpg" },
    { name: "Tata Projects", logo: "/collab/img2.jpg" },
    { name: "Adani Infra", logo: "/collab/img4.webp" },
    { name: "DLF Ltd.", logo: "/collab/img3.jpg" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-yellow-700 mb-8"
        >
          Our Collaborated Companies
        </motion.h2>

        <p className="text-gray-700 max-w-3xl mx-auto mb-12 text-lg">
          We’re proud to have partnered with leading names in the construction and infrastructure industry, 
          sharing our commitment to innovation, safety, and sustainable development.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 items-center">
          {partners.map((company, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <Image
                src={company.logo}
                alt={company.name}
                width={400}
                height={400}
                className="object-cover grayscale hover:grayscale-0 transition duration-300"
              />
              <p className="mt-3 font-medium text-gray-800">{company.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
