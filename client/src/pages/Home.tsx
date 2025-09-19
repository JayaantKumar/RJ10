'use client';

import { useState } from 'react';
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import ContactSection from "@/components/ContactSection";
import AuthorizationsSection from "@/components/AuthorizationsSection";
import BlogModal from "@/components/BlogModal"; // Import the new BlogModal component
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import MapSection from '@/components/MapSection';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { stats, manufacturingProcesses, faqs, staticProducts, companyInfo, blogPosts } from "@/lib/data";
import { Scissors, Hammer, Flame, SprayCan, ServerCog, Truck, MessageCircle, CheckCircle, Calendar, User, ArrowRight } from "lucide-react";

const iconMap = {
  scissors: Scissors,
  hammer: Hammer,
  flame: Flame,
  "spray-can": SprayCan,
  cogs: ServerCog,
  truck: Truck
};

export default function Home() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const featuredProducts = staticProducts.slice(0, 4);
  const featuredBlogPosts = blogPosts.slice(0, 3);

  const handleReadMore = (post: any) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
  };

  return (
    <div className="min-h-screen">
      <Hero />

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral mb-6">Our Product Range</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive metal fabrication and architectural steel solutions designed for safety, durability, and aesthetic excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg flex flex-col h-full">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 h-48 flex items-center justify-center">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-contain p-4 mx-auto"
                      />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-neutral mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {product.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="text-primary w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={`https://wa.me/${companyInfo.contact.whatsapp.replace(/\s/g, '')}?text=Hi, I'm interested in ${product.name}. Please provide more details.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-auto"
                    >
                      <Button className="w-full btn-primary">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Get Quote
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#products" className="inline-block">
              <Button className="btn-primary text-lg px-8 py-4">
                View All Products
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Manufacturing Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral mb-6">Our Manufacturing Excellence</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art facilities and advanced manufacturing processes ensure precision and quality in every product
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {manufacturingProcesses.map((process, index) => {
              const IconComponent = iconMap[process.icon as keyof typeof iconMap];
              return (
                <div key={index} className="text-center p-6">
                  <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-primary w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral mb-3">{process.title}</h3>
                  <p className="text-gray-600">{process.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Products Section */}
      <ProductsSection />

      {/* Authorizations Section */}
      <AuthorizationsSection />

      {/* Contact Section */}
      <ContactSection />

      {/*MapSection */}
            <MapSection />



      {/* Blog Section - Updated with Modal Functionality */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral mb-6">Latest Insights</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest trends in metal fabrication, industry insights, and project showcases
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBlogPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg flex flex-col h-full">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 h-48 flex items-center justify-center">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-neutral mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <span className="text-primary font-medium">{post.readTime}</span>
                    </div>

                    <Button 
                      variant="outline" 
                      className="w-full group-hover:bg-primary group-hover:text-white transition-colors"
                      onClick={() => handleReadMore(post)}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="btn-primary text-lg px-8 py-4">
              View All Articles
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Common questions about our products and services
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg border px-6">
                <AccordionTrigger className="text-left font-semibold text-neutral hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Blog Modal */}
      {selectedPost && (
        <BlogModal
          post={selectedPost}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}