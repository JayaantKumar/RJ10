import { Button } from "@/components/ui/button";
import { MessageCircle, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { companyInfo } from "@/lib/data";
import { useState, useEffect } from "react";

const productImages = [
  {
    url: "/attached_assets/FireSteelDoors.jpg",
    title: "Fire Rated Steel Doors"
  },
  {
    url: "/attached_assets/RollingShutters.jpg",
    title: "Rolling Shutters"
  },
  {
    url: "/attached_assets/MetalGates.jpg",
    title: "Metal Grills & Gates"
  },
  {
    url: "/attached_assets/AluminiumWindows.jpg",
    title: "Aluminium Windows"
  },
  {
    url: "/attached_assets/MetalFabricration.jpg",
    title: "Metal Fabrication"
  }
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === productImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextImage = () => {
    setCurrentImageIndex(currentImageIndex === productImages.length - 1 ? 0 : currentImageIndex + 1);
  };

  const prevImage = () => {
    setCurrentImageIndex(currentImageIndex === 0 ? productImages.length - 1 : currentImageIndex - 1);
  };

  return (
    <section className="relative">
      <div
        className="h-[600px] bg-cover bg-center bg-gray-900 flex items-center justify-center relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      >
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center h-full">

          {/* Main Content */}
          <div className="lg:col-span-2 text-center lg:text-left text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Engineering Excellence <span className="text-accent">Redefined</span>
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Metal Fabrication & Architectural Steel Solutions
            </p>
            <p className="text-lg mb-8 opacity-80 max-w-2xl">
              From fire-rated steel doors to premium architectural metalworks, we craft precision-engineered solutions that combine strength, safety, and aesthetic excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href={`https://wa.me/${companyInfo.contact.whatsapp.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer">
                <Button className="btn-primary text-lg px-8 py-4">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Now
                </Button>
              </a>
              <Link href="/#products">
                <Button
                  variant="outline"
                  className="btn-secondary text-lg px-8 py-4 bg-transparent border-white text-white hover:bg-white hover:text-neutral"
                  onClick={() => {
                    const productsSection = document.getElementById("products");
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  <Play className="w-5 h-5 mr-2" />
                  View Products
                </Button>

              </Link>
            </div>
          </div>

          {/* Product Image Carousel */}
          <div className="hidden lg:block relative">
            <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-2xl">
              <img
                src={productImages[currentImageIndex].url}
                alt={productImages[currentImageIndex].title}
                className="w-full h-full object-contain transition-opacity duration-500"
              />

              {/* Navigation buttons */}
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image title overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <h3 className="text-white font-semibold text-lg">{productImages[currentImageIndex].title}</h3>
              </div>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {productImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${index === currentImageIndex ? 'bg-accent' : 'bg-white/50'
                    }`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
