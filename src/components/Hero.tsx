import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tattoo.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="home">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in-up">
          <span className="text-gradient">Express Yourself</span>
          <br />
          <span className="text-foreground">Through Art That Lasts Forever</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-12 text-muted-foreground max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Professional tattoo artistry where your vision becomes a masterpiece on your skin
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button 
            className="premium-button text-lg"
            onClick={() => scrollToSection('gallery')}
          >
            View Gallery
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => scrollToSection('contact')}
          >
            Book Appointment
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-gold-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;