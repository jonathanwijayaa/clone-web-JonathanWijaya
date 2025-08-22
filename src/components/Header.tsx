import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X } from "lucide-react";
import { useState } from "react";

// Services import
import WebMaintenance from "@/components/service/web-main";
import WebDev from "@/components/service/web-dev";
import ITSupport from "@/components/service/it-support";
import AISolution from "@/components/service/ai-solution";
import Hero from "@/components/Hero";

const services = [
  { id: "web-maintenance", label: "Website Maintenance", component: <WebMaintenance /> },
  { id: "web-app", label: "Website & App Development", component: <WebDev /> },
  { id: "it-support", label: "IT Support Services", component: <ITSupport /> },
  { id: "ai-tools", label: "Third Party AI Tools", component: <AISolution /> },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<string | null>(null);

  // cari service aktif dari state
  const selectedService = services.find((s) => s.id === activeService);

  return (
    <>
      <header className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo (klik untuk kembali ke Hero) */}
            <button
              onClick={() => setActiveService(null)}
              className="flex items-center focus:outline-none"
            >
              <div className="bg-foreground text-background px-2 py-1 rounded font-bold text-sm mr-2">
                CO²
              </div>
              <span className="text-xs text-muted-foreground font-medium">
                LABS
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <DropdownMenu>
                <DropdownMenuTrigger className="text-foreground hover:text-primary transition-colors font-medium">
                  Our Services
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-72 p-4 grid grid-cols-2 gap-4">
                  {services.map((s) => (
                    <DropdownMenuItem
                      key={s.id}
                      onClick={() => setActiveService(s.id)}
                    >
                      {s.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <a href="#about">About Us</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#contact">Contact</a>
              <Button variant="cta">Get Started Today!</Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col space-y-4">
                <DropdownMenu>
                  <DropdownMenuTrigger className="text-left">
                    Our Services
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-72 p-4 grid grid-cols-1 gap-4">
                    {services.map((s) => (
                      <DropdownMenuItem
                        key={s.id}
                        onClick={() => {
                          setActiveService(s.id);
                          setIsMenuOpen(false); // auto close menu
                        }}
                      >
                        {s.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <a href="#about">About Us</a>
                <a href="#portfolio">Portfolio</a>
                <a href="#contact">Contact</a>
                <Button variant="cta" className="w-full">
                  Get Started Today!
                </Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* ==== MAIN CONTENT ==== */}
      <main className="container mx-auto px-4 lg:px-8 py-8">
        {selectedService ? (
          <section>{selectedService.component}</section>
        ) : (
          <Hero />
        )}
      </main>
    </>
  );
};

export default Header;
