import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { X } from "lucide-react";
import portfolio1 from "@/assets/tattoo-portfolio-1.jpg";
import portfolio2 from "@/assets/tattoo-portfolio-2.jpg";
import portfolio3 from "@/assets/tattoo-portfolio-3.jpg";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Black & Grey", "Color", "Minimal", "Traditional"];

  const tattooPortfolio = [
    {
      id: 1,
      image: portfolio1,
      title: "Rose Portrait",
      category: "Black & Grey",
      description: "Intricate black and grey rose with detailed shading"
    },
    {
      id: 2,
      image: portfolio2,
      title: "Dragon Sleeve",
      category: "Color",
      description: "Traditional Japanese dragon with vibrant colors"
    },
    {
      id: 3,
      image: portfolio3,
      title: "Geometric Lines",
      category: "Minimal",
      description: "Clean geometric design with precise linework"
    },
    {
      id: 4,
      image: portfolio1,
      title: "Portrait Study",
      category: "Black & Grey",
      description: "Realistic portrait with fine detail work"
    },
    {
      id: 5,
      image: portfolio2,
      title: "Traditional Eagle",
      category: "Traditional",
      description: "Classic American traditional eagle design"
    },
    {
      id: 6,
      image: portfolio3,
      title: "Minimalist Arrow",
      category: "Minimal",
      description: "Simple yet elegant arrow design"
    }
  ];

  const filteredPortfolio = selectedCategory === "All" 
    ? tattooPortfolio 
    : tattooPortfolio.filter(item => item.category === selectedCategory);

  return (
    <section className="bg-section py-20" id="gallery">
      <div className="section-container">
        <h2 className="section-title text-gradient">Our Gallery</h2>
        
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "secondary"}
              className={`cursor-pointer px-6 py-2 text-sm font-medium transition-all ${
                selectedCategory === category 
                  ? "bg-primary text-primary-foreground gold-glow" 
                  : "hover:bg-primary/20"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPortfolio.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <div className="tattoo-card group">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-6 left-6 right-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-300">{item.description}</p>
                    <Badge className="mt-2 bg-primary/20 text-primary border-primary">
                      {item.category}
                    </Badge>
                  </div>
                </div>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl bg-background border-border">
                <div className="grid md:grid-cols-2 gap-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gradient">{item.title}</h3>
                    <Badge className="bg-primary/20 text-primary border-primary">
                      {item.category}
                    </Badge>
                    <p className="text-muted-foreground">{item.description}</p>
                    <div className="space-y-2">
                      <p className="font-medium">Style: {item.category}</p>
                      <p className="font-medium">Session Time: 3-4 hours</p>
                      <p className="font-medium">Healing Time: 2-3 weeks</p>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;