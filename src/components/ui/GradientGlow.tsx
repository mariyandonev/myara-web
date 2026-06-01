export function GradientGlow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
      style={{
        background:
          "radial-gradient(60% 50% at 50% 30%, rgba(245, 166, 35, 0.12) 0%, rgba(245, 166, 35, 0) 70%)",
      }}
    />
  );
}
