import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { siteContent } from "@/data/content";
import FloatingHearts from "@/components/FloatingHearts";
import PasscodeGate from "@/components/PasscodeGate";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import ChapterSection from "@/components/ChapterSection";
import PolaroidGallery from "@/components/PolaroidGallery";
import LetterAccordion from "@/components/LetterAccordion";
import Quiz from "@/components/Quiz";
import Finale from "@/components/Finale";
import { motion } from "framer-motion";

type Stage = "passcode" | "envelope" | "main";

const Index = () => {
  const [stage, setStage] = useState<Stage>(siteContent.passcode ? "passcode" : "envelope");

  const handleReplay = useCallback(() => {
    setStage("envelope");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {stage === "passcode" && (
          <PasscodeGate key="passcode" onUnlock={() => setStage("envelope")} />
        )}
        {stage === "envelope" && (
          <EnvelopeIntro key="envelope" onOpen={() => setStage("main")} />
        )}
      </AnimatePresence>

      {stage === "main" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Chapter 1 */}
          <ChapterSection title={siteContent.chapter1.title} subtitle={siteContent.chapter1.subtitle}>
            <motion.p
              className="text-center text-foreground/80 font-body text-lg leading-relaxed max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {siteContent.chapter1.paragraph}
            </motion.p>

            <PolaroidGallery />

            {/* Quote card */}
            <motion.div
              className="mt-16 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="inline-block bg-card border border-border rounded-2xl px-8 py-6 shadow-md">
                <p className="text-xl md:text-2xl font-display italic text-foreground">
                  "{siteContent.chapter1.quoteCard}"
                </p>
                <p className="text-primary mt-2">— ♡ —</p>
              </div>
            </motion.div>

            {/* Favorites grid */}
            <div className="mt-16">
              <h3 className="text-center text-2xl font-display text-foreground mb-8">
                Our Favorites & Inside Jokes 🤫
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {siteContent.chapter1.favorites.map((fav, i) => (
                  <motion.div
                    key={i}
                    className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                  >
                    <h4 className="font-body font-bold text-foreground mb-1">{fav.title}</h4>
                    <p className="text-sm text-muted-foreground font-body">{fav.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </ChapterSection>

          {/* Chapter 2 */}
          <div className="bg-secondary/30">
            <ChapterSection title={siteContent.chapter2.title} subtitle={siteContent.chapter2.subtitle}>
              <LetterAccordion />
            </ChapterSection>
          </div>

          {/* Chapter 3 */}
          <ChapterSection title={siteContent.chapter3.title} subtitle={siteContent.chapter3.subtitle}>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {/* My promises */}
              <motion.div
                className="bg-card border border-border rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="font-display text-xl text-foreground mb-4">What I Promise 🤞</h3>
                <ul className="space-y-3">
                  {siteContent.chapter3.myPromises.map((p, i) => (
                    <li key={i} className="flex gap-3 font-body text-foreground/80">
                      <span className="text-primary mt-0.5">♡</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Our hopes */}
              <motion.div
                className="bg-card border border-border rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="font-display text-xl text-foreground mb-4">What I Hope We Build 🌱</h3>
                <ul className="space-y-3">
                  {siteContent.chapter3.ourHopes.map((h, i) => (
                    <li key={i} className="flex gap-3 font-body text-foreground/80">
                      <span className="text-primary mt-0.5">✦</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Reset ritual */}
            <motion.div
              className="bg-lavender/50 border border-border rounded-2xl p-6 md:p-8 shadow-sm max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-xl text-foreground mb-4 text-center">
                {siteContent.chapter3.resetRitual.title}
              </h3>
              <ol className="space-y-3">
                {siteContent.chapter3.resetRitual.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 font-body text-foreground/80">
                    <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </ChapterSection>


          {/* Quiz */}
          <ChapterSection title={siteContent.quizTitle} subtitle="Let's see...">
            <Quiz />
          </ChapterSection>

          {/* Finale */}
          <Finale onReplay={handleReplay} />
        </motion.div>
      )}
    </div>
  );
};

export default Index;
