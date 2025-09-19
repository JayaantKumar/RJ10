import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Award, CheckCircle, Building2 } from "lucide-react";
import { authorizations } from "@/lib/data";


export default function AuthorizationsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-neutral mb-6">Our Esteemed Clients & Authorizations</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by India's most respected organizations and authorized for government contracts nationwide
          </p>
        </div>

        {/* Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Trusted Clients */}
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-primary/20 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                  <Award className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-neutral">Trusted by Industry Leaders</h3>
              </div>

              <div className="space-y-4 mb-6">
                {/* Text-based trust indicators */}
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-neutral mb-1">Major Infrastructure Companies</h4>
                    <p className="text-gray-600 text-sm">Larsen & Toubro, Shapoorji Pallonji, and other industry giants</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-neutral mb-1">Leading Cement Manufacturers</h4>
                    <p className="text-gray-600 text-sm">JK Lakshmi Cement, Adani Cement, Nuvoco - trusted for quality</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-neutral mb-1">Mining & Steel Giants</h4>
                    <p className="text-gray-600 text-sm">SAIL, Vedanta - preferred vendor for industrial solutions</p>
                  </div>
                </div>
              </div>

              {/* Company Logos */}
              <div className="grid grid-cols-3 gap-6 items-center">
                {[
                  { src: "/logos/lnt.png", alt: "L&T" },
                  { src: "/logos/shapoorji.png", alt: "Shapoorji" },
                  { src: "/logos/jk.jpg", alt: "JK Cement" },
                  { src: "/logos/adani.jpg", alt: "Adani" },
                  { src: "/logos/nvuoco.jpg", alt: "Nuvoco" },
                  { src: "/logos/sail.png", alt: "SAIL" },
                  { src: "/logos/vedanta.jpg", alt: "Vedanta" },
                ].map((logo, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-white shadow-md flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="h-16 max-h-20 object-contain transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>

            </CardContent>
          </Card>

          {/* Government Authorization */}
          <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-accent/20 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                  <Shield className="text-accent w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-neutral">Government Authorization</h3>
              </div>

              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <Award className="text-accent w-6 h-6 mr-3" />
                  <h4 className="text-xl font-bold text-neutral">{authorizations.government.title}</h4>
                </div>
                <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent border-accent/20">
                  {authorizations.government.certification}
                </Badge>
              </div>

              <div className="p-4 bg-white/50 rounded-lg mb-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {authorizations.government.description}
                </p>
              </div>

              {/* GeM Certificate Image */}
              <div className="flex justify-center">
                <img src="/logos/gemCert.png" alt="GeM Certificate" className="h-24 object-contain" />
              </div>

              <div className="mt-6 flex items-center justify-center">
                <div className="bg-gradient-to-r from-accent to-primary text-white px-6 py-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5" />
                    <span className="font-semibold">GeM Verified Vendor</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="text-primary w-8 h-8" />
            </div>
            <h4 className="font-bold text-neutral mb-2">Quality Assured</h4>
            <p className="text-gray-600 text-sm">ISO compliant processes</p>
          </div>

          <div className="text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="text-primary w-8 h-8" />
            </div>
            <h4 className="font-bold text-neutral mb-2">Government Approved</h4>
            <p className="text-gray-600 text-sm">GeM registered vendor</p>
          </div>

          <div className="text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="text-primary w-8 h-8" />
            </div>
            <h4 className="font-bold text-neutral mb-2">Industry Recognition</h4>
            <p className="text-gray-600 text-sm">Trusted by major corporations</p>
          </div>

          <div className="text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Building2 className="text-primary w-8 h-8" />
            </div>
            <h4 className="font-bold text-neutral mb-2">Pan-India Service</h4>
            <p className="text-gray-600 text-sm">Nationwide project capability</p>
          </div>
        </div>
      </div>
    </section>
  );
}