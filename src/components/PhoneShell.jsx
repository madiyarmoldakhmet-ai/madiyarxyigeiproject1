export function PhoneShell({ children }) {
  return (
    <div className="mx-auto flex min-h-[760px] w-full max-w-[420px] flex-col overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
      <div className="flex items-center justify-center border-b border-slate-100 px-5 py-4">
        <div className="h-1.5 w-16 rounded-full bg-slate-300" />
      </div>

      <div className="flex-1">{children}</div>

      <div className="border-t border-slate-100 px-4 py-3 text-center text-xs text-slate-500">
        Kepil • MVP • Хакатон • Демо
      </div>
    </div>
  );
}
