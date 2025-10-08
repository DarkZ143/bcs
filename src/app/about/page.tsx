"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "../components/footer";
import Navbar from "../components/navbar";

export default function AboutPage() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    // --- Animated counters ---
    const employeeCount = useMotionValue(0);
    const machineCount = useMotionValue(0);
    const employeeRounded = useTransform(employeeCount, (latest) => Math.floor(latest));
    const machineRounded = useTransform(machineCount, (latest) => Math.floor(latest));

    useEffect(() => {
        if (isInView) {
            animate(employeeCount, 350, { duration: 2, ease: "easeOut" });
            animate(machineCount, 120, { duration: 2, ease: "easeOut", delay: 0.3 });
        }
    }, [isInView, employeeCount, machineCount]);

    const leadership = [
        {
            name: "Mr. Rajesh Bhargawa",
            role: "Founder & Chairman",
            desc: "With over 25 years of experience, he laid the foundation of Bhargawa Constructions and continues to guide its growth.",
            img: "https://images.unsplash.com/vector-1740737650825-1ce4f5377085?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnVzc2luZXNzbWFufGVufDB8fDB8fHwy",
        },
        {
            name: "Mrs. Kavita Bhargawa",
            role: "Managing Director",
            desc: "She oversees business operations and ensures every project aligns with our vision for quality and innovation.",
            img: "https://images.unsplash.com/photo-1573165850883-9b0e18c44bd2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kaWFuJTIwd29tYW58ZW58MHx8MHx8fDI%3D",
        },
        {
            name: "Mr. Aarav Bhargawa",
            role: "CEO & Technical Director",
            desc: "A next-gen leader focusing on digital transformation, sustainability, and technology-driven construction solutions.",
            img: "https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGluZGlhbiUyMG1hbnxlbnwwfHwwfHx8Mg%3D%3D",
        },
    ];

    const brands = [
        { name: "L&T", logo: "/companies/lt.avif" },
        { name: "Tata Projects", logo: "/companies/tata.png" },
        { name: "Adani Infra", logo: "/companies/adani.png" },
        { name: "DLF", logo: "/companies/dlf.svg" },
        { name: "NBCC", logo: "/companies/nbcc.png" },
        { name: "JCB", logo: "/companies/jcb.jpg" },
        { name: "UltraTech", logo: "/companies/ultratech.png" },
        { name: "Godrej", logo: "/companies/godrej.jpg" },
    ];

    return (
        <><Navbar />
        <div className="bg-gradient-to-b from-white to-yellow-50 text-gray-900">
            {/* Intro Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-yellow-700 mb-6"
                >
                    About Bhargawa Constructions Pvt. Ltd.
                </motion.h1>
                <p className="text-gray-700 text-lg max-w-4xl mx-auto leading-relaxed">
                    Established with a vision to redefine India’s infrastructure landscape,
                    <span className="font-semibold text-yellow-700"> Bhargawa Constructions Pvt. Ltd. </span>
                    is a trusted name in civil, industrial, and residential development.
                    We combine innovation, engineering excellence, and sustainability to
                    build strong, safe, and smart structures across India.
                </p>
            </section>

            {/* Vision Section */}
            <section className="py-16 bg-yellow-100 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold text-yellow-800 mb-4"
                >
                    Our Vision & Mission
                </motion.h2>
                <p className="max-w-3xl mx-auto text-gray-700 text-lg">
                    To be the most reliable and innovative construction company in India,
                    delivering world-class infrastructure through sustainable practices,
                    modern technologies, and transparent operations that empower clients
                    and communities alike.
                </p>
            </section>

            {/* Leadership Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold text-yellow-700 mb-10"
                >
                    Leadership Team
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {leadership.map((person, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.2 }}
                            className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-yellow-600 hover:shadow-xl transition"
                        >
                            <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                                <Image
                                    src={person.img}
                                    alt={person.name}
                                    width={200}
                                    height={200}
                                    className="object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-semibold text-yellow-700">{person.name}</h3>
                            <p className="text-gray-800 font-medium mt-1">{person.role}</p>
                            <p className="text-gray-600 mt-3 text-sm">{person.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Revenue Section */}
            <section className="py-16 bg-yellow-50 text-center">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl font-bold text-yellow-700 mb-6"
                >
                    Company Revenue
                </motion.h2>
                <p className="text-gray-700 max-w-2xl mx-auto text-lg">
                    With an annual turnover exceeding{" "}
                    <span className="font-semibold text-yellow-700">₹250 Crores</span>,
                    Bhargawa Constructions continues to expand its portfolio across major
                    cities, handling complex infrastructure and smart building projects.
                </p>
            </section>

            {/* Collaboration Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold text-yellow-700 mb-8"
                >
                    Collaborations & Partnerships
                </motion.h2>
                <p className="text-gray-700 max-w-4xl mx-auto text-lg mb-10">
                    We proudly collaborate with leading construction and infrastructure
                    firms, government agencies, and technology providers. These strategic
                    alliances allow us to deliver world-class projects with unmatched
                    precision and reliability.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 place-items-center">
                    {brands.map((brand, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
                        >
                            <Image
                                src={brand.logo}
                                alt={brand.name}
                                width={120}
                                height={60}
                                className="object-contain mx-auto grayscale hover:grayscale-0 transition"
                            />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Headquarters Section */}
            <section className="py-20 bg-yellow-100">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center md:text-left"
                    >
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-4xl font-bold text-yellow-800 mb-4"
                        >
                            Company Headquarters
                        </motion.h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            Our main headquarters is situated in the heart of{" "}
                            <span className="font-semibold text-yellow-700">
                                Gomti Nagar Extension, Lucknow
                            </span>
                            , spanning over <span className="font-semibold">50,000 sq. ft.</span> of
                            state-of-the-art infrastructure. The campus is designed to foster
                            innovation, collaboration, and sustainability.
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            The facility houses dedicated departments for{" "}
                            <span className="font-semibold">Project Management, Design, R&D, Client
                                Relations, and Technical Operations</span>, all equipped with modern
                            tools and digital workstations to streamline construction excellence.
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            With regional offices strategically located in{" "}
                            <span className="font-semibold text-yellow-700">
                                Delhi, Mumbai, Hyderabad, and Pune
                            </span>
                            , Bhargawa Constructions ensures seamless project coordination across
                            India.
                        </p>
                    </motion.div>

                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="rounded-2xl overflow-hidden shadow-lg"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1643391448862-881a06885f90?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhZHF1YXJ0ZXJzfGVufDB8fDB8fHww"
                            alt="Bhargawa Constructions Headquarters, Lucknow"
                            width={800}
                            height={600}
                            className="object-cover w-full h-full"
                        />
                    </motion.div>
                </div>
            </section>


            {/* Employees & Machines Section */}
            <section ref={ref} className="py-20 px-6 text-center bg-white">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl font-bold text-yellow-700 mb-10"
                >
                    Our Team & Machinery Strength
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
                    {/* Employees */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-yellow-50 rounded-xl shadow-md p-8 border-t-4 border-yellow-600"
                    >
                        <motion.h3
                            className="text-5xl font-bold text-yellow-700 mb-2 flex justify-center items-baseline gap-1"
                        >
                            <motion.span>{employeeRounded}</motion.span>
                            <span>+</span>
                        </motion.h3>
                        <p className="text-gray-700 font-medium text-lg">
                            Skilled Employees
                        </p>
                    </motion.div>

                    {/* Machines */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-yellow-50 rounded-xl shadow-md p-8 border-t-4 border-yellow-600"
                    >
                        <motion.h3
                            className="text-5xl font-bold text-yellow-700 mb-2 flex justify-center items-baseline gap-1"
                        >
                            <motion.span>{machineRounded}</motion.span>
                            <span>+</span>
                        </motion.h3>
                        <p className="text-gray-700 font-medium text-lg">
                            Advanced Construction Machines
                        </p>
                    </motion.div>
                </div>
            </section>


            {/* Career Section */}
            <section className="py-16 bg-yellow-900 text-center text-white">
                <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
                <p className="max-w-2xl mx-auto text-yellow-100 mb-6">
                    We are always looking for talented engineers, designers, and
                    innovators who share our passion for building the future.
                </p>
                <Link
                    href="/careers"
                    className="inline-block bg-yellow-400 text-yellow-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                    Visit Career Page →
                </Link>
            </section>
        </div>
        <Footer />
        </>
    );
}
