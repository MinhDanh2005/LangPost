export default function Logo() {
  return (
    <a href="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black font-bold">
        LP
      </div>

      <span className="text-xl font-bold tracking-tight">
        LangPost
      </span>
    </a>
  );
}