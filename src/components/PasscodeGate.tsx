import { useState } from "react";
import { siteContent } from "@/data/content";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Lock } from "lucide-react";

interface Props {
  onUnlock: () => void;
}

const PasscodeGate = ({ onUnlock }: Props) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  // If no passcode, skip
  if (!siteContent.passcode) {
    onUnlock();
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === siteContent.passcode) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 1500);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center space-y-8 px-6">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Heart className="mx-auto w-16 h-16 text-primary fill-primary" />
        </motion.div>

        <div>
          <h1 className="text-3xl md:text-4xl font-display text-foreground mb-2">
            For {siteContent.hisName} only 💗
          </h1>
          <p className="text-muted-foreground font-body">Enter the start of our story</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 max-w-xs mx-auto">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="••••"
              className="pl-10 text-center text-xl tracking-widest bg-card border-primary/30 focus:border-primary"
              maxLength={10}
              autoFocus
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-destructive text-sm"
              >
                Wrong code, try again 💔
              </motion.p>
            )}
          </AnimatePresence>

          <Button type="submit" className="w-full rounded-full font-body font-semibold">
            Unlock 💗
          </Button>
        </form>
      </div>
    </motion.div>
  );
};

export default PasscodeGate;
