// src/components/Footer.jsx
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, CheckCircle, Clock } from 'lucide-react'

// importa a logo branca direto da pasta assets
import logoWhite from '../assets/logo-white.png'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <img
              src={logoWhite}
              alt="Empire Corporation"
              className="h-12 mb-6"
            />
            <p className="text-sm mb-4">
              Professional building maintenance services for condominiums and
              commercial properties in Boston &amp; Greater Boston Area.
            </p>
            <ul className="text-sm space-y-2">
              <li className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-green-400" />
                12+ Years Experience
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2 text-green-400" />
                120+ Services Completed
              </li>
            </ul>
          </div>

          {/* Services (somente os que não exigem licença) */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Handyperson Services</li>
              <li>Painting Services</li>
              <li>Professional Cleaning</li>
              <li>Carpentry Services</li>
              <li>Flooring Solutions</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">About Us</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white">Gallery</Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-white">Testimonials</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white">FAQ</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-orange-400" />
                74 Franklin St <br />
                Allston, MA
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-orange-400" />
                (781) 957-5684
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-orange-400" />
                contact@empireccorp.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-400 text-center">
          © 2024 Empire Corporation. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
