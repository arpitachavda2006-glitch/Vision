export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-2 border-blue-100 dark:border-slate-800" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-blue-600 border-r-sky-400" />
        <div className="absolute inset-[18px] rounded-full bg-blue-600 shadow-[0_0_16px_rgba(0,102,255,0.65)]" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        Loading Vision Infotech
      </p>
    </div>
  );
}
