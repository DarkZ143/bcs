"use client";

import { motion } from "framer-motion";

export default function Future() {
  return (
    <section className="py-20 bg-gradient-to-b from-yellow-50 to-white text-gray-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-yellow-700 mb-8"
        >
          Our Current & Future Scenarios
        </motion.h2>

        <p className="text-gray-700 max-w-3xl mx-auto text-lg mb-10">
          <span className="font-semibold text-yellow-700">Bhargawa Constructions</span> 
          is expanding its footprint across India with ongoing and upcoming projects that 
          emphasize sustainable growth, innovative architecture, and next-generation construction technology.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            {
              title: "Ongoing Projects",
              desc: "Smart townships, high-rise towers, and government infrastructure projects in major metro cities.",
            },
            {
              title: "Upcoming Developments",
              desc: "Future-ready eco-friendly industrial parks, commercial hubs, and smart city initiatives.",
            },
            {
              title: "Sustainability Goals",
              desc: "Integrating green technologies, renewable materials, and carbon-neutral design strategies in all builds.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl border-t-4 border-yellow-600"
            >
              <h3 className="text-xl font-semibold text-yellow-700 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
