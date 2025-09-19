import { products, contacts, type Product, type InsertProduct, type Contact, type InsertContact } from "@shared/schema";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  
  // Contacts
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
}

export class MemStorage implements IStorage {
  private products: Map<number, Product>;
  private contacts: Map<number, Contact>;
  private currentProductId: number;
  private currentContactId: number;

  constructor() {
    this.products = new Map();
    this.contacts = new Map();
    this.currentProductId = 1;
    this.currentContactId = 1;
    
    // Initialize with RJ10 Engineering products from the PDF
    this.initializeProducts();
  }

  private initializeProducts() {
    const initialProducts: Omit<Product, 'id'>[] = [
      {
        name: "Fire Rated Steel Doors",
        category: "Safety & Security",
        description: "High-performance fire-rated steel doors designed to resist fire, smoke, and heat. Ideal for commercial, industrial, and residential use, these doors ensure safety while maintaining aesthetics.",
        features: [
          "Fire ratings from 30 to 120 minutes",
          "Single/Double leaf options",
          "Panic bar and vision glass availability", 
          "Powder-coated finish",
          "Acoustic insulation options"
        ],
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Material: High-grade steel | Fire Rating: 30-120 minutes | Finish: Powder coated | Installation: Professional"
      },
      {
        name: "Rolling Shutters",
        category: "Industrial Solutions",
        description: "Robust security and ease of use for industrial and commercial properties. Available in manual and motorized versions with perforated, transparent, and insulated options.",
        features: [
          "Motorized & manual options",
          "Insulated & see-through designs",
          "Powder-coated corrosion-resistant finish",
          "Heavy-duty interlocked slats",
          "Remote or switch control operation"
        ],
        imageUrl: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Material: Galvanized steel | Operation: Manual/Motorized | Control: Remote/Switch | Finish: Powder coated"
      },
      {
        name: "Metal Grills & Designer Gates",
        category: "Architectural",
        description: "Custom-designed metal grills and gates that combine strength with visual appeal. From window grills to main gates and boundary fencing, offering elegant, secure solutions.",
        features: [
          "Custom laser-cut patterns",
          "Sliding and swing gate systems",
          "Anti-corrosive coatings",
          "Security with style",
          "Decorative or industrial designs available"
        ],
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Material: High-grade steel/iron | Finish: Anti-corrosive coating | Design: Custom laser-cut | Installation: Professional"
      },
      {
        name: "Aluminium System Windows & Doors",
        category: "Architectural",
        description: "Premium aluminium system windows and doors providing elegance, durability, and performance. Perfect for modern residential, commercial, and high-rise buildings.",
        features: [
          "Sliding, casement, tilt & turn styles",
          "Thermal break options",
          "Glazing flexibility (single, double, laminated)",
          "Weather & sound insulation",
          "Available in anodized or powder-coated finishes"
        ],
        imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Material: Premium aluminium | Glazing: Single/Double/Laminated | Finish: Anodized/Powder coated | Insulation: Thermal & Sound"
      },
      {
        name: "Invisible Grills",
        category: "Safety & Security", 
        description: "Modern, elegant alternative to traditional window grills, especially suited for high-rise apartments and balconies. Made from high-tensile stainless steel cables.",
        features: [
          "316-grade stainless steel cables",
          "Corrosion-resistant and rustproof",
          "Child-safe and pet-safe",
          "Elegant, minimal design",
          "Ideal for windows, balconies, terraces"
        ],
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Material: 316-grade stainless steel | Design: Nearly invisible | Safety: Child & pet safe | Application: Windows, balconies, terraces"
      },
      {
        name: "Architectural Metal Works",
        category: "Architectural",
        description: "Premium architectural metalworks including designer railings, partitions, louvers, cladding, staircases, and custom furniture for luxury villas and commercial spaces.",
        features: [
          "Decorative railings & panels",
          "Facade cladding & louvers", 
          "Interior partitions & canopies",
          "Metal furniture & pergolas",
          "Laser-cut customizations"
        ],
        imageUrl: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Material: Premium metals | Fabrication: Laser-cut, CNC, custom | Design: Aesthetic with structural integrity | Application: Luxury & commercial spaces"
      },
      {
        name: "Powder Coating & Anodizing Services",
        category: "Surface Treatment",
        description: "In-house powder coating and anodizing plant ensuring superior finish, protection, and longevity. Wide color palette and texture range in both matte and glossy finishes.",
        features: [
          "Durable, scratch-resistant finishes",
          "Wide color & texture options",
          "Corrosion protection",
          "Uniform coating with quality control",
          "In-house facility ensures consistency & speed"
        ],
        imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Process: Powder coating & anodizing | Finish: Matte/Glossy | Colors: Wide palette | Quality: Scratch-resistant, uniform coating"
      },
      {
        name: "Hybrid PEB Shed",
        category: "Industrial Solutions",
        description: "Perfect blend of Pre-Engineered Building technology with conventional steel construction. Designed for speed, strength, and cost-efficiency for industrial applications.",
        features: [
          "Combines PEB + RCC or custom steel framing",
          "Fast-track erection & cost-efficient",
          "Suitable for large span & heavy-load applications",
          "Custom finishes & cladding options",
          "Low maintenance, long life",
          "Ideal for industrial, commercial, & agro projects"
        ],
        imageUrl: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        specifications: "Construction: PEB + conventional steel | Application: Large span, heavy-load | Erection: Fast-track | Maintenance: Low, long life"
      }
    ];

    initialProducts.forEach(product => {
      const id = this.currentProductId++;
      this.products.set(id, { ...product, id });
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      product => product.category === category
    );
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = this.currentContactId++;
    const contact: Contact = { 
      id, 
      name: insertContact.name,
      email: insertContact.email,
      phone: insertContact.phone,
      product: insertContact.product || null,
      message: insertContact.message,
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }
}

export const storage = new MemStorage();
