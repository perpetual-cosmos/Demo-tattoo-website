import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    tattooStyle: '',
    preferredDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `Hi! I'd like to book a tattoo appointment.%0A%0AName: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0APreferred Date: ${formData.preferredDate}%0ATattoo Style: ${formData.tattooStyle}%0A%0AMessage: ${formData.message}`;
    
    // Open WhatsApp
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
    
    toast({
      title: "Message Prepared!",
      description: "WhatsApp should open with your message ready to send.",
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Studio Location",
      details: "123 Art Street, Creative District, Los Angeles, CA 90210",
      action: "Get Directions"
    },
    {
      icon: Phone,
      title: "Phone Number",
      details: "+1 (555) 123-TATT",
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email Address",
      details: "hello@alexinktattoo.com",
      action: "Send Email"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: "Tue-Sat: 10AM-8PM, Sun: 12PM-6PM, Closed Mondays",
      action: ""
    }
  ];

  return (
    <section className="py-20 bg-hero" id="contact">
      <div className="section-container">
        <h2 className="section-title text-gradient">Get In Touch</h2>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <Card className="glass-card border-border/30">
            <CardHeader>
              <CardTitle className="text-2xl text-gradient flex items-center gap-3">
                <MessageCircle className="w-6 h-6" />
                Book Your Appointment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-muted/50 border-border"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone *</label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="bg-muted/50 border-border"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-muted/50 border-border"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Date</label>
                    <Input
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      className="bg-muted/50 border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Tattoo Style</label>
                    <Input
                      name="tattooStyle"
                      value={formData.tattooStyle}
                      onChange={handleInputChange}
                      className="bg-muted/50 border-border"
                      placeholder="e.g. Black & Grey, Color, Minimal"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="bg-muted/50 border-border"
                    placeholder="Tell us about your tattoo idea, size, placement, and any references you have..."
                  />
                </div>
                
                <Button type="submit" className="premium-button w-full">
                  Send Message via WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="glass-card border-border/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-gradient">Studio Information</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{info.details}</p>
                        {info.action && (
                          <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
                            {info.action} →
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card className="glass-card border-border/30">
              <CardContent className="p-0">
                <div className="aspect-[16/10] bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
                    <p className="text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">123 Art Street, Creative District</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                className="premium-button"
                onClick={() => window.open('https://wa.me/1234567890', '_blank')}
              >
                WhatsApp Chat
              </Button>
              <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => window.open('tel:+15551234567', '_self')}
              >
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;