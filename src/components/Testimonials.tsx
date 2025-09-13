import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      rating: 5,
      text: "Alex created the most beautiful rose tattoo on my forearm. The detail and shading are incredible. Professional, clean studio and amazing attention to hygiene. Highly recommended!",
      style: "Black & Grey Rose"
    },
    {
      id: 2,
      name: "Michael Torres",
      rating: 5,
      text: "Been going to Alex for 3 years now. He's done my full sleeve and each session was perfect. Takes time to understand exactly what you want and delivers beyond expectations.",
      style: "Full Sleeve"
    },
    {
      id: 3,
      name: "Emma Johnson",
      rating: 5,
      text: "First tattoo experience and Alex made it so comfortable. Explained everything, very patient, and the result is exactly what I dreamed of. The studio is spotless and professional.",
      style: "Minimalist Design"
    },
    {
      id: 4,
      name: "David Kim",
      rating: 5,
      text: "The custom dragon design Alex created for me is a masterpiece. The colors are vibrant and the attention to detail is phenomenal. Worth every penny!",
      style: "Japanese Dragon"
    },
    {
      id: 5,
      name: "Lisa Martinez",
      rating: 5,
      text: "Alex's geometric work is unmatched. Perfect lines, symmetrical designs, and healed beautifully. The whole experience was professional from consultation to aftercare.",
      style: "Geometric Pattern"
    },
    {
      id: 6,
      name: "James Wilson",
      rating: 5,
      text: "Amazing artist! The portrait tattoo of my daughter came out incredibly realistic. Alex captured every detail perfectly. Couldn't be happier with the result.",
      style: "Portrait Realism"
    }
  ];

  return (
    <section className="py-20 bg-section" id="testimonials">
      <div className="section-container">
        <h2 className="section-title text-gradient">What Clients Say</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="glass-card border-border/30 hover:gold-glow transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                <blockquote className="text-muted-foreground mb-6 italic">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="space-y-2">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-primary font-medium">{testimonial.style}</div>
                </div>
                
                <div className="absolute top-6 right-6 text-6xl text-primary/10 font-serif group-hover:text-primary/20 transition-colors">
                  "
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;