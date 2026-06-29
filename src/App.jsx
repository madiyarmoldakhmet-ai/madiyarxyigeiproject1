import { useEffect, useRef, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { IncomingCallScreen } from './components/IncomingCallScreen';
import { PhoneShell } from './components/PhoneShell';
import { ResultPanel } from './components/ResultPanel';
import { codeWords, officialBankNumbers, scamCalls } from './data/registry';

const initialReportCounts = scamCalls.reduce((accumulator, call) => {
  accumulator[call.number] = call.reports;
  return accumulator;
}, {});

function pickNextCodeWord(previousWord) {
  const availableWords =
    codeWords.length > 1
      ? codeWords.filter((word) => word !== previousWord)
      : codeWords;

  return pickRandomItem(availableWords);
}

function pickRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getOfficialNumber(bankName) {
  return officialBankNumbers.find((entry) => entry.bank === bankName);
}

function getScamCall(callId) {
  return scamCalls.find((entry) => entry.id === callId);
}

const demoScenarios = {
  verifiedHalyk: getOfficialNumber('Halyk Bank'),
  verifiedKaspi: getOfficialNumber('Kaspi Bank'),
  fakeBank: getScamCall('fake-bank-security'),
  policeThreat: getScamCall('police-threat'),
};

export default function App() {
  const [screen, setScreen] = useState('home');
  const [currentCall, setCurrentCall] = useState(null);
  const [result, setResult] = useState(null);
  const [reportCounts, setReportCounts] = useState(initialReportCounts);
  const [hasReportedCurrentCall, setHasReportedCurrentCall] = useState(false);
  const lastCodeWordRef = useRef('');

  useEffect(() => {
    if (screen !== 'incoming' || !currentCall) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      const verifiedEntry = officialBankNumbers.find(
        (entry) => entry.number === currentCall.number && entry.verified,
      );

      if (verifiedEntry) {
        const nextCodeWord = pickNextCodeWord(lastCodeWordRef.current);
        lastCodeWordRef.current = nextCodeWord;

        setResult({
          type: 'verified',
          bank: verifiedEntry.bank,
          codeWord: nextCodeWord,
        });
      } else {
        setResult({
          type: 'scam',
        });
      }

      setScreen('result');
    }, 1500);

    return () => window.clearTimeout(timeoutId);
  }, [currentCall, screen]);

  function startDemoCall(nextCall) {
    if (!nextCall) {
      return;
    }

    setCurrentCall(nextCall);
    setResult(null);
    setHasReportedCurrentCall(false);
    setScreen('incoming');
  }

  function resetToHome() {
    setScreen('home');
    setCurrentCall(null);
    setResult(null);
    setHasReportedCurrentCall(false);
  }

  function handleReport() {
    if (!currentCall || hasReportedCurrentCall) {
      return;
    }

    setReportCounts((previousCounts) => ({
      ...previousCounts,
      [currentCall.number]: (previousCounts[currentCall.number] ?? 0) + 1,
    }));
    setHasReportedCurrentCall(true);
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:py-10">
      <PhoneShell>
        {screen === 'home' ? (
          <HomeScreen
            onStartVerified={() => startDemoCall(demoScenarios.verifiedHalyk)}
            onStartScam={() => startDemoCall(demoScenarios.fakeBank)}
            onStartPoliceScam={() => startDemoCall(demoScenarios.policeThreat)}
            onStartKaspiVerified={() =>
              startDemoCall(demoScenarios.verifiedKaspi)
            }
          />
        ) : (
          <div className="relative h-full">
            <IncomingCallScreen
              number={currentCall?.number ?? ''}
              bankName={
                currentCall?.bank ??
                currentCall?.claimedIdentity ??
                currentCall?.claimedBank ??
                'Банк'
              }
              isDimmed={screen === 'result'}
            />

            {screen === 'result' && result && currentCall && (
              <ResultPanel
                result={result}
                call={currentCall}
                reportCount={reportCounts[currentCall.number] ?? 0}
                hasReportedCurrentCall={hasReportedCurrentCall}
                onAnswer={resetToHome}
                onReset={resetToHome}
                onReport={handleReport}
              />
            )}
          </div>
        )}
      </PhoneShell>
    </main>
  );
}
