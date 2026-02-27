import { useState, useCallback } from "react";
import confetti from "canvas-confetti";
import SpinWheel from "@/components/SpinWheel";
import ResultModal from "@/components/ResultModal";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const COUPON_CODE = "GRATIS2025";

const Index = () => {
  const [spinCount, setSpinCount] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showTryAgain, setShowTryAgain] = useState(false);

  const handleResult = useCallback(() => {
    setSpinCount((prev) => {
      const next = prev + 1;
      if (next === 1) {
        // First spin: 5% discount, show "try again"
        setTimeout(() => setShowTryAgain(true), 600);
      } else {
        // Second spin: GRÁTIS, show confetti + result
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#d4a017", "#e63956", "#3b82f6", "#2dd4a0", "#f97316"],
        });
        setTimeout(() => {
          confetti({
            particleCount: 80,
            spread: 100,
            origin: { y: 0.5, x: 0.3 },
          });
        }, 300);
        setTimeout(() => setShowResult(true), 600);
      }
      return next;
    });
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-background px-4 py-6 sm:py-10 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-blue-900/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-blue-800/15 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-8 max-w-lg w-full">
        {/* Header */}
        <div className="text-center space-y-2 sm:space-y-3">
          <img src={logo} alt="Logo" className="mx-auto h-36 sm:h-56 object-contain" />
          <h1 className="font-display text-3xl sm:text-5xl text-primary text-glow leading-tight">
            Roleta da Sorte
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-sm mx-auto px-2">
            Gire e ganhe! Combos GRÁTIS e ofertas imperdíveis te esperam!
          </p>
        </div>

        {/* Wheel */}
        <div className="relative">
          <SpinWheel onResult={handleResult} disabled={spinCount >= 2} targetFree={spinCount >= 1} />
        </div>

        {/* Instructions */}
        {spinCount === 0 && (
          <p className="text-muted-foreground text-sm animate-pulse">
            Clique na roleta ou no botão GIRAR para começar!
          </p>
        )}

        {spinCount >= 2 && (
          <button
            onClick={() => setShowResult(true)}
            className="text-sm text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
          >
            Ver meu combo novamente
          </button>
        )}
      </div>

      {/* Try Again Modal */}
      <Dialog open={showTryAgain} onOpenChange={setShowTryAgain}>
        <DialogContent className="bg-gradient-to-b from-card to-card/95 border border-border/50 text-card-foreground max-w-xs text-center p-6 rounded-3xl shadow-2xl shadow-primary/10">
          <div className="flex flex-col items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
              😢
            </div>
            <h2 className="font-display text-2xl text-primary text-glow">
              Quase lá!
            </h2>
            <p className="text-foreground/80 text-lg font-semibold">
              Você ganhou <span className="text-primary font-display">5% de desconto</span>, mas você pode tentar novamente!
            </p>
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display text-base py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-95"
              onClick={() => setShowTryAgain(false)}
            >
              Tentar Novamente
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <ResultModal
        open={showResult}
        onClose={() => setShowResult(false)}
        couponCode={COUPON_CODE}
      />
    </div>
  );
};

export default Index;
