export const companyInfo = {
  name: "RJ10 ENGINEERING",
  tagline: "Crafting Dreams in Steel",
  description: "Leading manufacturer of metal fabrication and architectural steel solutions. We combine engineering excellence with innovative design to deliver superior quality products for residential, commercial, and industrial applications.",
  address: {
    line1: "Head Office & Factory Address:",
    line2: "RJ10 ENGINEERING",
    line3: "Raipur, Chhattisgarh (C.G.) – 492099"
  },
  contact: {
    phones: ["+91 74897 99604", "+91 93028 34405", "+91 78776 01112"],
    whatsapp: "+91 74897 99604",
    email: "rj10engineering@gmail.com",
    website: "www.rj10engineering.com"
  },
  businessHours: {
    weekdays: "9:00 AM - 6:00 PM",
    saturday: "9:00 AM - 2:00 PM",
    sunday: "Closed"
  }
};

export const manufacturingProcesses = [
  {
    icon: "scissors",
    title: "CNC Shearing Machine",
    description: "Clean edge cutting for large sheet sizes with precision and efficiency"
  },
  {
    icon: "hammer",
    title: "Punching Machines", 
    description: "High-speed punching for louvers, slots, and custom perforations"
  },
  {
    icon: "flame",
    title: "Welding & Fabrication",
    description: "MIG, TIG, and Arc welding for structural and aesthetic joints"
  },
  {
    icon: "spray-can",
    title: "Powder Coating Plant",
    description: "In-house finishing facility for durable, attractive surface treatment"
  },
  {
    icon: "cogs",
    title: "Assembly & QC",
    description: "Ensuring fit, finish, and performance meet industry standards"
  },
  {
    icon: "truck",
    title: "Fast Delivery",
    description: "Quick turnaround times with reliable logistics and installation support"
  }
];

export const stats = [
  { value: "25+", label: "Years Experience" },
  { value: "1000+", label: "Projects Completed" },
  { value: "50+", label: "Product Categories" },
  { value: "100%", label: "Quality Assured" }
];

export const faqs = [
  {
    question: "What fire ratings do your steel doors offer?",
    answer: "Our fire-rated steel doors are available with ratings from 30 to 120 minutes, complying with national and international fire safety standards. We offer both single and double leaf variants with optional vision panels and panic bars."
  },
  {
    question: "Do you provide installation services?",
    answer: "Yes, we provide professional installation services for all our products. Our experienced team ensures proper fitting and compliance with safety standards. Installation is included in our comprehensive service package."
  },
  {
    question: "What warranty do you offer on your products?",
    answer: "We offer comprehensive warranty coverage on all our products. Structural components come with a 10-year warranty, while finishing and hardware have a 2-year warranty. Our powder coating services include a 5-year finish warranty."
  },
  {
    question: "Can you customize products according to our requirements?",
    answer: "Absolutely! We specialize in custom solutions tailored to your specific requirements. Our design team works closely with clients to create unique architectural metalworks, custom gates, and specialized industrial solutions."
  },
  {
    question: "What is the typical lead time for orders?",
    answer: "Lead times vary based on product complexity and order size. Standard products typically take 2-3 weeks, while custom fabrications may require 4-6 weeks. We provide detailed timelines during the quotation process."
  }
];

export const productCategories = [
  "Safety & Security",
  "Industrial Solutions", 
  "Architectural",
  "Surface Treatment"
];

export const authorizations = {
  vendors: [
    {
      name: "Major Infrastructure Companies",
      description: "Trusted vendor for India's leading infrastructure and industrial giants"
    },
    {
      name: "Quality-Conscious Organizations", 
      description: "Preferred supplier for organizations prioritizing excellence and timely delivery"
    }
  ],
  government: {
    title: "Government e-Marketplace (GeM)",
    description: "Registered and authorised vendor on Government e-Marketplace (GeM), compliant with all public procurement standards and capable of serving government contracts nationwide.",
    certification: "GeM Certified"
  }
};

export const machinery = [
  {
    name: "CNC Laser Cutting Machine",
    description: "Ultra-precise, clean cuts in mild steel, stainless steel, and aluminium"
  },
  {
    name: "CNC Press Brake (Bending Machine)", 
    description: "Ensures accurate, repeatable bends in sheet metal components"
  },
  {
    name: "CNC Shearing Machine",
    description: "Clean edge cutting for large sheet sizes with precision"
  },
  {
    name: "Punching Machines",
    description: "High-speed punching for louvers, slots, and custom perforations"
  },
  {
    name: "Welding & Fabrication Bay",
    description: "MIG, TIG, and Arc welding for structural and aesthetic joints"
  },
  {
    name: "Powder Coating & Anodizing Plant",
    description: "In-house finishing facility for durable, attractive surface treatment"
  }
];

