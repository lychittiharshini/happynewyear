import { useState, type FormEvent } from 'react';
import { ASSETS } from '../data/wishes';

interface FriendNamePromptProps {
  initialName: string;
  senderName?: string;
  onContinue: (name: string) => void;
}

export function SenderPrompt({ initialName, senderName, onContinue }: FriendNamePromptProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) {
      setError('Please enter your name to open your wish.');
      return;
    }
    setError('');
    onContinue(cleaned);
  };

  return (
    <section
      aria-labelledby="friend-name-heading"
      className="relative flex min-h-[calc(100svh-64px)] w-full items-center justify-center px-4 py-10 sm:px-6 sm:py-14"
    >
      {/* Dreamy watercolor wash behind the welcome prompt */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={ASSETS.skyWash}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FFF9F5]/45 via-transparent to-[#FFF9F5]"
        />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="stationery-card animate-fade-up relative z-10 mx-auto w-full max-w-md overflow-hidden rounded-[28px] px-6 py-10 text-center sm:px-10 sm:py-12"
      >
        {/* Gold hairline corner ornaments */}
        <span aria-hidden="true" className="corner-ornament top-4 left-4 rounded-tl-md border-t border-l" />
        <span aria-hidden="true" className="corner-ornament top-4 right-4 rounded-tr-md border-t border-r" />
        <span aria-hidden="true" className="corner-ornament bottom-4 left-4 rounded-bl-md border-b border-l" />
        <span aria-hidden="true" className="corner-ornament bottom-4 right-4 rounded-br-md border-b border-r" />

        <p className="text-xs font-medium tracking-[0.22em] text-[#9A7440]">
          LITTLE WISHES · 2027
        </p>

        <h1
          id="friend-name-heading"
          className="mt-3 font-serif text-[clamp(1.75rem,4vw,2.25rem)] font-semibold leading-[1.2] text-[#3B2838] [text-wrap:balance]"
        >
          A little New Year surprise awaits you 💌
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#6E5668] sm:text-[15px]">
          {senderName
            ? `Enter your name to unwrap a heartfelt 2027 wish sent to you by ${senderName}.`
            : 'Enter your name to unwrap a heartfelt New Year 2027 wish made just for you.'}
        </p>

        <div className="mt-7 text-left">
          <label htmlFor="friend-name-input" className="sr-only">
            Your name
          </label>
          <input
            id="friend-name-input"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error && e.target.value.trim()) setError('');
            }}
            placeholder="Enter your name..."
            maxLength={40}
            autoComplete="given-name"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'friend-name-error' : undefined}
            className="min-h-[50px] w-full rounded-full border border-[#E5C996]/80 bg-[#FFFDFA] px-5 py-3 text-center text-base text-[#3B2838] placeholder:text-[#9C8695] transition-colors focus:border-[#B3426B] focus:outline-none focus:ring-2 focus:ring-[#B3426B]/20"
          />
          {error && (
            <p
              id="friend-name-error"
              role="alert"
              className="mt-2.5 text-center text-xs font-medium text-[#B3426B]"
            >
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B3426B] px-8 py-3 text-base font-semibold text-white shadow-[0_14px_30px_-10px_rgba(179,66,107,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9C355B] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3426B] focus-visible:ring-offset-2"
        >
          Continue ✨
        </button>
      </form>
    </section>
  );
}
