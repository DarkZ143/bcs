"use client";

import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-yellow-900 text-white py-16">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
                {/* Contact Us */}
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Contact Us</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start">
                            <MapPin className="w-5 h-5 mr-2 text-yellow-400 mt-1" />
                            <span>
                                C-4/1154, Vasant Khand, Sector-04, Gomti Nagar Extension,<br />
                                Lucknow - 226010
                            </span>
                        </li>
                        <li className="flex items-center">
                            <Phone className="w-5 h-5 mr-2 text-yellow-400" /> +91-9454300100
                        </li>
                        <li className="flex items-center">
                            <Mail className="w-5 h-5 mr-2 text-yellow-400" />
                            bhargawaconstructions@gmail.com
                        </li>
                    </ul>

                    <div className="flex space-x-4 mt-6">
                        <a href="#" className="p-2 border border-yellow-400 rounded-md hover:bg-yellow-400 hover:text-black transition">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="p-2 border border-yellow-400 rounded-md hover:bg-yellow-400 hover:text-black transition">
                            <Instagram size={18} />
                        </a>
                        <a href="#" className="p-2 border border-yellow-400 rounded-md hover:bg-yellow-400 hover:text-black transition">
                            <Linkedin size={18} />
                        </a>
                    </div>

                    <div className="mt-6 rounded-md overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.646883865021!2d80.99604787531562!3d26.85374766325964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957f2eb9dbad3%3A0x6e41c868e606c3f5!2sGomti%20Nagar%20Extension%2C%20Lucknow!5e0!3m2!1sen!2sin!4v1700000000000"
                            width="100%"
                            height="180"
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Quick Links</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/" className="hover:text-yellow-400">Home</Link></li>
                        <li><Link href="/about" className="hover:text-yellow-400">About Us</Link></li>
                        <li><Link href="/gallery" className="hover:text-yellow-400">Gallery</Link></li>
                        <li><Link href="/projects" className="hover:text-yellow-400">Projects</Link></li>
                        <li><Link href="/contact" className="hover:text-yellow-400">Contact</Link></li>
                    </ul>
                </div>

                {/* Our Services */}
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">Our Services</h3>
                    <ul className="space-y-3 text-sm">
                        <li>Residential & Commercial Construction</li>
                        <li>Road & Infrastructure Development</li>
                        <li>Architectural Planning & Design</li>
                        <li>Structural Engineering Solutions</li>
                        <li>Renovation & Remodeling</li>
                        <li>Smart Building Technologies</li>
                    </ul>
                </div>

                {/* More Info */}
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">More Information</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/careers" className="hover:text-yellow-400">Careers</Link></li>
                        <li><Link href="/services" className="hover:text-yellow-400">Our Locations</Link></li>
                        <li><Link href="/about" className="hover:text-yellow-400">Research & Development</Link></li>
                        <li><Link href="/services" className="hover:text-yellow-400">Advanced Technologies</Link></li>
                        <li><Link href="/about" className="hover:text-yellow-400">Sustainability</Link></li>
                        <li><Link href="/about" className="hover:text-yellow-400">Privacy Policy</Link></li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-yellow-700 mt-12 pt-6 text-center text-sm text-yellow-300">
                © {new Date().getFullYear()} Bhargawa Constructions Pvt. Ltd. | Designed with ❤️ by Rahul Bhardwaj
            </div>
        </footer>
    );
}
