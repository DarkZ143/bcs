"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FlaskConical, Cpu, Leaf } from "lucide-react";

export default function Research() {
  const points = [
    {
      icon: <FlaskConical size={38} />,
      title: "Material Science Innovation",
      desc: "We invest in research to develop advanced, durable, and eco-friendly materials that enhance project longevity.",
      img: "/research/img1.png", // Replace with your image
    },
    {
      icon: <Cpu size={38} />,
      title: "Digital Construction",
      desc: "Adopting BIM, IoT, and AI-driven analytics to revolutionize design accuracy and on-site efficiency.",
      img: "/research/img2.png", // Replace with your image
    },
    {
      icon: <Leaf size={38} />,
      title: "Sustainability Research",
      desc: "Focusing on low-carbon construction methods and renewable energy integration for a greener tomorrow.",
      img: "/research/img3.png", // Replace with your image
    },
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
          Research & Development
        </motion.h2>

        <p className="text-gray-700 max-w-3xl mx-auto mb-16 text-lg">
          At Bhargawa Constructions Pvt. Ltd., our in-house R&D division constantly explores new technologies,
          materials, and sustainable techniques to ensure every project we deliver is future-proof and environmentally responsible.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {points.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-yellow-50 border-t-4 border-yellow-600 rounded-2xl p-8 shadow-md hover:shadow-lg"
            >
              <div className="flex justify-center text-yellow-600 mb-4">
                {item.icon}
              </div>

              <div className="w-full h-48 mb-5 overflow-hidden rounded-xl">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={500}
                  height={300}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
