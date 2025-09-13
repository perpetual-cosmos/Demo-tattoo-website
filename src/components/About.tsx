import { Award, Calendar, Users, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import artistProfile from "@/assets/artist-profile.jpg";

const About = () => {
  const achievements = [
    {
      icon: Calendar,
      title: "8+ Years Experience",
      description: "Perfecting the art of tattooing since 2016"
    },
    {
      icon: Users,
      title: "500+ Happy Clients",
      description: "Building lasting relationships through art"
    },
    {
      icon: Award,
      title: "Certified Artist",
      description: "Licensed and health department certified"
    },
    {
      icon: Zap,
      title: "Custom Designs",
      description: "Specializing in unique, personalized artwork"
    }
  ];

  return (
    <section className="py-20 bg-hero" id="about">
      <div className="section-container">
        <h2 className="section-title text-gradient">Meet the Artist</h2>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8">
            <div className="glass-card p-8">
              <h3 className="text-3xl font-bold mb-6 text-gradient">Alex Rodriguez</h3>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Welcome to my world of ink and artistry. With over 8 years of experience, 
                  I've dedicated my life to creating meaningful, beautiful tattoos that tell 
                  your unique story.
                </p>
                <p>
                  My journey began in 2016 when I apprenticed under master tattoo artist 
                  Maria Santos. Since then, I've specialized in black & grey realism, 
                  colorful traditional pieces, and intricate geometric designs.
                </p>
                <p>
                  Every tattoo is a collaboration between artist and client. I believe in 
                  taking the time to understand your vision and bringing it to life with 
                  precision, creativity, and the highest standards of safety and hygiene.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="glass-card p-4 gold-glow">
              <img
                src={artistProfile}
                alt="Alex Rodriguez - Tattoo Artist"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-full animate-gold-pulse opacity-20" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <Card key={index} className="glass-card border-border/30 hover:gold-glow transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <achievement.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gradient">{achievement.title}</h3>
                <p className="text-muted-foreground">{achievement.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;