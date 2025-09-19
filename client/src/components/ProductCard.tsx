import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Info } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group flex flex-col h-full">
      <img 
        src={product.imageUrl} 
        alt={product.name}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
      />
      <CardContent className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-neutral mb-3">{product.name}</h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
          {product.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="secondary">{product.category}</Badge>
          {product.features.slice(0, 2).map((feature, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {feature.length > 20 ? `${feature.substring(0, 20)}...` : feature}
            </Badge>
          ))}
        </div>
        <Link href={`/products/${product.id}`} className="mt-auto">
          <Button className="w-full btn-primary">
            <Info className="w-4 h-4 mr-2" />
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}