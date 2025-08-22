import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Code, HeadphonesIcon, Bot } from "lucide-react";

const service = [
  {
    id: "web-maintenance",
    icon: <Settings className="w-12 h-12 text-primary" />,
    title: "Website Maintenance",
    description:
      "Keep your website running smoothly and securely with our comprehensive maintenance services.",
  },
  {
    id: "web-app",
    icon: <Code className="w-12 h-12 text-primary" />,
    title: "Website & App Development",
    description:
      "Transform your online presence with our custom website design solutions.",
  },
  {
    id: "it-support",
    icon: <HeadphonesIcon className="w-12 h-12 text-primary" />,
    title: "IT Support",
    description:
      "Experience peace of mind with our reliable IT support services.",
  },
  {
    id: "ai-tools",
    icon: <Bot className="w-12 h-12 text-primary" />,
    title: "3rd Party AI Solution",
    description:
      "Leverage our expertise to find the best third-party services for your business.",
  },
];

interface ServicesProps {
  onSelectService: (id: string) => void;
}

const Services = ({ onSelectService }: ServicesProps) => {
  const handleClick = (id: string) => {
    onSelectService(id);
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll ke atas
  };

  return (
    <section
      id="services"
      className="bg-primary text-primary-dark-foreground py-20 lg:py-32"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-primary-foreground/90">
            Our Services
          </h2>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {service.map(({ id, icon, title, description }) => (
            <Card
              key={id}
              className="bg-card text-card-foreground border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => handleClick(id)}
            >
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4 p-4 bg-secondary rounded-full w-20 h-20 mx-auto items-center">
                  {icon}
                </div>
                <CardTitle className="text-xl font-bold">{title}</CardTitle>
              </CardHeader>

              <CardContent className="text-center space-y-4">
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {description}
                </CardDescription>

                <Button
                  variant="link"
                  className="text-primary hover:text-primary/80 font-semibold"
                >
                  View More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
