"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Report() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();

  const stats = [
    { label: "Residential Projects", value: 120 },
    { label: "Commercial Buildings", value: 80 },
    { label: "Government Contracts", value: 45 },
    { label: "Industrial Constructions", value: 60 },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
      stats.forEach((stat, index) => {
        let start = 0;
        const end = stat.value;
        const duration = 2000; // ms
        const incrementTime = 30;
        const increment = Math.ceil(end / (duration / incrementTime));

        const counter = setInterval(() => {
          start += increment;
          if (start >= end) {
            start = end;
            clearInterval(counter);
          }
          setCounts((prev) => {
            const updated = [...prev];
            updated[index] = start;
            return updated;
          });
        }, incrementTime);
      });
    }
  }, [isInView]);

  return (
    <section ref={ref} className="py-20 bg-white text-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-yellow-700 mb-8"
        >
          Our Client Base Report
        </motion.h2>

        {/* Paragraph */}
        <p className="text-gray-700 max-w-3xl mx-auto mb-16 text-lg">
          Over the years,{" "}
          <span className="font-semibold text-yellow-700">
            Bhargawa Constructions Pvt. Ltd.
          </span>{" "}
          has successfully completed projects across India, serving both public
          and private sectors. We are proud to have a strong client network built
          on trust, transparency, and top-tier delivery.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-yellow-50 border-t-4 border-yellow-600 rounded-xl shadow-md p-8"
            >
              <h3 className="text-5xl font-bold text-yellow-700 transition-all duration-300">
                {counts[i]}+
              </h3>
              <p className="mt-3 text-gray-700 font-medium text-lg">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
