import { companyInfo } from "@/lib/data";
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">{companyInfo.name}</h3>
              <p className="text-gray-300">{companyInfo.tagline}</p>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {companyInfo.description}
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/RJ10ENGINEERING/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-primary w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-primary w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/rj10engineering/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Rest of your footer content remains the same */}
          {/* Get in Touch with Us Section */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Get in Touch with Us</h4>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h5 className="font-semibold text-white mb-1">{companyInfo.address.line1}</h5>
                  <p className="text-gray-300 text-sm">
                    {companyInfo.address.line2}<br/>
                    {companyInfo.address.line3}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h5 className="font-semibold text-white mb-1">Contact Numbers</h5>
                  <div className="text-gray-300 text-sm space-y-1">
                    {companyInfo.contact.phones.map((phone, index) => (
                      <div key={index}>
                        <a href={`tel:${phone}`} className="hover:text-white transition-colors">
                          {phone}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h5 className="font-semibold text-white mb-1">Email</h5>
                  <a href={`mailto:${companyInfo.contact.email}`} className="text-gray-300 text-sm hover:text-white transition-colors">
                    {companyInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Globe className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h5 className="font-semibold text-white mb-1">Website</h5>
                  <a href={`https://${companyInfo.contact.website}`} target="_blank" rel="noopener noreferrer" className="text-gray-300 text-sm hover:text-white transition-colors">
                    {companyInfo.contact.website}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Our Products</h4>
            <ul className="space-y-3">
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Fire Rated Steel Doors</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Rolling Shutters</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Metal Grills & Gates</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Aluminium Windows</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Invisible Grills</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Architectural Works</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-white transition-colors">Products</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              <li><a href={`https://wa.me/${companyInfo.contact.whatsapp.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">WhatsApp</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2025 RJ10 Engineering. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}