// Static product data for the website
export const staticProducts = [
  {
    id: 1,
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
    imageUrl: "/attached_assets/FireSteelDoors.jpg",

    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  },
  {
    id: 2,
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
    imageUrl: "/attached_assets/RollingShutters.jpg",

    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  },
  {
    id: 3,
    name: "Metal Grills & Gates",
    category: "Safety & Security",
    description: "Custom-designed metal grills and gates that combine strength with visual appeal. From window grills to main gates and boundary fencing.",
    features: [
      "Custom laser-cut patterns",
      "Sliding and swing gate systems",
      "Anti-corrosive coatings",
      "Security with style",
      "Decorative or industrial designs available"
    ],
    imageUrl: "/attached_assets/MetalGates.jpg",
    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  },
  {
    id: 4,
    name: "Aluminium System Windows & Doors",
    category: "Architectural",
    description: "Premium aluminium system windows and doors that provide elegance, durability, and performance. Perfect for modern residential, commercial, and high-rise buildings.",
    features: [
      "Sliding, casement, tilt & turn styles",
      "Thermal break options",
      "Glazing flexibility (single, double, laminated)",
      "Weather & sound insulation", 
      "Available in anodized or powder-coated finishes"
    ],
    imageUrl: "/attached_assets/AluminiumWindows.jpg",


    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  },
  {
    id: 5,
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
    imageUrl: "/attached_assets/InvisibleGrills.jpg",

    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  },
  {
    id: 6,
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
    imageUrl: "/attached_assets/ArchitecturalMetal.jpg",

    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  },
  {
    id: 7,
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
    imageUrl: "/attached_assets/PowderCoating.jpg",

    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  },
  {
    id: 8,
    name: "Hybrid PEB Shed",
    category: "Industrial Solutions", 
    description: "Perfect blend of Pre-Engineered Building (PEB) technology with conventional steel construction. Designed for speed, strength, and cost-efficiency.",
    features: [
      "Combines PEB + RCC or custom steel framing",
      "Fast-track erection & cost-efficient",
      "Suitable for large span & heavy-load applications",
      "Custom finishes & cladding options",
      "Low maintenance, long life"
    ],
    imageUrl: "/attached_assets/HybridPEBShed.jpg",

    specifications: [
      "Material: Galvanized Steel",
      "Finish: Powder-coated",
      "Compliance: UL, BS EN",
      "Core: Honeycomb / Rockwool / Steel Reinforced",
    ],

    gallery: [
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
      "attached_assets/FireSteelDoors.jpg",
    ], // ✅ gallery added here
  }
];

// Add this blog data to your existing data.ts file

export const blogPosts = [
  {
    id: 1,
    title: "The Future of Fire Safety: Advanced Fire-Rated Steel Doors",
    excerpt: "Explore how modern fire-rated steel doors are revolutionizing building safety with advanced materials, smart technology integration, and enhanced aesthetic appeal while maintaining superior fire protection standards.",
    content: "Full blog content here...",
    imageUrl: "/attached_assets/blog-fire-doors.png",
    category: "Safety & Security",
    author: "RJ10 Engineering Team",
    date: "March 15, 2024",
    readTime: "5 min read",
    tags: ["Fire Safety", "Steel Doors", "Building Safety"]
  },
  {
    id: 2,
    title: "Sustainable Manufacturing: Our Green Initiatives in Metal Fabrication",
    excerpt: "Learn about RJ10 Engineering's commitment to environmental sustainability through energy-efficient manufacturing processes, waste reduction strategies, and eco-friendly powder coating technologies.",
    content: "Full blog content here...",
    imageUrl: "/attached_assets/blog-sustainability.png",
    category: "Industrial Solutions",
    author: "Environmental Team",
    date: "March 10, 2024",
    readTime: "7 min read",
    tags: ["Sustainability", "Green Manufacturing", "Environment"]
  },
  {
    id: 3,
    title: "Architectural Metal Works: Transforming Modern Building Design",
    excerpt: "Discover how contemporary architectural metalworks are reshaping modern construction with innovative designs, laser-cut precision, and seamless integration of form and function.",
    content: "Full blog content here...",
    imageUrl: "/attached_assets/blog-architecture.png",
    category: "Architectural",
    author: "Design Team",
    date: "March 5, 2024",
    readTime: "6 min read",
    tags: ["Architecture", "Design", "Metal Works"]
  },
  {
    id: 4,
    title: "Quality Control in Metal Fabrication: Our Testing Standards",
    excerpt: "An in-depth look at our rigorous quality control processes, testing methodologies, and certification standards that ensure every product meets international quality benchmarks.",
    content: "Full blog content here...",
    imageUrl: "/attached_assets/blog-quality.png",
    category: "Industrial Solutions",
    author: "QC Team",
    date: "February 28, 2024",
    readTime: "8 min read",
    tags: ["Quality Control", "Testing", "Standards"]
  },
  {
    id: 5,
    title: "Smart Security Solutions: IoT Integration in Modern Gate Systems",
    excerpt: "Explore how Internet of Things (IoT) technology is being integrated into modern gate and security systems, offering enhanced control, monitoring, and automation capabilities.",
    content: "Full blog content here...",
    imageUrl: "/attached_assets/blog-smart-security.png",
    category: "Safety & Security",
    author: "Tech Team",
    date: "February 20, 2024",
    readTime: "5 min read",
    tags: ["IoT", "Smart Security", "Automation"]
  },
  {
    id: 6,
    title: "Powder Coating vs Traditional Paint: The Superior Choice",
    excerpt: "Compare the benefits of powder coating over traditional painting methods, including durability, environmental impact, finish quality, and long-term cost effectiveness.",
    content: "Full blog content here...",
    imageUrl: "/attached_assets/blog-powder-coating.png",
    category: "Surface Treatment",
    author: "Finishing Team",
    date: "February 15, 2024",
    readTime: "6 min read",
    tags: ["Powder Coating", "Surface Treatment", "Finishing"]
  }
];
