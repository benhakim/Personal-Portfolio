import { motion } from "motion/react";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="https://picsum.photos/seed/profile/800/1000" 
              alt="Profile" 
              className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] text-primary font-bold mb-4 block">About Me</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
              Passionate about solving problems through code.
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                With over 5 years of experience in the digital space, I've had the privilege of working with 
                startups and established brands to bring their visions to life.
              </p>
              <p>
                My approach combines technical expertise with a strong eye for design, ensuring that 
                every project I touch is not only robust but also aesthetically pleasing and easy to use.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <h4 className="text-foreground font-bold mb-2">Design</h4>
                  <p className="text-sm">UI/UX, Branding, Motion Graphics</p>
                </div>
                <div>
                  <h4 className="text-foreground font-bold mb-2">Development</h4>
                  <p className="text-sm">React, Next.js, Node.js, TypeScript</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
