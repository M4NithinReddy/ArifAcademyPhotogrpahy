import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const galleryImages = [
  { src: "/1.jpeg", alt: "Professional photography session 1" },
  { src: "/2.jpeg", alt: "Professional photography session 2" },
  { src: "/3.jpeg", alt: "Professional photography session 3" },
  { src: "/4.jpeg", alt: "Professional photography session 4" },
  { src: "/5.jpeg", alt: "Professional photography session 5" },
  { src: "/6.jpeg", alt: "Professional photography session 6" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="min-h-screen relative overflow-hidden py-16 md:py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container relative z-10 max-w-7xl mx-auto px-4" ref={ref}>
        <div className="text-center mb-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-6"
          >
            Visual Journey
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
          >
            Training <span className="text-gradient-accent">Highlights</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="columns-2 md:columns-3 gap-4 space-y-4"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="gallery-image overflow-hidden rounded-xl shadow-lg break-inside-avoid mb-4"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
