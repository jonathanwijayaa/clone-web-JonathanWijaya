import { Card } from "@/components/ui/card";
import portfolio from "../assets/portfolio.png";
import portfolio1 from "../assets/portfolio1.png";
import portfolio2 from "../assets/portfolio2.png";
import portfolio3 from "../assets/portfolio3.png"; 
import portfolio4 from "../assets/portfolio4.png"; 

const Portfolio = () => {
  const projects = [
    { img: portfolio, title: "AOTC Cosmetics" },
    { img: portfolio1, title: "Nosh Kitchen Website" },
    { img: portfolio2, title: "Micheleh Event Organizer Singapore" },
    { img: portfolio3, title: "Joywaltzstudio Academy" },
    { img: portfolio4, title: "Fintech Payments Website" },
  ];

  return (
    <section id="portfolio" className="bg-primary text-primary-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Our Portfolio</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, idx) => (
            <Card key={idx} className="bg-card shadow-lg overflow-hidden">
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-60 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold">{project.title}</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
