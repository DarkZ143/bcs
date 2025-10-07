"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import Image from "next/image";

export default function GalleryPage() {
  const gallerySections = [
    {
      title: "On-Site Work Environments",
      description:
        "Explore our advanced construction sites equipped with modern technology and safety-first practices.",
      images: [
        "/gallery/onsite1.jpg",
        "/gallery/onsite2.jpg",
        "/gallery/onsite3.jpg",
        "/gallery/onsite4.jpg",
       
      ],
    },
    {
      title: "Engineers & Workforce",
      description:
        "Meet the skilled professionals and engineers who make every Bhargawa Constructions project possible.",
      images: [
        "/gallery/workforce1.jpg",
        "/gallery/workforce2.jpg",
        "/gallery/workforce3.jpg",
        "/gallery/workforce4.jpg",
      ],
    },
    {
      title: "Employee Celebrations",
      description:
        "We celebrate success together — from festivals and birthdays to annual awards and cultural events.",
      images: [
        "/gallery/cele1.jpg",
        "/gallery/cele2.jpg",
        "/gallery/cele3.jpg",
        "/gallery/cele4.jpg",
      ],
    },
    {
      title: "Awards & Achievements",
      description:
        "Our excellence has been recognized across the industry through multiple awards and certifications.",
      images: [
        "/gallery/award1.png",
        "/gallery/award2.png",
        "/gallery/award3.png",
        "/gallery/award4.png",
      ],
    },
    {
      title: "CSR &Green Initiatives",
      description:
        "Bhargawa Constructions actively participates in environmental programs and community development drives.",
      images: [
        "/gallery/green1.jpg",
        "/gallery/green2.jpg",
        "/gallery/green3.jpg",
        "/gallery/green4.jpg",
      ],
    },
    {
      title: "Project Milestones & Success Stories",
      description:
        "From concept to completion, every milestone represents teamwork, dedication, and innovation.",
      images: [
        "/gallery/suc1.jpg",
        "/gallery/suc2.jpg",
        "/gallery/suc3.jpg",
        "/gallery/suc4.jpg",
        
      ],
    },
  ];

  return (
    <div className="gallery-page bg-gradient-to-b from-white to-yellow-50 text-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-20 bg-yellow-100">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-yellow-700 mb-4"
        >
          Company Gallery
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-3xl mx-auto text-gray-700 text-lg"
        >
          A glimpse into the life, culture, and achievements of Bhargawa Constructions Pvt. Ltd.  
          — where teamwork meets excellence.
        </motion.p>
      </section>

      {/* Gallery Sections */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        {gallerySections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-md p-8 border-l-4 border-yellow-600 hover:shadow-xl transition"
          >
            <h2 className="text-3xl font-bold text-yellow-700 mb-2">{section.title}</h2>
            <p className="text-gray-700 mb-6">{section.description}</p>

            {/* Image Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {section.images.map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="overflow-hidden rounded-xl shadow-sm hover:shadow-md"
                >
                  <Image
                    src={img}
                    alt={section.title}
                    width={400}
                    height={300}
                    className="object-cover w-full h-56 rounded-xl hover:brightness-90 transition"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
