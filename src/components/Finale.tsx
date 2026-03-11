import { useState, useEffect } from "react";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Props {
  onReplay: () => void;
}

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
}

const Finale = ({ onReplay }: Props) => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setShowCard(true);
      return;
    }

    const colors = [
      "hsl(340, 60%, 65%)",
      "hsl(350, 70%, 55%)",
      "hsl(20, 70%, 85%)",
      "hsl(280, 40%, 88%)",
      "hsl(40, 60%, 60%)",
    ];
    const pieces: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: colors[i % colors.length],
      delay: Math.random() * 1.5,
      duration: 2 + Math.random() * 2,
      size: 6 + Math.random() * 8,
    }));
    setConfetti(pieces);
    setTimeout(() => setShowCard(true), 1500);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center py-16 px-4 overflow-hidden">
      {/* Confetti */}
      {confetti.map((c) => (
        <span
          key={c.id}
          className="absolute top-0 animate-confetti-fall"
          style={{
            left: `${c.left}%`,
            color: c.color,
            fontSize: `${c.size}px`,
            "--duration": `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          } as React.CSSProperties}
        >
          {["♡", "✦", "♡", "•", "♡"][c.id % 5]}
        </span>
      ))}

      <div className="text-center space-y-10 max-w-2xl z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        >
          <span className="text-7xl md:text-9xl">💗</span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-5xl font-display text-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {siteContent.finale.bigMessage}
        </motion.h2>

        {showCard && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Fun card */}
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg">
              <p className="font-display text-lg text-muted-foreground italic mb-3">
                {siteContent.finale.funCardQuestion}
              </p>
              <p className="font-body text-xl md:text-2xl text-foreground font-semibold">
                {siteContent.finale.funCardAnswer}
              </p>
            </div>

            <Button
              onClick={onReplay}
              className="rounded-full px-10 py-3 font-body font-semibold text-lg"
              size="lg"
            >
              {siteContent.finale.replayButton}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Finale;
