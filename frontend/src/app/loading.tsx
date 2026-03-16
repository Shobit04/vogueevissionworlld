export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-5xl items-center justify-center px-6">
      <div className="relative h-20 w-20">
        <div className="absolute inset-0 rounded-full border border-border/60" />
        <div className="absolute inset-0 rounded-full border-t-transparent bg-[conic-gradient(from_90deg,hsl(var(--primary)),hsl(var(--accent)),hsl(var(--primary)))] [mask:radial-gradient(farthest-side,transparent_calc(100%-10px),#000_calc(100%-10px))] animate-spin" />
        <div className="absolute inset-3 rounded-full bg-background/70 backdrop-blur" />
      </div>
    </div>
  );
}
