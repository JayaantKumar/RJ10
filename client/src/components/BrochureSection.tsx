import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, FileText, Eye, MapPin, Phone, Mail, Globe } from "lucide-react";
import { companyInfo } from "@/lib/data";

export default function BrochureSection() {
  const handleDownloadBrochure = () => {
    // Create a link to download the PDF
    const link = document.createElement('a');
    link.href = '/attached_assets/RJ0.pdf';
    link.download = 'RJ10.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewBrochure = () => {
    window.open('/attached_assets/RJ10.pdf', '_blank');
  };

  return (
    <section className="bg-gradient-to-r from-primary to-accent py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between text-white">
          
          {/* Left side - Brochure info */}
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="text-white w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Download Our Product Brochure</h3>
              <p className="text-white/90 text-sm">
                Complete catalog with specifications and features • PDF • 2.1 MB
              </p>
            </div>
          </div>

          {/* Right side - Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleViewBrochure} variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Eye className="w-4 h-4 mr-2" />
              View Online
            </Button>
            <Button onClick={handleDownloadBrochure} className="bg-white text-primary hover:bg-white/90">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}