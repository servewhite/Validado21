import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ResultModalProps {
  open: boolean;
  onClose: () => void;
  couponCode: string;
}

export default function ResultModal({ open, onClose }: ResultModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-gradient-to-b from-card to-card/95 border border-border/50 text-card-foreground max-w-xs text-center p-6 rounded-3xl shadow-2xl shadow-primary/10">
        <div className="flex flex-col items-center gap-6">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
            🎉
          </div>

          <h2 className="font-display text-2xl text-primary text-glow">
            Parabéns!
          </h2>

          <p className="text-foreground/80 text-lg font-semibold">
            Você ganhou um combo <span className="text-primary font-display">GRÁTIS</span>!
          </p>

          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display text-base py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-95"
            onClick={() => window.open("https://mansaomaromba.netlify.app/", "_blank")}
          >
            Ver Combos
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
