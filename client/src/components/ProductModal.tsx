import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MessageCircle, X } from "lucide-react";
import { companyInfo } from "@/lib/data";
import type { Product } from "@shared/schema";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  return (
    <Dialog open={!!product} onOpenChange={onClose}>
      <DialogContent className="max-w-xl p-4 sm:p-6">
        {/* Accessibility description (hidden) */}
        <DialogDescription className="sr-only">
          Details about {product.name}
        </DialogDescription>

        {/* Close button */}
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 h-8 w-8 p-0 rounded-full"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </Button>

        <DialogHeader className="mb-3">
          <DialogTitle className="text-xl sm:text-2xl font-bold text-neutral">
            {product.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-48 object-cover rounded-lg" 
          />

          <div className="space-y-3">
            <p className="text-sm sm:text-base text-gray-600">
              {product.description}
            </p>

            <div className="space-y-2">
              <h4 className="font-medium text-gray-800">Features:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature.replace(/^\[[x ]\]\s*/, '')}</li>
                ))}
              </ul>
            </div>

            {product.specifications?.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-gray-800">Specifications:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  {product.specifications.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <a
          href={`https://wa.me/${companyInfo.contact.whatsapp.replace(/\s/g, "")}?text=Hi, I'm interested in ${product.name}. Please provide more details.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full"
        >
          <Button className="w-full btn-primary">
            <MessageCircle className="w-4 h-4 mr-2" />
            Get Quote via WhatsApp
          </Button>
        </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}