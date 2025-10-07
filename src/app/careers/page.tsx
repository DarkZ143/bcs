"use client";

import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import { useState } from "react";

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const jobOpenings = [
    {
      title: "Business Development Executive",
      department: "Sales & Client Relations",
      location: "New Delhi",
      type: "Full-time",
      description:
        "Responsible for identifying new business opportunities, maintaining client relationships, and driving company growth through strategic partnerships.",
      requirements: [
        "Bachelor’s degree in Business, Marketing, or related field.",
        "2+ years experience in client management.",
        "Strong communication and presentation skills.",
      ],
    },
    {
      title: "Software Developer",
      department: "IT & Digital Infrastructure",
      location: "Noida",
      type: "Full-time",
      description:
        "Develop and maintain internal tools, automation systems, and web-based dashboards for project monitoring and data analytics.",
      requirements: [
        "Experience with React, Node.js, or Next.js.",
        "Strong understanding of REST APIs and databases.",
        "Knowledge of Git and version control systems.",
      ],
    },
    {
      title: "Project Manager",
      department: "Construction & Operations",
      location: "Mumbai",
      type: "Full-time",
      description:
        "Manage on-site operations, ensure timely project completion, coordinate with clients and engineers, and maintain project documentation.",
      requirements: [
        "B.Tech in Civil or equivalent degree.",
        "Minimum 5 years of project management experience.",
        "Leadership and multitasking skills are essential.",
      ],
    },
    {
      title: "Site Engineer",
      department: "Construction Field Work",
      location: "Lucknow",
      type: "Contract",
      description:
        "Supervise day-to-day construction activities, ensure safety protocols, and report progress to the project manager.",
      requirements: [
        "Degree or diploma in Civil Engineering.",
        "Good knowledge of AutoCAD and site inspection tools.",
        "Strong focus on safety and quality control.",
      ],
    },
    {
      title: "HR Executive",
      department: "Human Resources",
      location: "Chennai",
      type: "Full-time",
      description:
        "Handle recruitment, employee relations, performance appraisals, and assist in building a positive workplace culture.",
      requirements: [
        "Bachelor’s degree in HR or related field.",
        "1–3 years of HR management experience.",
        "Strong interpersonal and organizational skills.",
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white to-yellow-50 text-gray-900 min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="py-24 text-center bg-yellow-100 shadow-sm">
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-800 mb-4">
          Join Our Team
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto">
          Be part of our mission to build a sustainable and innovative future in
          construction and infrastructure.
        </p>
      </section>

      {/* Job Openings */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-yellow-700 mb-8 text-center">
          Current Openings
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {jobOpenings.map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-yellow-600 hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h3 className="text-2xl font-semibold text-yellow-800 mb-2">
                {job.title}
              </h3>
              <p className="text-gray-600 mb-3">
                <strong>Department:</strong> {job.department}
              </p>
              <p className="text-gray-600 mb-3">
                <strong>Location:</strong> {job.location}
              </p>
              <p className="text-gray-600 mb-4">
                <strong>Type:</strong> {job.type}
              </p>
              <p className="text-gray-700 mb-4">{job.description}</p>

              <button
                onClick={() =>
                  setSelectedJob(selectedJob === job.title ? null : job.title)
                }
                className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition"
              >
                {selectedJob === job.title ? "Hide Details" : "View Details"}
              </button>

              {selectedJob === job.title && (
                <div className="mt-4 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    Requirements:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                    {job.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <button
                      onClick={() =>
                        alert(
                          "Thank you for your interest! Please email your resume to hr@company.com"
                        )
                      }
                      className="bg-yellow-700 text-white px-4 py-2 rounded-lg hover:bg-yellow-800 transition"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Work Culture Section */}
      <section className="py-16 text-center bg-yellow-100">
        <h2 className="text-3xl font-bold text-yellow-800 mb-4">
          Why Work With Us?
        </h2>
        <p className="text-gray-700 max-w-3xl mx-auto mb-10">
          We believe in empowering our employees, fostering innovation, and
          maintaining a healthy work-life balance. Join a team where your ideas
          are valued, your skills are sharpened, and your career grows with us.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: "Growth & Learning",
              desc: "Regular training sessions and workshops for professional development.",
            },
            {
              title: "Work-Life Balance",
              desc: "Flexible hours and wellness initiatives for all employees.",
            },
            {
              title: "Collaborative Culture",
              desc: "Team-driven approach where every idea matters.",
            },
          ].map((benefit, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-yellow-600 hover:shadow-lg"
            >
              <h4 className="font-semibold text-yellow-700 mb-2 text-lg">
                {benefit.title}
              </h4>
              <p className="text-gray-700">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
