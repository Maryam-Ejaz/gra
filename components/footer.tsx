import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-700 to-gray-900 text-white" id="contact">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section - Brand & Contact */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                GRA
              </h2>
              <p className="text-lg font-semibold mt-1">Gujranwala Refrigeration Association</p>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Leading the refrigeration industry in Gujranwala with excellence, innovation, and professional expertise since our establishment.
            </p>
            
            {/* Follow Us Section - Replaced Navigation Links */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4 text-green-400">Follow Us</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { 
                    icon: <Facebook className="w-5 h-5" />, 
                    href: "https://www.facebook.com/profile.php?id=100095064949367",
                    name: "Facebook"
                  },
                  { 
                    icon: <Twitter className="w-5 h-5" />, 
                    href: "https://x.com/GrwRefAssoc?t=7zLle7Irux83DEHlmVeBgQ&s=09",
                    name: "Twitter"
                  },
                  { 
                    icon: <Instagram className="w-5 h-5" />, 
                    href: "https://www.instagram.com/grw_refrigeration_association?igsh=MWh5bDA3NnBjMWVrZQ==",
                    name: "Instagram"
                  },
                  { 
                    icon: <SiTiktok className="w-5 h-5" />, 
                    href: "#",
                    name: "TikTok"
                  },
                  { 
                    icon: <Youtube className="w-5 h-5" />, 
                    href: "https://www.youtube.com/@grwrefrigerationassociation",
                    name: "YouTube"
                  },
                  { 
                    icon: <FaWhatsapp className="w-5 h-5" />, 
                    href: "https://wa.me/923186430574",
                    name: "WhatsApp"
                  },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl hover:bg-green-500 hover:scale-110 transition-all duration-300 group relative"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.icon}
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6 relative inline-block">
              Get In Touch
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></span>
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                <div className="p-2 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors">
                  <MapPin className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-green-400">Our Location</p>
                  <p className="text-gray-300">Gujranwala, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                <div className="p-2 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors">
                  <Phone className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-green-400">Call Us</p>
                  <a
                    href="tel:+923186430574"
                    className="text-gray-300 hover:text-green-400 transition-colors duration-300 block"
                  >
                    +92 318 6430574
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                <div className="p-2 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors">
                  <Mail className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-green-400">Email Us</p>
                  <a
                    href="mailto:grw.ref.assoc@gmail.com"
                    className="text-gray-300 hover:text-green-400 transition-colors duration-300 block"
                  >
                    grw.ref.assoc@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6 relative inline-block">
              Visit Us
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></span>
            </h3>
            <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
              <div className="h-64 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3377.339378575319!2d74.1853789756377!3d32.16812187392404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDEwJzA1LjIiTiA3NMKwMTEnMTYuNiJF!5e0!3m2!1sen!2s!4v1737903194140!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-4 bg-white/5">
                <p className="text-sm text-gray-300 text-center">
                  Find us easily in Gujranwala
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Gujranwala Refrigeration Association. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Building the future of HVAC industry in Pakistan
          </p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/923186430574"
          className="flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 group"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on WhatsApp"
        >
          <FaWhatsapp className="w-7 h-7 text-white" />
          <span className="absolute -top-8 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Chat with us
          </span>
        </a>
      </div>
    </footer>
  );
}
