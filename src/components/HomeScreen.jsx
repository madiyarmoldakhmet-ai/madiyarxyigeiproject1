function KepilLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7 text-emerald-500"
      aria-hidden="true"
    >
      <path
        d="M12 2.75 5.75 5v5.42c0 4.37 2.64 8.45 6.25 10.83 3.61-2.38 6.25-6.46 6.25-10.83V5L12 2.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m8.9 12.15 2.2 2.2 4.25-4.45"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DemoButton({ title, description, tone = 'verified', onClick }) {
  const tones = {
    verified:
      'border border-emerald-200 bg-emerald-50 text-emerald-950 shadow-sm shadow-emerald-950/5 hover:bg-emerald-100',
    scam:
      'border border-rose-200 bg-rose-50 text-rose-950 shadow-sm shadow-rose-950/5 hover:bg-rose-100',
  };

  const bodyTones = {
    verified: 'text-emerald-800',
    scam: 'text-rose-800',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full flex-col items-start rounded-3xl px-5 py-4 text-left transition ${tones[tone]}`}
    >
      <span className="text-base font-semibold">{title}</span>
      <span className={`mt-1 text-sm leading-6 ${bodyTones[tone]}`}>
        {description}
      </span>
    </button>
  );
}

export function HomeScreen({
  onStartVerified,
  onStartScam,
  onStartPoliceScam,
  onStartKaspiVerified,
}) {
  return (
    <div className="flex h-full flex-col bg-white px-6 py-8">
      <div className="space-y-5">
        <div className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
          Защита звонков для граждан Казахстана
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <KepilLogo />
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
              Kepil
            </h1>
          </div>

          <div className="space-y-2">
            <p className="text-lg font-medium leading-7 text-slate-900">
              Звонящий должен доказать, что он банк — не вы.
            </p>
            <p className="text-base leading-7 text-slate-600">
              Проверьте, действительно ли вам звонит банк. Нет кодового слова —
              кладите трубку.
            </p>
          </div>

          <p className="rounded-3xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            Во время звонка приложение сверяет номер с реестром официальных
            банковских линий и показывает одноразовое кодовое слово для
            проверки собеседника.
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          Демо-сценарии
        </p>

        <DemoButton
          title="📞 Звонок от банка (настоящий)"
          description="Официальный номер Halyk Bank. Покажем подтверждение и кодовое слово."
          tone="verified"
          onClick={onStartVerified}
        />

        <DemoButton
          title="📞 Звонок от «банка» (мошенник)"
          description="Ложная служба безопасности банка. Номер вне реестра, с жалобами от граждан."
          tone="scam"
          onClick={onStartScam}
        />

        <DemoButton
          title="📞 «Полиция»: ваш счёт под угрозой"
          description="Давление и срочность, но номер не связан ни с одним официальным банком."
          tone="scam"
          onClick={onStartPoliceScam}
        />

        <DemoButton
          title="📞 Kaspi Bank (настоящий)"
          description="Подтверждённый номер Kaspi Bank с новым кодовым словом на каждый звонок."
          tone="verified"
          onClick={onStartKaspiVerified}
        />
      </div>
    </div>
  );
}
