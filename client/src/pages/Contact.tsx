import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { companyInfo } from "@/lib/data";
import { MapPin, Phone, Mail, Globe, Clock, Send } from "lucide-react";
import type { InsertContact } from "@shared/schema";

const productOptions = [
  { value: "fire-doors", label: "Fire Rated Steel Doors" },
  { value: "rolling-shutters", label: "Rolling Shutters" },
  { value: "metal-grills", label: "Metal Grills & Gates" },
  { value: "aluminium-windows", label: "Aluminium Windows & Doors" },
  { value: "invisible-grills", label: "Invisible Grills" },
  { value: "architectural-works", label: "Architectural Metal Works" },
  { value: "powder-coating", label: "Powder Coating Services" },
  { value: "peb-shed", label: "Hybrid PEB Shed" },
];

export default function Contact() {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema.extend({
      name: insertContactSchema.shape.name.min(2, "Name must be at least 2 characters"),
      email: insertContactSchema.shape.email.email("Invalid email address"),
      phone: insertContactSchema.shape.phone.min(10, "Phone number must be at least 10 digits"),
      message: insertContactSchema.shape.message.min(10, "Message must be at least 10 characters"),
    })),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      product: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We will contact you soon.",
      });
      form.reset();
      setTermsAccepted(false);
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Error sending message",
        description: error.message || "Please try again later.",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    if (!termsAccepted) {
      toast({
        variant: "destructive",
        title: "Terms and conditions",
        description: "Please accept the terms and conditions to continue.",
      });
      return;
    }
    contactMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-neutral mb-6">Get in Touch</h1>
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
                  <div className="text-gray-600">
                    {companyInfo.contact.phones.map((phone, index) => (
                      <div key={index}>{phone}</div>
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
                  <p className="text-gray-600">{companyInfo.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Globe className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral mb-1">Website</h4>
                  <p className="text-gray-600">{companyInfo.contact.website}</p>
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

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold text-neutral mb-6">Send us a Message</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Your full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="your@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+91 XXXXX XXXXX" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="product"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Product Interest</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a product" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {productOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message *</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={5} 
                          placeholder="Tell us about your project requirements..." 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="terms" 
                    checked={termsAccepted}
                    onCheckedChange={setTermsAccepted}
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    I agree to the{" "}
                    <a href="#" className="text-primary hover:underline">terms and conditions</a>
                    {" "}and{" "}
                    <a href="#" className="text-primary hover:underline">privacy policy</a>
                  </label>
                </div>

                <Button 
                  type="submit" 
                  disabled={contactMutation.isPending}
                  className="w-full btn-primary text-lg py-3"
                >
                  {contactMutation.isPending ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>

        </div>
      </div>
    </div>
  );
}
