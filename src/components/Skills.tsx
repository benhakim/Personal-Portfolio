import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

export const Skills = () => {
  const skills = [
    "React", "TypeScript", "Next.js", "Tailwind CSS", 
    "Node.js", "PostgreSQL", "Framer Motion", "UI Design",
    "GraphQL", "Docker", "AWS", "Figma"
  ];

  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-primary font-bold mb-4 block">Expertise</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-16">My Tech Stack</h2>
        
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Badge variant="outline" className="text-lg py-3 px-8 rounded-full border-border/50 hover:border-primary hover:bg-primary/5 transition-all cursor-default">
                {skill}
              </Badge>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
