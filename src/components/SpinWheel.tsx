import { useRef, useState, useCallback, useEffect } from "react";

interface Segment {
  label: string;
  color: string;
  textColor: string;
}

const SEGMENTS: Segment[] = [
  { label: "5%", color: "#ffffff", textColor: "#000" },
  { label: "10%", color: "#1a1a1a", textColor: "#fff" },
  { label: "GRÁTIS", color: "#ffffff", textColor: "#000" },
  { label: "15%", color: "#1a1a1a", textColor: "#fff" },
  { label: "20%", color: "#ffffff", textColor: "#000" },
  { label: "5%", color: "#1a1a1a", textColor: "#fff" },
  { label: "10%", color: "#ffffff", textColor: "#000" },
  { label: "25%", color: "#1a1a1a", textColor: "#fff" },
];

const FREE_INDEX = 2; // "GRÁTIS" segment index
const FIVE_PERCENT_INDEX = 0; // "5%" segment index
const SPIN_DURATION = 5000;

interface SpinWheelProps {
  onResult: () => void;
  disabled: boolean;
  targetFree?: boolean;
}

export default function SpinWheel({ onResult, disabled, targetFree = true }: SpinWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const animRef = useRef<number>(0);

  const segCount = SEGMENTS.length;
  const segAngle = (2 * Math.PI) / segCount;

  const drawWheel = useCallback(
    (rot: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d")!;
      const size = canvas.width;
      const center = size / 2;
      const radius = center - 8;

      ctx.clearRect(0, 0, size, size);

      // Outer ring glow
      ctx.save();
      ctx.beginPath();
      ctx.arc(center, center, radius + 6, 0, Math.PI * 2);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.restore();

      // Draw segments
      SEGMENTS.forEach((seg, i) => {
        const startAngle = rot + i * segAngle;
        const endAngle = startAngle + segAngle;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = seg.color;
        ctx.fill();

        // Segment border
        ctx.strokeStyle = "rgba(255,255,255,0.15)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Text
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(startAngle + segAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = seg.textColor;
        ctx.font = `bold ${seg.label === "GRÁTIS" ? "16" : "20"}px 'Inter', sans-serif`;
        ctx.shadowColor = "rgba(0,0,0,0.4)";
        ctx.shadowBlur = 4;
        ctx.fillText(seg.label, radius - 20, 6);
        ctx.restore();

        ctx.restore();
      });

      // Center circle
      ctx.beginPath();
      ctx.arc(center, center, 28, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(center, center, 20, 0, Math.PI * 2);
      ctx.fillStyle = "#000000";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(center, center, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    },
    [segAngle]
  );

  useEffect(() => {
    drawWheel(rotation);
  }, [drawWheel, rotation]);

  const spin = useCallback(() => {
    if (spinning || disabled) return;
    setSpinning(true);

    // Calculate target segment based on targetFree prop
    const targetIndex = targetFree ? FREE_INDEX : FIVE_PERCENT_INDEX;
    const targetCenter = targetIndex * segAngle + segAngle / 2;
    const fullSpins = 5 + Math.floor(Math.random() * 3); // 5-7 full spins
    // Small random offset within segment to look natural (stay within 35% of segment center)
    const jitter = (Math.random() - 0.5) * segAngle * 0.35;
    // Always calculate target relative to 0, then subtract current rotation to ensure full spins
    const absoluteTarget = -targetCenter - fullSpins * 2 * Math.PI + jitter;
    const finalTarget = rotation + absoluteTarget - (rotation % (2 * Math.PI));

    const startTime = performance.now();
    const startRot = rotation;
    const totalDelta = finalTarget - startRot;

    const easeOut = (t: number) => {
      // Custom easing: slow down dramatically at the end
      return 1 - Math.pow(1 - t, 4);
    };

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / SPIN_DURATION, 1);
      const easedProgress = easeOut(progress);

      const currentRot = startRot + totalDelta * easedProgress;
      setRotation(currentRot);
      drawWheel(currentRot);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        onResult();
      }
    };

    animRef.current = requestAnimationFrame(animate);
  }, [spinning, disabled, rotation, segAngle, drawWheel, onResult]);

  return (
    <div className="relative inline-block">
      {/* Pointer */}
      <div className="absolute top-1/2 -right-4 z-10 -translate-y-1/2">
        <div
          className="w-0 h-0"
          style={{
            borderTop: "16px solid transparent",
            borderBottom: "16px solid transparent",
            borderRight: "28px solid #ffffff",
            filter: "drop-shadow(0 0 8px rgba(255,255,255,0.7))",
          }}
        />
      </div>

      <canvas
        ref={canvasRef}
        width={340}
        height={340}
        className="rounded-full box-glow-lg cursor-pointer transition-shadow hover:shadow-[0_0_40px_hsl(45_100%_55%/0.4)] w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]"
        onClick={spin}
      />

      {!spinning && !disabled && (
        <button
          onClick={spin}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 font-display text-xs tracking-wider text-primary-foreground bg-primary rounded-full w-14 h-14 flex items-center justify-center animate-pulse-glow border-2 border-primary-foreground/20"
        >
          GIRAR
        </button>
      )}
    </div>
  );
}
