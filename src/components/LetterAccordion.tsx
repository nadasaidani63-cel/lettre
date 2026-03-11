import { useState } from "react";
import { siteContent } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Pause, Play } from "lucide-react";

const LetterAccordion = () => {
  const { chapter2 } = siteContent;
  const [paused, setPaused] = useState(false);

  return (
    <div className="space-y-8">
      <motion.p
        className="text-center text-foreground/80 font-body text-lg leading-relaxed max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {chapter2.intro}
      </motion.p>

      {/* Pause button */}
      <div className="flex justify-center">
        <Button
          variant="outline"
          className="rounded-full gap-2 border-primary/40 text-primary hover:bg-primary/10"
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          {paused ? "Continue reading" : "Pause"}
        </Button>
      </div>

      <AnimatePresence>
        {paused && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-8"
          >
            <p className="text-2xl md:text-3xl font-display text-primary">
              {chapter2.pauseMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!paused && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground text-center mb-4 font-body">
            Read slowly
          </p>
          <Accordion type="single" collapsible className="space-y-4">
            {chapter2.sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <AccordionItem
                  value={`section-${i}`}
                  className="border border-border rounded-lg px-4 bg-card shadow-sm"
                >
                  <AccordionTrigger className="font-display text-lg hover:no-underline">
                    {section.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground/80 font-body leading-relaxed text-base">
                    {section.content}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      )}

      {/* Love Letter */}
      <motion.div
        className="max-w-2xl mx-auto mt-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="bg-card border border-border rounded-2xl p-6 md:p-10 shadow-lg relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-body">
            💌 {siteContent.loveLetterTitle}
          </div>
          <div className="mt-4 font-body text-foreground/80 leading-relaxed whitespace-pre-line text-sm md:text-base">
            {siteContent.loveLetter}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LetterAccordion;
