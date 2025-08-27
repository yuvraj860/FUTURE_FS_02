// src/components/Footer.jsx

/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef, Fragment } from "react";
import { motion } from "framer-motion";
import { Menu, Transition, Disclosure } from "@headlessui/react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { FiChevronUp } from "react-icons/fi";

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle");
  const inputRef = useRef(null);
  const copyrightYear = new Date().getFullYear();

  const supportLinks = [
    { name: "Help Center", href: "#" },
    { name: "Track Order", href: "#" },
    { name: "Shipping Info", href: "#" },
    { name: "Returns & Refunds", href: "#" },
  ];

  const companyLinks = [
    { name: "About Us", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Press", href: "#" },
    { name: "Sustainability", href: "#" },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, href: "#" },
    { icon: <FaTwitter />, href: "#" },
    { icon: <FaInstagram />, href: "#" },
    { icon: <FaLinkedin />, href: "#" },
  ];

  const paymentMethods = [
    { name: "Visa", svg: <svg className="w-8 h-6"><rect width="100%" height="100%" fill="#2563eb" /></svg> },
    { name: "Mastercard", svg: <svg className="w-8 h-6"><rect width="100%" height="100%" fill="#dc2626" /></svg> },
    { name: "PayPal", svg: <svg className="w-8 h-6"><rect width="100%" height="100%" fill="#facc15" /></svg> },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(newsletterEmail)) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("loading");
    setTimeout(() => {
      setNewsletterStatus("success");
      setNewsletterEmail("");
    }, 1500);
  };

  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "t") backToTop();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <footer className="bg-gray-800 text-gray-300 mt-16 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left: Brand & Social */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold mb-3 text-white"
          >
            All In One
          </motion.h2>
          <p className="text-sm mb-4">Curated Collections for Effortless Living</p>
        </div>

        {/* Middle: New Links */}
        <div className="hidden md:block">
          <h3 className="font-semibold mb-3 text-white">Collections</h3>
          <ul className="space-y-2">
            <li><Link to="#" className="hover:underline">New Arrivals</Link></li>
            <li><Link to="#" className="hover:underline">Seasonal Brands</Link></li>
          </ul>
        </div>

        {/* Right: New Links */}
        <div className="hidden md:block">
          <h3 className="font-semibold mb-3 text-white">Discover</h3>
          <ul className="space-y-2">
            <li><Link to="#" className="hover:underline">Premium Brands</Link></li>
            <li><Link to="#" className="hover:underline">Gift Guides</Link></li>
          </ul>
        </div>
        
        {/* Mobile Accordions */}
        <div className="md:hidden space-y-3">
          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between items-center w-full px-3 py-2 rounded-lg bg-gray-700 text-white">
                  <span>Collections</span>
                  <FiChevronUp className={`${open ? "rotate-180" : ""} transition`} />
                </Disclosure.Button>
                <Disclosure.Panel className="px-3 pt-2">
                  <ul className="space-y-2">
                    <li><Link to="#" className="hover:underline block py-1">New Arrivals</Link></li>
                    <li><Link to="#" className="hover:underline block py-1">Seasonal Brands</Link></li>
                  </ul>
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>
          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between items-center w-full px-3 py-2 rounded-lg bg-gray-700 text-white">
                  <span>Discover</span>
                  <FiChevronUp className={`${open ? "rotate-180" : ""} transition`} />
                </Disclosure.Button>
                <Disclosure.Panel className="px-3 pt-2">
                  <ul className="space-y-2">
                    <li><Link to="#" className="hover:underline block py-1">Premium Brands</Link></li>
                    <li><Link to="#" className="hover:underline block py-1">Gift Guides</Link></li>
                  </ul>
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>
        </div>
      </div>

      <div className="border-t border-gray-700 py-6 px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-sm">&copy; {copyrightYear} All In One. All rights reserved.</p>
        <div className="flex space-x-3">
          {paymentMethods.map((p, idx) => (
            <motion.div key={idx} whileHover={{ scale: 1.1 }} className="rounded-md overflow-hidden">
              {p.svg}
            </motion.div>
          ))}
        </div>
        <div className="flex space-x-4 items-center">
          <Link to="#" className="text-sm hover:underline">Privacy Policy</Link>
          <Link to="#" className="text-sm hover:underline">Terms</Link>
          <motion.button
            onClick={backToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1 rounded-lg bg-purple-500 hover:bg-purple-600 text-white text-sm"
          >
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;