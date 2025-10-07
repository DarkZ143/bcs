"use client";

import { motion } from "framer-motion";
import { Hammer, Building2, Ruler, ShieldCheck } from "lucide-react";

export default function Special() {
    const features = [
        {
            icon: <Hammer size={40} />,
            title: "Expert Craftsmanship",
            desc: "Our team blends precision, innovation, and attention to detail in every project — from foundation to finishing.",
        },
        {
            icon: <Building2 size={40} />,
            title: "Trusted Experience",
            desc: "With years of experience in residential, commercial, and industrial construction, we build with reliability and pride.",
        },
        {
            icon: <Ruler size={40} />,
            title: "Modern Techniques",
            desc: "We use advanced construction technologies and design methodologies to ensure structural integrity and aesthetic excellence.",
        },
        {
            icon: <ShieldCheck size={40} />,
            title: "Commitment to Quality",
            desc: "Every structure we create stands as a testament to our commitment to quality, safety, and sustainability.",
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-white to-yellow-50 text-gray-900">
            <div className="max-w-7xl mx-auto px-6 text-center">
                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold mb-6 text-yellow-700"
                >
                    Why We're the Best in Construction
                </motion.h2>

                <p className="text-gray-700 max-w-3xl mx-auto text-lg mb-16">
                    At <span className="font-semibold text-yellow-700">Bhargawa Constructions Pvt. Ltd.</span>,
                    we don’t just build structures — we build trust, relationships, and enduring legacies.
                    Our vision is to redefine the construction experience through innovation, transparency,
                    and uncompromised quality.
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 border-t-4 border-yellow-600"
                        >
                            <div className="flex justify-center text-yellow-600 mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                            <p className="text-gray-600">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
