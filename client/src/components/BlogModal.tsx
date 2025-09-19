'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X, Calendar, User, Clock, ArrowRight } from "lucide-react";
import { companyInfo } from "@/lib/data";
import type { Product } from "@shared/schema";



interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    content?: string;
    author: string;
    date: string;
    readTime: string;
    category: string;
    imageUrl: string;
}

interface BlogModalProps {
    post: BlogPost;
    isOpen: boolean;
    onClose: () => void;
}

const BlogModal = ({ post, isOpen, onClose }: BlogModalProps) => {
    const fullContent = post.content || generateFullContent(post);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
                <div className="relative">
                    {/* Header with image */}
                    <div className="relative h-64 overflow-hidden rounded-t-lg">
                        <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-4 left-4">
                            <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                                {post.category}
                            </span>
                        </div>
                        <Button
                            onClick={onClose}
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-2 h-8 w-8 p-0 rounded-full"
                            aria-label="Close modal"
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        <DialogHeader className="mb-6">
                            <DialogTitle className="text-3xl font-bold text-neutral mb-4">
                                {post.title}
                            </DialogTitle>
                            <div className="flex items-center space-x-6 text-gray-600">
                                <div className="flex items-center space-x-2">
                                    <User className="w-4 h-4" />
                                    <span>{post.author}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{post.date}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Clock className="w-4 h-4" />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </DialogHeader>

                        <div
                            className="prose prose-lg max-w-none"
                            dangerouslySetInnerHTML={{ __html: fullContent }}
                        />

                        {/* Contact CTA */}
                        <div className="mt-8 p-6 bg-primary/5 rounded-lg border border-primary/20">
                            <h4 className="text-xl font-semibold text-neutral mb-2">
                                Interested in Our Solutions?
                            </h4>
                            <p className="text-gray-600 mb-4">
                                Contact us to learn more about our metal fabrication services and how we can help with your project.
                            </p>
                            <a
                                href={`https://wa.me/${companyInfo.contact.whatsapp.replace(/\s/g, "")}?text=Hi, I'm interested in ${post.title}. Please provide more details.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full"
                            >
                                <Button className="btn-primary">
                                    Get in Touch
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

// Generate full content for blog posts (you can replace this with actual content from your data)
const generateFullContent = (post: BlogPost): string => {
    const contentMap: { [key: string]: string } = {
        'fire-safety': `
      <p>In the ever-evolving landscape of building safety, fire-rated steel doors have emerged as critical components in protecting lives and property. At RJ10 Engineering, we're at the forefront of developing next-generation fire safety solutions that combine cutting-edge materials with smart technology integration.</p>
      
      <h3>Revolutionary Materials and Construction</h3>
      <p>Modern fire-rated steel doors utilize advanced materials that provide superior protection while maintaining aesthetic appeal. Our latest designs incorporate:</p>
      <ul>
        <li>High-grade steel alloys with enhanced fire resistance properties</li>
        <li>Intumescent sealing systems that expand under heat to create impermeable barriers</li>
        <li>Composite core materials that maintain structural integrity at extreme temperatures</li>
        <li>Precision-engineered hardware that functions reliably in emergency situations</li>
      </ul>
      
      <h3>Smart Technology Integration</h3>
      <p>The future of fire safety lies in intelligent systems that can respond dynamically to emergency situations. Our smart fire-rated doors feature:</p>
      <ul>
        <li>IoT sensors that monitor temperature, smoke, and structural stress in real-time</li>
        <li>Automated closing mechanisms triggered by fire detection systems</li>
        <li>Emergency override capabilities for evacuation scenarios</li>
        <li>Integration with building management systems for comprehensive safety monitoring</li>
      </ul>
      
      <h3>Compliance and Certification</h3>
      <p>All our fire-rated steel doors exceed international safety standards and are rigorously tested to ensure maximum protection. We maintain certifications from leading safety organizations and continuously update our designs to meet evolving regulations.</p>
      
      <h3>The RJ10 Engineering Advantage</h3>
      <p>Our commitment to innovation, quality, and safety sets us apart in the industry. We work closely with architects, builders, and safety professionals to deliver customized solutions that meet specific project requirements while ensuring the highest levels of protection.</p>
    `,
        'sustainable-manufacturing': `
      <p>At RJ10 Engineering, environmental responsibility is not just a commitment—it's integral to our manufacturing philosophy. Our comprehensive green initiatives are transforming how we approach metal fabrication while maintaining the highest quality standards.</p>
      
      <h3>Energy-Efficient Manufacturing Processes</h3>
      <p>We've revolutionized our production facility with state-of-the-art energy management systems:</p>
      <ul>
        <li>Solar panel installation covering 70% of our facility's energy needs</li>
        <li>LED lighting systems with motion sensors reducing energy consumption by 40%</li>
        <li>High-efficiency electric furnaces that minimize carbon footprint</li>
        <li>Smart HVAC systems optimized for energy conservation</li>
      </ul>
      
      <h3>Waste Reduction and Recycling</h3>
      <p>Our zero-waste initiative has achieved remarkable results in minimizing environmental impact:</p>
      <ul>
        <li>95% of metal scraps are recycled and reused in production</li>
        <li>Advanced cutting optimization software reduces material waste by 30%</li>
        <li>Water recycling systems for cooling and cleaning processes</li>
        <li>Partnerships with certified recycling facilities for responsible disposal</li>
      </ul>
      
      <h3>Sustainable Material Selection</h3>
      <p>We prioritize environmentally conscious material choices without compromising quality:</p>
      <ul>
        <li>Sourcing from suppliers with certified sustainable practices</li>
        <li>Preference for recycled content materials where applicable</li>
        <li>Use of eco-friendly coatings and finishes</li>
        <li>Life-cycle assessment for all major projects</li>
      </ul>
      
      <h3>Green Technology Innovation</h3>
      <p>Our investment in green technology continues to drive innovation in metal fabrication:</p>
      <ul>
        <li>Plasma cutting systems with reduced emissions</li>
        <li>Water-based cleaning solutions replacing harmful chemicals</li>
        <li>Automated systems reducing human error and material waste</li>
        <li>Digital documentation reducing paper consumption by 80%</li>
      </ul>
    `,
        'architectural-metalworks': `
      <p>Contemporary architecture demands innovative solutions that blend functionality with aesthetic excellence. At RJ10 Engineering, our architectural metalworks are redefining the possibilities of modern building design through precision engineering and creative vision.</p>
      
      <h3>Precision Laser-Cut Designs</h3>
      <p>Our advanced laser cutting technology enables the creation of intricate patterns and designs that were previously impossible:</p>
      <ul>
        <li>Complex geometric patterns with tolerances within 0.1mm</li>
        <li>Custom perforated panels for ventilation and privacy</li>
        <li>Decorative screens and facades with artistic elements</li>
        <li>Structural components with integrated aesthetic features</li>
      </ul>
      
      <h3>Innovative Material Applications</h3>
      <p>We work with a diverse range of materials to achieve unique architectural effects:</p>
      <ul>
        <li>Corten steel for weathering and natural patina effects</li>
        <li>Stainless steel with various finishes for modern aesthetics</li>
        <li>Aluminum alloys for lightweight structural applications</li>
        <li>Composite materials combining metal with other elements</li>
      </ul>
      
      <h3>Seamless Form and Function Integration</h3>
      <p>Our designs prioritize the harmony between aesthetic appeal and practical functionality:</p>
      <ul>
        <li>Load-bearing decorative elements that serve dual purposes</li>
        <li>Integrated lighting solutions within metal structures</li>
        <li>Climate-responsive designs for energy efficiency</li>
        <li>Modular systems allowing for future adaptability</li>
      </ul>
      
      <h3>Collaborative Design Process</h3>
      <p>We work closely with architects, designers, and construction teams to bring visions to life:</p>
      <ul>
        <li>3D modeling and visualization for design validation</li>
        <li>Prototype development for complex custom solutions</li>
        <li>Material testing and performance verification</li>
        <li>Installation support and quality assurance</li>
      </ul>
    `
    };

    // Create a simple key from the title for content mapping
    const key = post.title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');

    return contentMap[key] || contentMap['fire-safety'] || `
    <p>${post.excerpt}</p>
    <p>This is detailed content about ${post.title}. Our team at RJ10 Engineering continues to innovate in metal fabrication and architectural steel solutions.</p>
    <h3>Key Benefits</h3>
    <ul>
      <li>Premium quality materials and construction</li>
      <li>Industry-leading safety standards</li>
      <li>Custom solutions for unique requirements</li>
      <li>Expert installation and support</li>
    </ul>
    <p>Contact us today to learn more about how we can help with your project requirements.</p>
  `;
};

export default BlogModal;