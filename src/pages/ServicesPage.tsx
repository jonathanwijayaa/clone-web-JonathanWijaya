import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Code, HeadphonesIcon, Bot } from "lucide-react";
import { Link } from "react-router-dom";

const ServicesPage = [
  {
    icon: <Settings className="w-12 h-12 text-primary" />,
    title: "Website Maintenance",
    description: "Keep your website running smoothly and securely with our comprehensive maintenance services.",
    href: "/services/web-maintenance",
  },
  {
    icon: <Code className="w-12 h-12 text-primary" />,
    title: "Website & App Development",
    description: "Transform your online presence with custom design and development solutions.",
    href: "/services/web-dev",
  },
  {
    icon: <HeadphonesIcon className="w-12 h-12 text-primary" />,
    title: "IT Support",
    description: "Reliable IT support to keep your technology running smoothly and securely.",
    href: "/services/it-support",
  },
  {
    icon: <Bot className="w-12 h-12 text-primary" />,
    title: "3rd Party AI Solution",
    description: "We help you leverage the best third-party AI services for your business needs.",
    href: "/services/ai-solution",
  },
];

const Services = () => (
  <section id="services" className="bg-primary text-primary-dark-foreground py-20 lg:py-32">
    <div className="container mx-auto px-4 lg:px-8">
      {/* Section heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-primary-foreground/90">
          Our Services
        </h2>
      </div>

      {/* Service cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {ServicesPage.map((service, index) => (
          <Card
            key={index}
            className="bg-card text-card-foreground border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <CardHeader className="text-center pb-4">
              <div className="flex justify-center mb-4 p-4 bg-secondary rounded-full w-20 h-20 mx-auto items-center">
                {service.icon}
              </div>
              <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <CardDescription className="text-muted-foreground leading-relaxed">
                {service.description}
              </CardDescription>
              <Link
                to={service.href}
                className="inline-block text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                View More →
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesPage;
