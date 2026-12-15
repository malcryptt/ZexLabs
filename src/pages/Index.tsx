import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const steps = [
  { n: "01", title: "Scope", text: "We agree what we will build or test, and what counts as done." },
  { n: "02", title: "Test", text: "We attack it the way a real adversary would. Manual testing, not just scanners." },
  { n: "03", title: "Fix", text: "You get written findings with proof and clear remediation steps. We help you fix them." },
  { n: "04", title: "Ship", text: "We re-test the fixes before anything goes live." },
];

const services = [
  { n: "01", title: "Web and app engineering", text: "Websites, web applications and mobile-first platforms with clean architecture that scales." },
  { n: "02", title: "Automation and scripts", text: "Tooling, data pipelines and backend utilities that remove repetitive, manual work." },
  { n: "03", title: "AI systems", text: "Assistants, agents and integrations that fit into your existing stack and solve a real problem." },
  { n: "04", title: "Security and penetration testing", text: "Web apps, APIs and infrastructure tested for what an attacker could reach, with every finding documented." },
];

const work = [
  { name: "WSL Interior Studio", sector: "Web platform", text: "An interior design platform with a premium presentation layer for a design studio, showing portfolios and project galleries." },
  { name: "Vektor", sector: "Security tool", text: "An AI-powered security auditor for Solana smart contracts, to find vulnerabilities before deployment." },
  { name: "Taproot", sector: "Security tool", text: "An autonomous AI penetration testing agent for black-box assessments, from recon through reporting." },
  { name: "ChainGuard", sector: "Security tool", text: "A smart contract analysis platform for EVM chains that flags issues such as reentrancy in Solidity code." },
];

const Index = () => {
  useEffect(() => {
    document.title = "ZEXLABS — Built by red teamers. Secured before it ships.";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-28 px-4">
        <div className="container mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-10">
            Engineering and security · Ondo and Lagos, Nigeria
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.02] max-w-4xl mb-10">
            Built by red teamers. <span className="text-primary">Secured before it ships.</span>
          </h1>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <p className="md:col-span-6 text-lg text-muted-foreground leading-relaxed">
              ZEXLABS builds web and mobile platforms, automation and AI systems, and tests them for weaknesses before your
              customers do. We work with clients across Nigeria, the UK and the US.
            </p>
            <div className="md:col-span-6 md:justify-self-end flex flex-wrap items-center gap-6">
              <Link to="/contact" className="inline-flex items-center h-12 px-7 bg-primary text-primary-foreground font-semibold hover:bg-primary/90">
                Start a project <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link to="/portfolio" className="font-semibold underline underline-offset-4 hover:text-primary">
                See the work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-border py-24 px-4">
        <div className="container mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-12">How we work</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {steps.map((s) => (
              <div key={s.n}>
                <p className="font-mono text-sm text-muted-foreground mb-3">{s.n}</p>
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-border py-24 px-4">
        <div className="container mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-12">What we do</p>
          <ul className="divide-y divide-border border-y border-border">
            {services.map((s) => (
              <li key={s.n} className="grid md:grid-cols-12 gap-6 py-8">
                <span className="md:col-span-1 font-mono text-sm text-muted-foreground pt-1">{s.n}</span>
                <h3 className="md:col-span-4 text-2xl font-bold">{s.title}</h3>
                <p className="md:col-span-7 text-muted-foreground leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section className="border-t border-border py-24 px-4">
        <div className="container mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Selected work</p>
            <Link to="/portfolio" className="font-semibold underline underline-offset-4 hover:text-primary">All projects</Link>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {work.map((w) => (
              <li key={w.name} className="grid md:grid-cols-12 gap-6 py-8">
                <h3 className="md:col-span-5 text-2xl font-bold">{w.name}</h3>
                <p className="md:col-span-3 font-mono text-sm text-muted-foreground pt-1">{w.sector}</p>
                <p className="md:col-span-4 text-muted-foreground leading-relaxed">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-border py-24 px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Tell us what needs securing.</h2>
          <Link to="/contact" className="inline-flex items-center h-12 px-7 bg-primary text-primary-foreground font-semibold hover:bg-primary/90">
            Start a project <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
