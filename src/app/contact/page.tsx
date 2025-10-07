"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    inquiryType: "",
    name: "",
    email: "",
    phone: "",
    area: "",
    city: "",
    landmark: "",
    state: "",
    pincode: "",
  });

  const [showTerms, setShowTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setErrorMsg("⚠️ Network Error: Unable to send request. Please try again later.");
    }, 2000);
  };

  return (
    <div className="contact-page bg-gradient-to-b from-white to-yellow-50 text-gray-900 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-20 bg-yellow-100">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-yellow-700 mb-4"
        >
          Contact Us
        </motion.h1>
        <p className="max-w-3xl mx-auto text-gray-700 text-lg">
          We'd love to hear from you! Please fill out the form below and our team will get in touch soon.
        </p>
      </section>

      {/* Contact Form */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-2xl shadow-md border-l-4 border-yellow-600"
        >
          <h2 className="text-2xl font-bold text-yellow-700 mb-6 text-center">
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Inquiry Type */}
            <div>
              <label className="block text-sm font-medium mb-1">Inquiry Type</label>
              <select
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              >
                <option value="">Select...</option>
                <option value="service">Service Inquiry</option>
                <option value="company">Company Collaboration</option>
                <option value="individual">Individual Project</option>
              </select>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 99999 99999"
                required
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-medium mb-1">Area</label>
              <input
                type="text"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="Your locality or area"
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium mb-1">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City name"
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* Landmark */}
            <div>
              <label className="block text-sm font-medium mb-1">Landmark</label>
              <input
                type="text"
                name="landmark"
                value={formData.landmark}
                onChange={handleChange}
                placeholder="Nearby landmark"
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-medium mb-1">State</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* Pincode */}
            <div>
              <label className="block text-sm font-medium mb-1">Pincode</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit pincode"
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-center mt-6">
            <input
              type="checkbox"
              id="terms"
              className="mr-2"
              required
              onClick={() => setShowTerms(true)}
            />
            <label htmlFor="terms" className="text-gray-700 text-sm">
              I agree to the <span className="text-yellow-700 cursor-pointer underline">Terms & Conditions</span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="text-center mt-8">
            <button
              type="submit"
              disabled={isProcessing}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-xl font-semibold shadow-md transition"
            >
              {isProcessing ? "Processing..." : "Submit"}
            </button>

            {errorMsg && (
              <p className="text-red-600 mt-4 text-sm">{errorMsg}</p>
            )}
          </div>
        </motion.form>
      </section>

      {/* Terms & Conditions Popup */}
      <AnimatePresence>
        {showTerms && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 max-w-lg text-gray-800 shadow-lg relative"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <h2 className="text-2xl font-bold text-yellow-700 mb-3">
                Terms & Conditions
              </h2>
              <p className="text-sm text-gray-700 mb-4">
                This form is for demonstration purposes only. The details you enter are not stored or shared.
                By submitting this form, you acknowledge that it’s a demo version for testing the UI.
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mb-4">
                <li>We do not collect or retain personal data in this demo.</li>
                <li>Form submission simulates network processing and error state.</li>
                <li>For production use, connect this form to a secure backend or email API.</li>
              </ul>
              <div className="text-right">
                <button
                  onClick={() => setShowTerms(false)}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-5 py-2 rounded-lg shadow-sm transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
