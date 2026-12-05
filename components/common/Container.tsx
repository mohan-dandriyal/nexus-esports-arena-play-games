
export default function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto max-w-[clamp(20rem,90vw,1366px)] ${className ?? ""}`}>
      {children}
    </div>
  );
}
