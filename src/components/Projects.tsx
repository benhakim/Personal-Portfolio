import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "https://picsum.photos/seed/shop/800/600",
      description: "A full-featured online store with real-time inventory and payment integration."
    },
    {
      title: "Health & Fitness App",
      category: "Mobile Design",
      image: "https://picsum.photos/seed/fitness/800/600",
      description: "A comprehensive tracking app for workouts, nutrition, and mental wellness."
    },
    {
      title: "Architectural Portfolio",
      category: "UI/UX Design",
      image: "https://picsum.photos/seed/arch/800/600",
      description: "A minimalist showcase for a leading architectural firm based in Berlin."
    },
    {
      title: "Fintech Dashboard",
      category: "Data Visualization",
      image: "https://picsum.photos/seed/finance/800/600",
      description: "Complex data simplified through intuitive charts and real-time analytics."
    }
  ];

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-primary font-bold mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Selected Projects</h2>
          </div>
          <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground tracking-widest uppercase text-xs">
            View all projects →
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-none bg-transparent">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="secondary" size="icon" className="rounded-full">
                      <ExternalLink className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
                <CardHeader className="p-0">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{project.category}</span>
                  </div>
                  <CardTitle className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground mt-2 line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
