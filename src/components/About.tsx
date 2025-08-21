import aboutImage from "../assets/about-img.png";

const About = () => {
  return (
    <section id="about" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-5xl font-bold">About Us</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At CO2 Labs, we strive to provide simple yet powerful software 
              solutions and expert consultation to help your business thrive in 
              the digital world.
            </p>
          </div>

          {/* Right Image - Team with lightbulbs */}
          <div className="relative">
            <div className="bg-gradient-card rounded-2xl p-8 shadow-xl">
              <div className="flex flex-wrap justify-center gap-8 items-center">
                {/* Team Illustration Placeholder */}
                <img
                  src={aboutImage}
                  alt="About Us Team"
                  className="w-full h-auto rounded-lg shadow-lg"></img>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;