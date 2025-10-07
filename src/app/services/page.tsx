"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import Image from "next/image";
import OurLocations from "../components/locations";

export default function ServicesPage() {
  const serviceCategories = [
    {
      title: "Core Construction Services",
      description:
        "We specialize in end-to-end civil, commercial, and industrial construction ensuring safety, quality, and timely completion.",
      services: [
        {
          name: "Civil Construction",
          icon: "/projects/flyover1.png",
          details:
            "Residential apartments, villas, and institutional structures designed for durability and comfort.",
        },
        {
          name: "Industrial Construction",
          icon: "/projects/park1.png",
          details:
            "Construction of factories, warehouses, power plants, and logistics hubs with modern facilities.",
        },
        {
          name: "Infrastructure Development",
          icon: "/projects/smartcity3.png",
          details:
            "Highways, bridges, metro networks, airports, and urban mobility systems with advanced technology.",
        },
      ],
    },
    {
      title: "Urban & Real Estate Development",
      description:
        "Transforming cities with sustainable housing, commercial complexes, and aesthetic design solutions.",
      services: [
        {
          name: "Urban Development",
          icon: "/projects/residental1.png",
          details:
            "Smart city projects, drainage systems, water management, and urban infrastructure planning.",
        },
        {
          name: "Real Estate Projects",
          icon: "/projects/highway3.png",
          details:
            "Turnkey residential and commercial projects, land development, and premium township designs.",
        },
        {
          name: "Interior & Fit-Out Works",
          icon: "/projects/interior.png",
          details:
            "Complete interior design for offices, hotels, and homes blending aesthetics with functionality.",
        },
      ],
    },
    {
      title: "Sustainable & Green Building",
      description:
        "We integrate eco-friendly practices and sustainable technologies for a cleaner, greener future.",
      services: [
        {
          name: "Green Building Solutions",
          icon: "/projects/green.png",
          details:
            "Energy-efficient designs, solar systems, and water conservation methods for LEED-certified buildings.",
        },
        {
          name: "Environmental Engineering",
          icon: "/projects/park3.png",
          details:
            "Design and operation of wastewater treatment, waste recycling, and pollution control systems.",
        },
      ],
    },
    {
      title: "Engineering & Technical Services",
      description:
        "Delivering precision-driven engineering, consultancy, and digital solutions to optimize performance.",
      services: [
        {
          name: "Project Management & Consultancy",
          icon: "/technology/analytics.png",
          details:
            "Comprehensive project planning, budgeting, and quality management ensuring efficiency.",
        },
        {
          name: "Design & Architectural Services",
          icon: "/projects/ongoing1.png",
          details:
            "2D/3D visualization, BIM integration, and structural engineering to bring ideas to life.",
        },
        {
          name: "MEP & Facility Management",
          icon: "/projects/facility.png",
          details:
            "Mechanical, Electrical, and Plumbing design along with post-construction maintenance.",
        },
      ],
    },
    {
      title: "Innovation & Technology",
      description:
        "Embracing automation, AI, and new materials to redefine the standards of construction efficiency.",
      services: [
        {
          name: "Digital Construction & Automation",
          icon: "/projects/digital.png",
          details:
            "Drone surveying, IoT monitoring, and AI-based project tracking for next-gen construction sites.",
        },
        {
          name: "Material Science & R&D",
          icon: "/projects/material.png",
          details:
            "Development and testing of sustainable, high-strength materials for modern construction.",
        },
      ],
    },
  ];

  return (
    <div className="services-page bg-gradient-to-b from-white to-yellow-50 text-gray-900">
      <Navbar />
      

      {/* Hero Section */}
      <section className="text-center py-20 bg-yellow-100">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-yellow-700 mb-4"
        >
          Our Construction Services
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-3xl mx-auto text-gray-700 text-lg"
        >
          From design to delivery, Bhargawa Constructions provides a complete range of civil,
          structural, and infrastructure services with innovation and precision.
        </motion.p>
      </section>

      {/* Service Categories */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        {serviceCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-md p-8 border-l-4 border-yellow-600 hover:shadow-xl transition"
          >
            <h2 className="text-3xl font-bold text-yellow-700 mb-2">{category.title}</h2>
            <p className="text-gray-700 mb-6">{category.description}</p>

            {/* Individual Services */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.services.map((service, sIndex) => (
                <div
                  key={sIndex}
                  className="bg-yellow-50 hover:bg-yellow-100 p-6 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <div className="flex flex-col items-center text-center">
                    <Image
                      src={service.icon}
                      alt={service.name}
                      width={120}
                      height={120}
                      className="mb-4 rounded-lg"
                    />
                    <h3 className="text-lg font-semibold text-yellow-700 mb-2">
                      {service.name}
                    </h3>
                    <p className="text-gray-700 text-sm">{service.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>
      <OurLocations />
      

      <Footer />
    </div>
  );
}
