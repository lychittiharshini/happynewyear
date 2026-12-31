import { useEffect, useRef, useState } from 'react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { FireworksCanvas, type FireworksHandle } from './components/FireworksCanvas';
import { FloatingAtmosphere } from './components/FloatingAtmosphere';
import { SenderPrompt } from './components/SenderPrompt';
import { EnvelopeHero } from './components/EnvelopeHero';
import { GreetingShowcase } from './components/GreetingShowcase';
import { playSparkleChime } from './utils/chime';

const FRIEND_STORAGE_KEY = 'little_wishes_friend_name';

interface InitialState {
  recipient: string;
  sender: string;
  hasEnteredName: boolean;
}

function readInitialState(): InitialState {
  if (typeof window === 'undefined') {
    return { recipient: '', sender: '', hasEnteredName: false };
  }
  const params = new URLSearchParams(window.location.search);
  const urlRecipient = (params.get('to') || '').trim().slice(0, 50);
  const urlSender = (params.get('from') || '').trim().slice(0, 40);

  if (urlRecipient) {
    return { recipient: urlRecipient, sender: urlSender, hasEnteredName: true };
  }

  let savedName = '';
  try {
    savedName = (window.localStorage.getItem(FRIEND_STORAGE_KEY) || '').trim().slice(0, 40);
  } catch {
    // Ignore storage access errors in restricted browsers
  }

  return { recipient: savedName, sender: urlSender, hasEnteredName: false };
}

