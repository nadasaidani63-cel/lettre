import { useState } from "react";
import { siteContent } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onOpen: () => void;
}

const EnvelopeIntro = ({ onOpen }: Props) => {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(onOpen, 1200);
  };

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center bg-background"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center space-y-8 px-6">
        {/* Envelope */}
        <div className="relative mx-auto w-64 h-44 md:w-80 md:h-52 cursor-pointer" onClick={!opened ? handleOpen : undefined}>
          {/* Envelope body */}
          <div className="absolute inset-0 bg-peach rounded-lg shadow-xl border border-primary/20 overflow-hidden">
            {/* Envelope pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full"
                style={{
                  background: `repeating-linear-gradient(45deg, transparent, transparent 10px, hsl(var(--primary) / 0.1) 10px, hsl(var(--primary) / 0.1) 20px)`
                }}
              />
            </div>
            {/* Heart seal */}
            <AnimatePresence>
              {!opened && (
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  exit={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="text-5xl">💌</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Envelope flap */}
          <motion.div
            className="absolute -top-1 left-0 w-full h-24 origin-top"
            style={{ perspective: "800px" }}
            animate={opened ? { rotateX: 180 } : {}}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div
              className="w-full h-full rounded-t-lg"
              style={{
                background: "hsl(var(--accent))",
                clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                boxShadow: "0 2px 8px hsl(var(--foreground) / 0.1)",
              }}
            />
          </motion.div>

          {/* Letter sliding out */}
          <AnimatePresence>
            {opened && (
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-0 w-[90%] bg-card rounded-lg p-4 shadow-lg border border-border"
                initial={{ y: 0 }}
                animate={{ y: -80 }}
                transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
              >
                <p className="text-sm font-display text-foreground italic">
                  {siteContent.envelopeTitle}
                </p>
                <p className="text-xs text-primary mt-1">♡ ♡ ♡</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-3xl md:text-5xl font-display text-foreground mb-2">
            {siteContent.envelopeTitle}
          </h1>
          <p className="text-muted-foreground font-body">
            {siteContent.years} years of us ♡
          </p>
        </motion.div>

        {/* Button */}
        {!opened && (
          <motion.button
            onClick={handleOpen}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-body font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {siteContent.envelopeButton}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default EnvelopeIntro;
