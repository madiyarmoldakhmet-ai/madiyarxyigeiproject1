function getCallerBadge(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function IncomingCallScreen({ number, bankName, isDimmed = false }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden bg-slate-950 px-6 pb-10 pt-8 text-white transition ${
        isDimmed ? 'scale-[0.98] opacity-45' : 'opacity-100'
      }`}
    >
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>Входящий вызов</span>
        <span>Сверка с реестром</span>
      </div>

      <div className="mt-16 flex flex-1 flex-col items-center justify-center text-center">
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-emerald-400/20">
          <div className="absolute inset-0 rounded-full bg-emerald-400/20 animate-ping" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/10 text-2xl font-semibold">
            {getCallerBadge(bankName)}
          </div>
        </div>

        <p className="mt-8 text-sm uppercase tracking-[0.2em] text-slate-400">
          {bankName}
        </p>
        <h2 className="mt-3 text-3xl font-semibold">{number}</h2>
        <p className="mt-4 text-base text-slate-300">Входящий вызов...</p>
        <p className="mt-2 text-sm text-slate-400">
          Проверяем, есть ли номер в официальном реестре банка
        </p>
      </div>
    </div>
  );
}