export default function App() {
  const initial = useRef(readInitialState()).current;
  const fireworksRef = useRef<FireworksHandle | null>(null);

  const [friendName, setFriendName] = useState(initial.recipient);
  const [senderName] = useState(initial.sender);
  const [hasEnteredName, setHasEnteredName] = useState(initial.hasEnteredName);
  const [isOpening, setIsOpening] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const activeFriend = friendName.trim();
  const activeSender = senderName.trim();

  const handleCelebrate = () => {
    fireworksRef.current?.launchCelebration();
  };

  const handleSparkleBurst = () => {
    fireworksRef.current?.launchBurst();
    playSparkleChime(soundEnabled);
  };

  const handleNameContinue = (name: string) => {
    setFriendName(name);
    try {
      window.localStorage.setItem(FRIEND_STORAGE_KEY, name);
    } catch {
      // Ignore storage access errors
    }
    setHasEnteredName(true);
    playSparkleChime(soundEnabled);
    fireworksRef.current?.launchBurst();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeName = () => {
    setHasOpened(false);
    setIsOpening(false);
    setHasEnteredName(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);
    playSparkleChime(soundEnabled);
    fireworksRef.current?.launchCelebration();

    window.setTimeout(() => {
      setHasOpened(true);
      setIsOpening(false);
      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 40);
    }, 1050);
  };

  const handleReplayEnvelope = () => {
    if (!hasEnteredName) return;
    setHasOpened(false);
    setIsOpening(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (hasEnteredName && activeFriend) {
      document.title = `For ${activeFriend} · Little Wishes 🎀 2027`;
    } else {
      document.title = 'Little Wishes 🎀 — Happy New Year 2027';
    }
  }, [hasEnteredName, activeFriend]);

  return (
    <div className="stationery-bg relative min-h-svh w-full text-[#3B2838]">
      {/* Subtle Ambient Hearts, Stars & Sparkles */}
      <FloatingAtmosphere />

      {/* Pastel & Gold Fireworks Overlay */}
      <FireworksCanvas ref={fireworksRef} />

      {/* Clean Single-Row Header */}
      <header className="sticky top-0 z-30 border-b border-[#E6CF9C]/35 bg-[#FFF9F5]/82 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={hasEnteredName ? handleReplayEnvelope : undefined}
            className={`whitespace-nowrap shrink-0 rounded-md font-serif text-lg font-semibold tracking-tight text-[#3B2838] transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3426B] sm:text-xl ${
              hasEnteredName ? 'cursor-pointer hover:opacity-80' : 'cursor-default'
            }`}
          >
            Little Wishes 🎀
          </button>

          {/* Zone 2: Clean nav links when greeting is opened */}
          {hasOpened && (
            <nav
              aria-label="Greeting sections"
              className="hidden items-center gap-7 text-sm font-medium text-[#6E5668] md:flex"
            >
              <a
                href="#friends"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#6C4A91]"
              >
                My Wish
              </a>
              <button
                type="button"
                onClick={handleReplayEnvelope}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#B3426B]"
              >
                Envelope
              </button>
              <button
                type="button"
                onClick={handleChangeName}
                className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#B3426B]"
              >
                Change Name
              </button>
            </nav>
          )}

          {/* Zone 3: Lightweight celebration actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              aria-label={soundEnabled ? 'Mute sparkle chime' : 'Enable sparkle chime'}
              title={soundEnabled ? 'Mute chime' : 'Enable chime'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E6CF9C]/55 bg-[#FFFEFC] text-[#6E5668] transition-colors hover:border-[#D6B26E] hover:text-[#3B2838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3426B]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleSparkleBurst}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-[#E6CF9C] bg-[#FFFEFC] px-3.5 py-2 text-xs font-semibold text-[#7A5922] transition-colors hover:bg-[#FCF5E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79D52] sm:px-4 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Fireworks
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {!hasEnteredName ? (
          <SenderPrompt
            initialName={friendName}
            senderName={activeSender}
            onContinue={handleNameContinue}
          />
        ) : !hasOpened ? (
          <EnvelopeHero
            recipientName={activeFriend}
            senderName={activeSender}
            isOpening={isOpening}
            onOpen={handleOpenEnvelope}
            onChangeSender={handleChangeName}
          />
        ) : (
          <div className="animate-fade-up">
            {/* Joyful Personalized Banner */}
            <div className="mx-auto max-w-3xl px-4 pt-9 text-center sm:px-6 sm:pt-12">
              {activeFriend && (
                <p className="mb-2 font-serif text-lg italic text-[#8B6BAE]">
                  Happy New Year 2027, {activeFriend}
                </p>
              )}
              <h1 className="font-serif text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.14] text-[#3B2838] [text-wrap:balance]">
                Wishing You a Gentle, Sparkling 2027 ✨
              </h1>
              <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-[#6E5668] sm:text-base">
                May your year be filled with laughter, brave adventures, and people who make you smile.
              </p>
            </div>

            {/* Friends Greeting Letter */}
            <GreetingShowcase
              recipientName={activeFriend}
              senderName={activeSender}
              onCelebrate={handleSparkleBurst}
            />
          </div>
        )}
      </main>

      {/* Clean, Reusable Stationery Footer */}
      <footer className="relative z-10 border-t border-[#E6CF9C]/40 bg-[#FFF9F5]/85 px-4 py-10 text-center sm:px-6">
        <p className="font-serif text-lg text-[#3B2838]">Made with love ♡</p>
        <p className="mt-1 font-serif text-xl font-semibold italic text-[#B3426B]">
          {activeSender ? `With Love, ${activeSender} 🎀` : 'With Love 🎀'}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#6E5668]">
          <span>Little Wishes · 2027</span>
          {hasEnteredName && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleChangeName}
                className="cursor-pointer underline decoration-[#D6B26E] underline-offset-4 transition-colors hover:text-[#B3426B]"
              >
                Change Name
              </button>
            </>
          )}
          {hasOpened && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleReplayEnvelope}
                className="cursor-pointer underline decoration-[#D6B26E] underline-offset-4 transition-colors hover:text-[#B3426B]"
              >
                Replay Envelope
              </button>
            </>
          )}
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={handleCelebrate}
            className="cursor-pointer underline decoration-[#D6B26E] underline-offset-4 transition-colors hover:text-[#B3426B]"
          >
            Launch Fireworks
          </button>
        </div>
      </footer>
    </div>
  );
}
