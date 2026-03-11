import { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

const ChapterSection = ({ title, subtitle, children, className = "" }: Props) => {
  return (
    <motion.section
      className={`py-16 md:py-24 px-4 md:px-8 ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {subtitle && (
            <span className="text-sm uppercase tracking-widest text-primary font-body font-semibold">
              {subtitle}
            </span>
          )}
          <h2 className="text-3xl md:text-5xl font-display text-foreground mt-2">
            {title}
          </h2>
          <div className="mt-4 flex justify-center gap-2">
            <span className="text-primary">♡</span>
            <div className="w-16 h-px bg-primary/40 self-center" />
            <span className="text-primary">♡</span>
          </div>
        </motion.div>
        {children}
      </div>
    </motion.section>
  );
};

export default ChapterSection;
