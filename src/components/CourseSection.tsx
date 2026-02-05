import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Camera,
  Video,
  Image,
  Film,
  PartyPopper,
  Users,
  CalendarCheck,
  Sparkles,
  ShoppingBag,
  User,
  Move3D,
  Briefcase,
} from "lucide-react";

const courseModules = [
  {
    icon: Camera,
    title: "Photography Basics",
    description: "DSLR & Mirrorless camera mastery",
  },
  {
    icon: Video,
    title: "Videography Fundamentals",
    description: "Cinematic video shooting techniques",
  },
  {
    icon: Image,
    title: "Photo Editing",
    description: "Lightroom & Photoshop expertise",
  },
  {
    icon: Film,
    title: "Video Editing",
    description: "Premiere Pro / DaVinci Resolve",
  },
  {
    icon: PartyPopper,
    title: "Event Photography",
    description: "Weddings, corporate & live events",
  },
  {
    icon: Users,
    title: "Client Management",
    description: "Communication & professionalism",
  },
  {
    icon: CalendarCheck,
    title: "Event Planning",
    description: "Workflow & shoot management",
  },
  {
    icon: Sparkles,
    title: "AI Tools",
    description: "Modern AI for photography & editing",
  },
  {
    icon: ShoppingBag,
    title: "Product Photography",
    description: "E-commerce & commercial shoots",
  },
  {
    icon: User,
    title: "Model & Portfolio",
    description: "Fashion & portrait sessions",
  },
  {
    icon: Move3D,
    title: "Gimbal Handling",
    description: "Smooth camera movements",
  },
  {
    icon: Briefcase,
    title: "Industry Practices",
    description: "Real-time professional workflows",
  },
];

const CourseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="course" className="min-h-screen relative flex items-center justify-center py-16 md:py-20 px-4">
      <div className="container" ref={ref}>
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
          >
            Comprehensive Curriculum
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            Professional Photography &{" "}
            <span className="text-gradient-primary">Filmmaking</span> Master Course
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            A single comprehensive course covering all fundamentals and practical skills
            required to work confidently in the creative industry.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {courseModules.map((module, index) => (
            <motion.div
              key={module.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="module-card group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <module.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {module.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {module.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CourseSection;
