import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Service from "@/components/Service";
import About from "@/components/About";
import Team from "@/components/Team";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const sections = [
  // { id: "hero", component: <Hero /> },
  { id: "services", component: <Service onSelectService={(id: string) => {}} /> },
  { id: "about", component: <About /> },
  { id: "team", component: <Team /> },
  { id: "portfolio", component: <Portfolio /> },
  { id: "contact", component: <Contact /> },
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {sections.map(({ id, component }) => (
          <section key={id} id={id}>
            {component}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
