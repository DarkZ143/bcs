"use client";

import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProjectsPage() {
  const projects = [
    {
      name: "Metro Building Project",
      description:
        "Construction of a 20-story metro building including modern elevators and green technology.",
      images: ["/projects/metro1.png", "/projects/metro2.png", "/projects/metro3.png"],
      technologyImages: [
        "/technology/concerete.png",
        "/technology/boringmachine.png",
        "/technology/control.png",
      ],
      customerFeedback: [
        "Excellent quality and on-time delivery.",
        "Professional team and efficient work.",
        "Innovative construction techniques.",
        "Highly satisfied with project management.",
        "Would definitely recommend!",
      ],
    },
    {
      name: "Highway Expansion Project",
      description:
        "Widening of a 15 km highway with multiple flyovers and underpasses.",
      images: ["/projects/highway1.png", "/projects/highway2.png","/projects/highway3.png"],
      technologyImages: [
        "/technology/gps.png",
        "/technology/paving.png",
        "/technology/modular.png",
      ],
      customerFeedback: [
        "Improved connectivity and very professional team.",
        "On-time completion despite challenges.",
        "Great coordination and updates.",
        "Exceeded expectations on quality.",
        "Fantastic experience overall.",
      ],
    },
    {
      name: "Industrial Park Construction",
      description:
        "Development of a modern industrial park including warehouses and R&D centers.",
      images: ["/projects/park1.png", "/projects/park2.png", "/projects/park3.png"],
      technologyImages: [
        "/technology/concrete.png",
        "/technology/bim.png",
        "/technology/ground.png",
      ],
      customerFeedback: [
        "Highly innovative project execution.",
        "Attention to detail is impressive.",
        "Safe and secure construction practices.",
        "Project completed ahead of schedule.",
        "Excellent client communication.",
      ],
    },
    {
      name: "Residential Township Project",
      description:
        "Planning and development of a sustainable residential township with smart amenities.",
      images: ["/projects/residental1.png", "/projects/residental2.png", "/projects/residental3.png"],
      technologyImages: [
        "/technology/modular2.png",
        "/technology/iot.png",
        "/technology/ssn.png",
      ],
      customerFeedback: [
        "Loved the sustainable design.",
        "Great landscaping and planning.",
        "Top-notch finishing and quality.",
        "Residents are happy and satisfied.",
        "Would invest again for future projects.",
      ],
    },
    {
      name: "Bridge & Flyover Construction",
      description:
        "Construction of multiple bridges and flyovers with state-of-the-art engineering.",
      images: ["/projects/flyover1.png", "/projects/flyover2.png", "/projects/flyover3.png"],
      technologyImages: [
        "/technology/climbing.png",
        "/technology/gantry.png",
        "/technology/hpc.png",
      ],
      customerFeedback: [
        "Engineers are highly skilled.",
        "Robust and durable structure.",
        "Excellent supervision and reporting.",
        "Traffic management done professionally.",
        "Exceeded project expectations.",
      ],
    },
    {
      name: "Smart City Infrastructure",
      description:
        "Development of smart city infrastructure with IoT and digital management.",
      images: ["/projects/smartcity1.png", "/projects/smartcity2.png", "/projects/smartcity3.png"],
      technologyImages: [
        "/technology/iot2.png",
        "/technology/internet.png",
        "/technology/analytics.png",
      ],
      customerFeedback: [
        "Innovative smart city solutions.",
        "Highly futuristic and sustainable.",
        "Great collaboration with city planners.",
        "Exceptional project delivery.",
        "Amazing client support and updates.",
      ],
    },
  ];

  const ongoingProjects = [
    "/projects/ongoing1.png",
    "/projects/ongoing2.jpg",
    "/projects/ongoing3.jpg",
    "/projects/ongoing4.jpg",
    "/projects/ongoing5.jpg",
    "/projects/ongoing6.jpg",
  ];

  return (
    <div className="projects-page bg-gradient-to-b from-white to-yellow-50 text-gray-900">
      <Navbar />

      {/* Location Section */}
      <motion.section
        className="py-24 text-center bg-yellow-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-4xl font-bold text-yellow-700 mb-4">
          Our Locations
        </h2>
        <p className="max-w-3xl mx-auto text-gray-700">
          We operate across multiple cities delivering world-class infrastructure projects.
        </p>
      </motion.section>

      {/* Completed Projects Section */}
      <motion.section
        className="py-20 px-6 max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-3xl font-bold text-yellow-700 mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Completed Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-yellow-600 hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">{project.name}</h3>
              <p className="text-gray-700 mb-4">{project.description}</p>

              {/* Technology Images */}
              <div className="flex gap-2 flex-wrap mb-4 justify-center">
                {project.technologyImages.map((img, tid) => (
                  <Image
                    key={tid}
                    src={img}
                    alt="Technology"
                    width={50}
                    height={50}
                    className="rounded-lg shadow-sm hover:shadow-md transition"
                  />
                ))}
              </div>

              {/* Customer Feedback */}
              <div className="mb-4">
                <h4 className="font-semibold text-yellow-700 mb-2">Client Feedback:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                  {project.customerFeedback.map((fb, fid) => (
                    <li key={fid}>"{fb}"</li>
                  ))}
                </ul>
              </div>

              {/* Project Images */}
              <div className="flex gap-2 flex-wrap justify-center">
                {project.images.map((img, iid) => (
                  <Image
                    key={iid}
                    src={img}
                    alt={project.name}
                    width={150}
                    height={100}
                    className="rounded-xl shadow-md"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Ongoing Projects Horizontal Scroll */}
      <motion.section
        className="py-20 px-6 bg-yellow-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-3xl font-bold text-yellow-700 mb-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Ongoing Projects
        </motion.h2>
        <div className="flex gap-6 overflow-x-auto scrollbar-hide px-4">
          {ongoingProjects.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex-shrink-0"
            >
              <Image
                src={img}
                alt={`Ongoing Project ${idx + 1}`}
                width={300}
                height={200}
                className="rounded-xl shadow-md"
              />
            </motion.div>
          ))}
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}
