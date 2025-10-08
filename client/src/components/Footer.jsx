import React from "react";
import { MapPin, Mail, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#004C33] text-gray-200 py-12 px-8 md:px-16 mt-20 rounded-t-2xl shadow-inner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left Section - Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-[#FFD200] mb-4">
            Campus Connect
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Explore the best study spots, hangouts, and hidden gems around USF.
            Built by students, for students — making campus life easier and more
            connected.
          </p>
        </div>

        {/* Middle Section - Quick Links */}
        <div className="text-sm">
          <h3 className="text-lg font-semibold text-[#FFD200] mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="#spots" className="hover:text-white transition">
                Explore Spots
              </a>
            </li>
            <li>
              <a href="#add" className="hover:text-white transition">
                Add a Spot
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                About
              </a>
            </li>
          </ul>
        </div>

        {/* Right Section - Contact & Social */}
        <div className="text-sm">
          <h3 className="text-lg font-semibold text-[#FFD200] mb-3">
            Stay Connected
          </h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <MapPin size={16} />
              University of South Florida, Tampa, FL
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} />
              <a
                href="mailto:contact@campusconnect.usf"
                className="hover:text-white transition"
              >
                contact@campusconnect.usf
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Github size={16} />
              <a
                href="https://github.com/rodelacampusconnect"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-500 mt-10 pt-6 text-center text-sm text-gray-400">
        <p>
          © {new Date().getFullYear()} Campus Spots. Built with ❤️ by Rodela
          for CodePath.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
