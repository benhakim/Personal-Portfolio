import { motion } from "motion/react";
import { Mail, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <span className="text-xs uppercase tracking-[0.4em] text-primary font-bold mb-4 block">Contact</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">Let's build something great together.</h2>
              <p className="text-muted-foreground mb-12 leading-relaxed">
                Have a project in mind or just want to say hi? Feel free to reach out. 
                I'm always open to new opportunities and collaborations.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Email</p>
                    <p className="font-medium">hello@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">LinkedIn</p>
                    <p className="font-medium">linkedin.com/in/username</p>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-muted/30 p-8 rounded-2xl border border-border/50"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold">Name</label>
                    <Input placeholder="John Doe" className="bg-background border-none h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold">Email</label>
                    <Input placeholder="john@example.com" className="bg-background border-none h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold">Subject</label>
                  <Input placeholder="Project Inquiry" className="bg-background border-none h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold">Message</label>
                  <Textarea placeholder="Tell me about your project..." className="bg-background border-none min-h-[150px] resize-none" />
                </div>
                <Button className="w-full h-12 rounded-full text-base">Send Message</Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
