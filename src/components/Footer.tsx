import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-primary-dark-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-2xl font-bold">Let's Grow With CO2 Labs</h3>
            <p className="text-primary-dark-foreground/80">Get Exclusive Updates From Us</p>
            <div className="flex gap-2 max-w-md">
              <Input
                placeholder="Yourmail@example.com"
                className="bg-primary-dark-foreground/10 border-primary-dark-foreground/20 text-primary-dark-foreground placeholder:text-primary-dark-foreground/60"
              />
              <Button variant="hero" size="default">
                Subscribe
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-primary-dark-foreground/80">
              <li>Web Maintenance</li>
              <li>Web & App Development</li>
              <li>IT Service</li>
              <li>3rd Party AI Solution</li>
            </ul>
          </div>

          {/* About & Contact */}
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-primary-dark-foreground/80">
                <li>Our Approach</li>
                <li>Our Team</li>
                <li>Our Portfolio</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-primary-dark-foreground/80 text-sm">
                <p>📞 +65-8118-1595</p>
                <p>📧 info@co2labs.com</p>
                <p>📍 100D Pasir Panjang Road</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-dark-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-primary-dark-foreground/60">
              ©2024 CO2 Labs. All Right Reserved
            </p>
            <div className="flex space-x-6 text-sm text-primary-dark-foreground/60">
              <a href="#" className="hover:text-primary-dark-foreground transition-colors">FAQ</a>
              <a href="#" className="hover:text-primary-dark-foreground transition-colors">Terms & Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;