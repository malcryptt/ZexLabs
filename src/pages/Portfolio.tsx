import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Projects are listed here. The database that used to hold them has been removed.
const projects: { name: string; description: string; url?: string }[] = [];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-40 pb-32 px-4">
        <div className="container mx-auto max-w-5xl space-y-12">
          <h1 className="text-5xl font-bold">Portfolio</h1>
          {projects.length === 0 ? (
            <p className="text-muted-foreground text-lg">Our recent work will appear here.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((p) => (
                <div key={p.name} className="rounded-xl border border-border bg-card p-8 space-y-3">
                  <h2 className="text-2xl font-bold">{p.name}</h2>
                  <p className="text-muted-foreground">{p.description}</p>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                      Visit site
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
