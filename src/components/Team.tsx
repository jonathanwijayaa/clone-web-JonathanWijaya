import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Code, HeadphonesIcon, Bot } from "lucide-react";
import profile1Img from '../assets/profile1.png';
import profile2Img from '../assets/profile2.png';
import profile3Img from '../assets/profile3.png';

const Team = () => {
  const teamMembers = [
    {
      name: "Jay Chen",
      role: "CEO",
      image: profile1Img,
      bio: "Jay began his career in the banking and finance sector, where he honed his skills and developed a deep understanding of the industry. Leveraging this foundation, he transitioned into HR operations and outsourcing, successfully growing his businesses by delivering exceptional service to renowned international brands like Tiktok, Coco, and Glaxosmithkline. CO2 Labs provides a solutions based approach to champion human resource and outsourcing solutions through strategic consultation and meticulously planned placements."
    },
    {
      name: "Alune",
      role: "Development Project Manager",
      image: profile2Img,
      bio: "With a background in IT software development, quality testing and web design, she brings a deep understanding of the technical and strategic aspects of project management. Known for her meticulous planning, effective communication, and ability to navigate challenges, she has consistently delivered high-quality software solutions on time and within budget. Alune excels at fostering collaboration across cross-functional teams, ensuring that projects align with client objectives and business goals. Her dedication to excellence and passion for innovation make her a driving force behind the success of every project she leads."
    },
    {
      name: "Ron",
      role: "Business Development Lead",
      image: profile3Img,
      bio: "With a strong background in business development for finance, logistics and real estate industries, Ron has successfully led initiatives that have expanded market reach and increased revenue for both emerging and established companies. Known for his ability to identify new opportunities and forge lasting relationships, Ron excels in creating tailored solutions that meet client needs and align with business goals through thoughtful solutioning."
    }
  ];

  return (
    <section id="team" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Our Team</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <Card key={index} className="bg-card border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-primary font-semibold">{member.role}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;