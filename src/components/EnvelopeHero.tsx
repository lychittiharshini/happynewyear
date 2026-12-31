import { ASSETS } from '../data/wishes';

interface EnvelopeHeroProps {
  recipientName: string;
  senderName: string;
  isOpening: boolean;
  onOpen: () => void;
  onChangeSender?: () => void;
}

export function EnvelopeHero({
  recipientName,
  senderName,
  isOpening,
  onOpen,
  onChangeSender,
}: EnvelopeHeroProps) {
  return (
    <section
      aria-label="New Year 2027 Welcome"
      className="relative flex min-h-[calc(100svh-72px)] w-full items-center justify-center px-4 py-8 sm:px-6 sm:py-12"
    >
      {/* Subtle watercolor backdrop art behind the welcome stage */}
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

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center animate-fade-up">
        {recipientName ? (
          <p className="mb-3 font-serif text-base italic tracking-wide text-[#8B6BAE] sm:text-lg">
            A little New Year wish for {recipientName}
          </p>
        ) : (
          <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#9A7440] sm:text-[13px]">
            NEW YEAR EDITION · 2027
          </p>
        )}

        <h1 className="font-serif text-[clamp(2.2rem,5.4vw,3.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#3B2838] [text-wrap:balance]">
          Happy New Year 2027! ✨
        </h1>

        <p className="mt-3 max-w-md font-serif text-lg italic text-[#6E5668] sm:mt-4 sm:text-xl">
          A little happiness, made with love.
        </p>

        {/* Interactive 3D Pastel Envelope */}
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          aria-label="Open your New Year 2027 wishes envelope"
          className="group relative mt-10 mb-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C95B82] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF9F5] sm:mt-12 sm:mb-10"
        >
          <div className="envelope-stage animate-envelope-bob relative h-[200px] w-[290px] sm:h-[236px] sm:w-[356px]">
            {/* Soft blush ambient shadow beneath envelope */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-full bg-[#C95B82]/18 blur-xl transition-transform duration-500 group-hover:scale-105"
            />

            {/* Envelope Back Body */}
            <div
              className="absolute inset-0 overflow-hidden rounded-2xl border border-[#E5C996]/60 bg-gradient-to-br from-[#FBE6EE] via-[#F6EBF8] to-[#F7DCE6]"
              style={{ boxShadow: 'var(--shadow-envelope)' }}
            >
              {/* Delicate striped pastel liner visible when flap opens */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[55%] opacity-55"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(135deg, rgba(255,255,255,0.65) 0px, rgba(255,255,255,0.65) 10px, rgba(214,193,234,0.38) 10px, rgba(214,193,234,0.38) 20px)',
                }}
              />
            </div>

            {/* Inner Peeking Cream Letter Card */}
            <div
              className={`envelope-letter absolute left-1/2 bottom-3 z-10 flex h-[84%] w-[86%] -translate-x-1/2 flex-col items-center justify-center rounded-xl border border-[#E4C992]/60 bg-[#FFFEFB] px-4 py-3 text-center shadow-[0_6px_18px_-8px_rgba(120,76,96,0.22)] ${
                isOpening ? 'envelope-letter-open' : 'group-hover:-translate-y-2'
              }`}
            >
              <span className="text-[10px] font-medium tracking-[0.24em] text-[#A88240] sm:text-[11px]">
                LITTLE WISHES
              </span>
              <span className="mt-1 font-serif text-3xl font-semibold text-[#C95B82] sm:text-4xl">
                2027
              </span>
              <span className="mt-1 font-serif text-xs italic text-[#6E5668] sm:text-sm">
                {recipientName ? `Especially for ${recipientName}` : 'Warm hugs & bright days'}
              </span>
              <div className="mt-2 h-px w-14 bg-[#E6CF9C]" />
            </div>

            {/* Envelope Front Left/Right/Bottom Folds (SVG for razor-sharp stationery seams) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 240"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-2xl"
            >
              <defs>
                <linearGradient id="leftFold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FDF1F6" />
                  <stop offset="100%" stopColor="#F5DCE6" />
                </linearGradient>
                <linearGradient id="rightFold" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F8F1FB" />
                  <stop offset="100%" stopColor="#EEDDF3" />
                </linearGradient>
                <linearGradient id="bottomFold" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#FFF6F9" />
                  <stop offset="100%" stopColor="#F7E1EA" />
                </linearGradient>
              </defs>
              {/* Left flap */}
              <polygon points="0,0 185,132 0,240" fill="url(#leftFold)" stroke="#E6CF9C" strokeWidth="0.8" />
              {/* Right flap */}
              <polygon points="360,0 175,132 360,240" fill="url(#rightFold)" stroke="#E6CF9C" strokeWidth="0.8" />
              {/* Bottom triangle */}
              <polygon points="0,240 180,118 360,240" fill="url(#bottomFold)" stroke="#E6CF9C" strokeWidth="1" />
            </svg>

            {/* Top Flap that flips open in 3D */}
            <div
              className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%] ${
                isOpening ? 'envelope-flap-open' : ''
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 360 140"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_6px_10px_rgba(148,96,120,0.14)]"
              >
                <defs>
                  <linearGradient id="topFlap" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#FCE9F0" />
                    <stop offset="100%" stopColor="#F4D3E1" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,12 Q0,0 14,0 L346,0 Q360,0 360,12 L192,130 Q180,138 168,130 Z"
                  fill="url(#topFlap)"
                  stroke="#E5C996"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Embossed Gold Wax Seal with Cute Bow */}
            <div
              className={`envelope-seal animate-seal-pulse pointer-events-none absolute left-1/2 top-[53%] z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F5E4B8] bg-gradient-to-br from-[#DFB968] via-[#C99C49] to-[#AC7D30] shadow-[0_8px_18px_rgba(155,108,38,0.34)] sm:h-16 sm:w-16 ${
                isOpening ? 'envelope-seal-open' : ''
              }`}
            >
              <div className="flex h-[84%] w-[84%] items-center justify-center rounded-full border border-[#F5E4B8]/65">
                <svg
                  aria-hidden="true"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-[#FFF8EA]"
                >
                  <path
                    d="M12 10.5C10.1 6.7 4.4 5.5 3.6 8.8c-.7 2.8 3.6 4.7 8.4 3.4 4.8 1.3 9.1-.6 8.4-3.4-.8-3.3-6.5-2.1-8.4 1.7z"
                    fill="currentColor"
                    fillOpacity="0.92"
                  />
                  <path
                    d="M10.4 12.2L6.8 18.4l3.5-1.7 1.7 2.1M13.6 12.2l3.6 6.2-3.5-1.7-1.7 2.1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </button>

        {/* Primary CTA Button */}
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B3426B] px-8 py-3 text-base font-semibold text-white shadow-[0_14px_30px_-10px_rgba(179,66,107,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9C355B] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3426B] focus-visible:ring-offset-2 disabled:opacity-80"
        >
          {isOpening ? 'Opening your wishes...' : 'Open Your Wishes 💌'}
        </button>

        <p className="mt-4 text-xs text-[#6E5668]/90">
          {senderName
            ? `With Love, ${senderName} 🎀 · Tap the envelope or button to open`
            : 'Tap the envelope or button to open your wish'}
        </p>
        {onChangeSender && (
          <button
            type="button"
            onClick={onChangeSender}
            className="mt-2 cursor-pointer text-xs font-medium text-[#8B6BAE] underline decoration-[#D8CBE8] underline-offset-4 transition-colors hover:text-[#B3426B]"
          >
            {recipientName ? `Not ${recipientName}? Change name` : 'Change name'}
          </button>
        )}
      </div>
    </section>
  );
}
