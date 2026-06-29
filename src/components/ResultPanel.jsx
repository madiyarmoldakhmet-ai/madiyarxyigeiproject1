import { useEffect, useState } from 'react';

export function ResultPanel({
  result,
  call,
  reportCount,
  hasReportedCurrentCall,
  onAnswer,
  onReset,
  onReport,
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [result.type, call.number]);

  if (result.type === 'verified') {
    return (
      <div
        className={`absolute inset-x-4 bottom-6 rounded-[28px] border border-emerald-200 bg-white p-5 shadow-2xl shadow-slate-950/15 transition-all duration-500 ease-out ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="rounded-2xl bg-emerald-50 p-4">
          <p className="text-sm font-semibold text-emerald-800">
            ✅ Подтверждённый номер — {result.bank}
          </p>
          <p className="mt-2 text-sm leading-6 text-emerald-900">
            Номер найден в официальном реестре. Сотрудник банка назовёт это
            слово. Если слово не совпало — это мошенник.
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-600 p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">
            Главное правило
          </p>
          <p className="mt-2 text-base font-semibold leading-6">
            Нет кодового слова — это мошенник. Положите трубку.
          </p>
        </div>

        <div className="mt-4 rounded-3xl border border-emerald-100 bg-emerald-500 px-4 py-5 text-center text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-100">
            Кодовое слово
          </p>
          <p className="mt-2 text-3xl font-semibold">{result.codeWord}</p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onAnswer}
            className="rounded-2xl bg-emerald-500 px-4 py-3 text-white transition hover:bg-emerald-600"
          >
            Ответить
          </button>
          <button
            type="button"
            onClick={onReset}
            className="rounded-2xl bg-slate-100 px-4 py-3 text-slate-700 transition hover:bg-slate-200"
          >
            Сбросить
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`absolute inset-x-4 bottom-6 rounded-[28px] border border-rose-200 bg-white p-5 shadow-2xl shadow-slate-950/20 transition-all duration-300 ease-out ${
        isVisible
          ? 'scale-100 opacity-100 animate-shake'
          : 'scale-[0.98] opacity-0'
      }`}
    >
      <div className="rounded-2xl bg-rose-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-700">
          Что говорит звонящий
        </p>
        <p className="mt-2 text-sm font-medium leading-6 text-slate-900">
          Звонящий представляется: «{call.claimedIdentity}»
        </p>
        <p className="mt-3 text-base font-semibold leading-6 text-rose-700">
          Но этот номер НЕ зарегистрирован ни одним банком.
        </p>

        <div className="mt-4 border-t border-rose-100 pt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-rose-800">
            ⚠️ ОПАСНО: номер не зарегистрирован
          </p>
          <p className="mt-2 text-sm leading-6 text-rose-900">
            Этот номер представляется банком, но НЕ является официальным.
            Скорее всего, мошенник.
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-600 p-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-100">
          Главное правило
        </p>
        <p className="mt-2 text-base font-semibold leading-6">
          Нет кодового слова — это мошенник. Положите трубку.
        </p>
      </div>

      <div className="mt-4 rounded-2xl border border-rose-100 bg-slate-50 px-4 py-4">
        <p className="text-sm font-medium text-slate-800">{call.number}</p>
        <p className="mt-1 text-sm text-slate-600">
          {reportCount} человек уже пожаловались на этот номер
        </p>
      </div>

      <button
        type="button"
        onClick={onReport}
        disabled={hasReportedCurrentCall}
        className={`mt-4 w-full rounded-2xl px-4 py-3 transition ${
          hasReportedCurrentCall
            ? 'cursor-not-allowed bg-slate-200 text-slate-500'
            : 'bg-white text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50'
        }`}
      >
        {hasReportedCurrentCall ? 'Спасибо, жалоба отправлена' : 'Пожаловаться'}
      </button>

      <button
        type="button"
        onClick={onReset}
        className="mt-3 w-full rounded-2xl bg-rose-600 px-4 py-3 text-white transition hover:bg-rose-700"
      >
        Сбросить вызов
      </button>
    </div>
  );
}
