import { Button } from "@/components/ui/button";
import heroImage from '../assets/hero-img.png';

const Hero = () => {
  return (
    <section className="bg-gradient-hero text-primary-foreground py-20 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Where Code Meets{" "}
              <span className="bg-primary text-primary-foreground px-4 py-2 rounded-lg inline-block">
                Creativity
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-primary-foreground/90 leading-relaxed">
              Harnessing the power of our Coding Collective to build solutions for
              your business needs.
            </p>
            <div className="pt-4">
              <Button variant="hero" size="xl">
                Get a free consult
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <img
                src={heroImage}
                alt="Professional team working together"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-foreground/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;