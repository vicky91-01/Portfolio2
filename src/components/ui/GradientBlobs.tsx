/** Ambient animated gradient blobs used as background atmosphere. Purely decorative. */
export function GradientBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px] animate-blob" />
      <div className="absolute right-[-10%] top-[20%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[110px] animate-blob-slow" />
      <div className="absolute bottom-[-10%] left-[-10%] h-[24rem] w-[24rem] rounded-full bg-primary-dark/25 blur-[100px] animate-blob" />
    </div>
  );
}
