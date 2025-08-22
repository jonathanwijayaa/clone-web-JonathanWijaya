import { Button } from "@/components/ui/button";
import maintenanceImg from "../../assets/1.png";

const WebMaintenance = () => {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Website Maintenance{" "}
            </h2>
            <p className="text-lg lg:text-xl text-primary/80 leading-relaxed">
              “Comprehensive Website Maintenance Services (WAMS)”
            </p>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <img
                src={maintenanceImg}
                alt="Website Maintenance"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-foreground/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebMaintenance;
