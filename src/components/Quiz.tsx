import { useState } from "react";
import { siteContent } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const Quiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const questions = siteContent.quizQuestions;
  const q = questions[currentQ];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === q.correctIndex;
    if (correct) setScore((s) => s + 1);

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1000);
  };

  const getScoreMessage = () => {
    const msg = siteContent.quizScoreMessages.find(
      (m) => score >= m.minScore && score <= m.maxScore
    );
    return msg?.message || "You did great! 💗";
  };

  if (finished) {
    return (
      <motion.div
        className="text-center py-8 space-y-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="text-6xl">🏆</div>
        <h3 className="text-3xl font-display text-foreground">
          {score} / {questions.length}
        </h3>
        <p className="text-lg font-body text-foreground/80 max-w-md mx-auto">
          {getScoreMessage()}
        </p>
        <Button
          variant="outline"
          className="rounded-full font-body"
          onClick={() => {
            setCurrentQ(0);
            setScore(0);
            setSelected(null);
            setFinished(false);
          }}
        >
          Try Again 🔄
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* Progress */}
      <div className="flex gap-1 mb-8">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < currentQ ? "bg-primary" : i === currentQ ? "bg-primary/60" : "bg-muted"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="space-y-6"
        >
          <p className="text-xs text-muted-foreground font-body uppercase tracking-widest">
            Question {currentQ + 1} of {questions.length}
          </p>
          <h3 className="text-xl md:text-2xl font-display text-foreground">
            {q.question}
          </h3>
          <div className="grid gap-3">
            {q.options.map((option, idx) => {
              let variant = "outline" as const;
              let extraClass = "border-border hover:border-primary/50 hover:bg-primary/5";
              if (selected !== null) {
                if (idx === q.correctIndex) {
                  extraClass = "border-green-400 bg-green-50 text-green-800";
                } else if (idx === selected && idx !== q.correctIndex) {
                  extraClass = "border-destructive bg-destructive/10 text-destructive";
                }
              }
              return (
                <motion.button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border font-body transition-all ${extraClass}`}
                  whileHover={selected === null ? { scale: 1.02 } : {}}
                  whileTap={selected === null ? { scale: 0.98 } : {}}
                >
                  {option}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Quiz;
