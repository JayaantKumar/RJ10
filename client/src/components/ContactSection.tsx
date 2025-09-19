import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { companyInfo } from "@/lib/data";
import { MapPin, Phone, Mail, Globe, Clock, MessageCircle } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral mb-6">Get in Touch</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to discuss your project? Contact us for a free consultation and quote
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-neutral mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral mb-1">{companyInfo.address.line1}</h4>
                  <p className="text-gray-600">
                    {companyInfo.address.line2}<br/>
                    {companyInfo.address.line3}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Phone className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral mb-1">Phone Numbers</h4>
                  <div className="text-gray-600 space-y-1">
                    {companyInfo.contact.phones.map((phone, index) => (
                      <div key={index}>
                        <a href={`tel:${phone}`} className="hover:text-primary transition-colors">
                          {phone}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Mail className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral mb-1">Email</h4>
                  <a href={`mailto:${companyInfo.contact.email}`} className="text-gray-600 hover:text-primary transition-colors">
                    {companyInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Globe className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral mb-1">Website</h4>
                  <a href={`https://${companyInfo.contact.website}`} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors">
                    {companyInfo.contact.website}
                  </a>
                </div>
              </div>
            </div>

            <Card className="mt-8">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Clock className="text-primary w-5 h-5 mr-2" />
                  <h4 className="font-semibold text-neutral">Business Hours</h4>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Monday - Friday:</div>
                  <div>{companyInfo.businessHours.weekdays}</div>
                  <div>Saturday:</div>
                  <div>{companyInfo.businessHours.saturday}</div>
                  <div>Sunday:</div>
                  <div>{companyInfo.businessHours.sunday}</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Action */}
          <div>
            <h3 className="text-2xl font-bold text-neutral mb-6">Connect With Us</h3>
            
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <MessageCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-neutral mb-2">Quick Response via WhatsApp</h4>
                  <p className="text-gray-600 mb-6">
                    Get instant quotes and project consultations through WhatsApp. 
                    Our team is ready to help you with your metal fabrication needs.
                  </p>
                </div>

                <div className="space-y-4">
                  <a 
                    href={`https://wa.me/${companyInfo.contact.whatsapp.replace(/\s/g, '')}?text=Hi, I'm interested in your metal fabrication services. Please provide more information.`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full btn-primary text-lg py-6">
                      <MessageCircle className="w-5 h-5 mr-3" />
                      Start WhatsApp Chat
                    </Button>
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                    <a href={`tel:${companyInfo.contact.phones[0]}`}>
                      <Button variant="outline" className="w-full">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </a>
                    <a href={`mailto:${companyInfo.contact.email}`}>
                      <Button variant="outline" className="w-full">
                        <Mail className="w-4 h-4 mr-2" />
                        Send Email
                      </Button>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-neutral mb-3">Why Choose RJ10 Engineering?</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Trusted by major corporations and government agencies</li>
                <li>• In-house manufacturing with advanced machinery</li>
                <li>• Quality certifications and GeM registration</li>
                <li>• Pan-India service with timely delivery</li>
                <li>• Custom solutions for every project requirement</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}