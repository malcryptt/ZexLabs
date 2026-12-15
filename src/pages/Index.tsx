import { Layout, Terminal, Cpu, ShieldAlert, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Layout,
    title: "Web & App Design",
    description:
      "Production-ready websites, web applications and mobile-first platforms. Clean architecture, sharp interfaces and code that scales, whether you are starting from scratch or redesigning.",
  },
  {
    icon: Terminal,
    title: "Custom Scripts & Automation",
    description:
      "Tooling, automation scripts, data pipelines and backend utilities built around your workflow. If a task is repetitive or manual, we remove it.",
  },
  {
    icon: Cpu,
    title: "AI Assistants & Integration",
    description:
      "AI assistants, agents and integrations that solve real problems and fit into your existing stack, from internal productivity tools to customer-facing chatbots.",
  },
  {
    icon: ShieldAlert,
    title: "Cybersecurity & Penetration Testing",
    description:
      "We test web apps, APIs and infrastructure the way an attacker would. Every finding comes with proof and clear remediation steps, so you fix what matters before someone else finds it.",
  },
];

const Index = () => {
  useEffect(() => {
    document.title = "ZEXLABS — Engineering and Security";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="pt-40 pb-24 px-4 border-b border-border/50">
        <div className="container mx-auto">
          <div className="max-w-4xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-6">
            Engineering and security, Nigeria
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-8">
            We build.
            <br />
            <span className="text-primary">We secure.</span>
            <br />
            We automate.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
            ZEXLABS builds secure web and mobile platforms, custom automation and AI systems, and runs penetration tests for
            businesses in Nigeria, the UK and the US.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/portfolio">
              <Button size="lg" className="h-12 px-8 rounded-none bg-primary text-primary-foreground font-bold hover:bg-primary/90 w-full sm:w-auto">
                See our work
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="h-12 px-8 rounded-none font-bold w-full sm:w-auto">
                Get in touch
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-10">Ondo and Lagos, Nigeria · Working remotely with clients in the UK and US</p>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 px-4">
        <div className="container mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-4">What we do</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">Our services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="rounded-xl border border-border bg-card p-8 md:p-10 flex flex-col">
                  <Icon className="w-8 h-8 text-primary mb-6" />
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-8 flex-1">{service.description}</p>
                  <Link to="/contact" className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
                    Start a project <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
