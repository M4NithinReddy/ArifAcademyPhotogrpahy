import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award,
  Hand,
  Camera,
  Sparkles,
  Trophy,
  Target,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Industry-Experienced Mentors",
    description: "Learn from professionals who've worked on real projects",
  },
  {
    icon: Hand,
    title: "Practical Hands-On Training",
    description: "80% practical learning with real equipment",
  },
  {
    icon: Camera,
    title: "Real Event & Shoot Exposure",
    description: "Work on actual events during the course",
  },
  {
    icon: Sparkles,
    title: "Portfolio & Confidence Building",
    description: "Graduate with a professional portfolio",
  },
  {
    icon: Trophy,
    title: "Student Talent Recognition",
    description: "Showcase your work and get industry exposure",
  },
  {
    icon: Target,
    title: "Career-Oriented Learning",
    description: "Skills that directly translate to employment",
  },
];

const WhyChooseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="min-h-screen relative flex items-center justify-center py-16 md:py-20 px-4">
      <div className="container" ref={ref}>
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
          >
            Why Arif Academy
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
          >
            Why Students <span className="text-gradient-primary">Choose Us</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="card-elevated p-8 text-center group"
            >
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
              <p className="text-muted-foreground">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
