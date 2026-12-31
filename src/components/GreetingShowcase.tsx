import { useState } from 'react';
import { Check, Copy, Link2, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import {
  FRIENDS_LETTER,
  buildShareUrl,
  copyToClipboard,
  getWhatsAppShareLink,
} from '../data/wishes';

interface GreetingShowcaseProps {
  recipientName: string;
  senderName: string;
  onCelebrate: () => void;
}

export function GreetingShowcase({
  recipientName,
  senderName,
  onCelebrate,
}: GreetingShowcaseProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [copied, setCopied] = useState<'none' | 'wish' | 'custom-msg' | 'custom-link'>('none');

  // Toggleable "Send with your name" composer so any friend can pass it on with their own name
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [customFrom, setCustomFrom] = useState(recipientName || senderName || '');
  const [customTo, setCustomTo] = useState('');

  const trimmedSender = senderName.trim();
  const signatureLine = trimmedSender ? `With Love, ${trimmedSender} 🎀` : FRIENDS_LETTER.signature;

  const buildMessage = (to: string, from: string) => {
    const cleanTo = to.trim();
    const cleanFrom = from.trim();
    const shareUrl = buildShareUrl(cleanTo, cleanFrom);
    const intro = cleanTo
      ? `Happy New Year 2027, ${cleanTo}!`
      : 'Happy New Year 2027!';
    const sign = cleanFrom ? `With Love, ${cleanFrom} 🎀` : FRIENDS_LETTER.signature;
    return `${intro} ${FRIENDS_LETTER.emoji}\n\n${FRIENDS_LETTER.openingLine}\n\n${FRIENDS_LETTER.paragraphs[0]}\n\n${sign}\n\nOpen your card:\n${shareUrl}`;
  };

  const mainShareText = buildMessage(recipientName, trimmedSender);
  const customShareUrl = buildShareUrl(customTo, customFrom);
  const customShareText = buildMessage(customTo, customFrom);

  const handleCopy = async (text: string, type: 'wish' | 'custom-msg' | 'custom-link') => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(type);
      window.setTimeout(() => setCopied('none'), 2400);
    }
  };

  const personalizedSalutation = recipientName
    ? `Dear ${recipientName},`
    : FRIENDS_LETTER.salutation;

  return (
    <section
      id="friends"
      aria-label="New Year 2027 greeting letter"
      className="relative z-10 mx-auto w-full max-w-4xl px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-24"
    >
      <article
        aria-live="polite"
        className="stationery-card animate-card-reveal relative mx-auto overflow-hidden rounded-[28px] px-6 py-9 sm:px-12 sm:py-12 md:px-16 md:py-14"
      >
        {/* Delicate gold hairline corner ornaments */}
        <span aria-hidden="true" className="corner-ornament top-4 left-4 rounded-tl-md border-t border-l sm:top-6 sm:left-6" />
        <span aria-hidden="true" className="corner-ornament top-4 right-4 rounded-tr-md border-t border-r sm:top-6 sm:right-6" />
        <span aria-hidden="true" className="corner-ornament bottom-4 left-4 rounded-bl-md border-b border-l sm:bottom-6 sm:left-6" />
        <span aria-hidden="true" className="corner-ornament bottom-4 right-4 rounded-br-md border-b border-r sm:bottom-6 sm:right-6" />

        {/* Subtle pastel lavender top glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F3ECFA]/80 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          {/* Friends Illustration */}
          <div className="mx-auto mt-1 aspect-[4/3] max-w-md overflow-hidden rounded-2xl border border-[#E6CF9C]/40 bg-[#F3ECFA]/70">
            {imageFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                <span className="text-4xl" aria-hidden="true">
                  {FRIENDS_LETTER.emoji}
                </span>
                <span className="font-serif text-sm italic text-[#6E5668]">
                  Cheers to 2027
                </span>
              </div>
            ) : (
              <img
                src={FRIENDS_LETTER.image}
                alt={FRIENDS_LETTER.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full scale-[1.06] object-cover"
              />
            )}
          </div>

          {/* Letter Prose */}
          <div className="mt-8 space-y-5 text-[15.5px] leading-[1.82] text-[#4B3646] sm:text-[16.5px]">
            <p className="font-serif text-xl italic text-[#3B2838] sm:text-2xl">
              {personalizedSalutation}
            </p>
            <p className="font-serif text-lg font-medium leading-relaxed text-[#634385] sm:text-xl">
              “{FRIENDS_LETTER.openingLine}”
            </p>
            {FRIENDS_LETTER.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Three Wishes for 2027 */}
          <div className="mt-9 border-y border-[#E6CF9C]/45 py-6">
            <p className="text-center text-xs font-medium tracking-[0.18em] text-[#9A7440]">
              MY THREE WISHES FOR 2027
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 text-center sm:grid-cols-3 sm:gap-4">
              {FRIENDS_LETTER.promises.map((wish, idx) => (
                <p key={idx} className="font-serif text-[15px] italic text-[#3B2838]">
                  <span className="mr-1.5 text-[#C79D52]" aria-hidden="true">
                    ✦
                  </span>
                  {wish}
                </p>
              ))}
            </div>
          </div>

          {/* Closing Signature & Actions */}
          <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
            <div className="text-center sm:text-left">
              <p className="text-sm text-[#6E5668]">{FRIENDS_LETTER.closing}</p>
              <p className="mt-1 font-serif text-xl font-semibold italic text-[#3B2838] sm:text-2xl">
                {signatureLine}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onCelebrate}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E6CF9C] bg-[#FFFDF8] px-4 py-2 text-sm font-medium text-[#7A5922] transition-colors hover:bg-[#FCF5E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C79D52]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Sparkles
              </button>
              <button
                type="button"
                onClick={() => handleCopy(mainShareText, 'wish')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E6C5D1] bg-[#FFF7FA] px-4 py-2 text-sm font-medium text-[#9E3A5E] transition-colors hover:bg-[#FCEEF3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3426B]"
              >
                {copied === 'wish' ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Wish
                  </>
                )}
              </button>
              <a
                href={getWhatsAppShareLink(mainShareText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1F7A4D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#18633E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F7A4D] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Optional "Send with your own name" toggle for friends passing the card onward */}
          <div className="mt-7 border-t border-[#E6CF9C]/40 pt-6 text-center">
            {!isShareOpen ? (
              <button
                type="button"
                onClick={() => {
                  setCustomFrom((prev) => prev || recipientName || senderName || '');
                  setIsShareOpen(true);
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D8CBE8] bg-[#F6F1FB] px-5 py-2 text-sm font-semibold text-[#5E4182] transition-colors hover:bg-[#ECE2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A579F]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send to your friend with your name
              </button>
            ) : (
              <div className="animate-card-reveal mx-auto max-w-lg rounded-2xl border border-[#E6CF9C]/50 bg-[#FFFDF9] p-5 text-left sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-serif text-lg font-semibold text-[#3B2838]">
                    Forward with your name 💌
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsShareOpen(false)}
                    aria-label="Close share panel"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6E5668] transition-colors hover:bg-[#FCEEF3] hover:text-[#3B2838]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="forward-from" className="block text-xs font-semibold text-[#6E5668]">
                      Your name
                    </label>
                    <input
                      id="forward-from"
                      type="text"
                      value={customFrom}
                      onChange={(e) => setCustomFrom(e.target.value)}
                      placeholder="Enter your name..."
                      maxLength={40}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E5C996]/80 bg-white px-3.5 py-2 text-sm text-[#3B2838] placeholder:text-[#9C8695] focus:border-[#B3426B] focus:outline-none focus:ring-2 focus:ring-[#B3426B]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="forward-to" className="block text-xs font-semibold text-[#6E5668]">
                      Friend&apos;s name (optional)
                    </label>
                    <input
                      id="forward-to"
                      type="text"
                      value={customTo}
                      onChange={(e) => setCustomTo(e.target.value)}
                      placeholder="e.g., Priya"
                      maxLength={40}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E5C996]/80 bg-white px-3.5 py-2 text-sm text-[#3B2838] placeholder:text-[#9C8695] focus:border-[#B3426B] focus:outline-none focus:ring-2 focus:ring-[#B3426B]/20"
                    />
                  </div>
                </div>

                {customFrom.trim() && (
                  <div className="mt-4 space-y-3 border-t border-[#E6CF9C]/40 pt-4">
                    <p className="text-center font-serif text-sm italic text-[#6E5668]">
                      Signed: <span className="font-semibold text-[#B3426B]">With Love, {customFrom.trim()} 🎀</span>
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <a
                        href={getWhatsAppShareLink(customShareText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1F7A4D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#18633E] sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Send on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(customShareText, 'custom-msg')}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E6C5D1] bg-[#FFF7FA] px-4 py-2 text-xs font-semibold text-[#9E3A5E] transition-colors hover:bg-[#FCEEF3] sm:text-sm"
                      >
                        {copied === 'custom-msg' ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            Copy Message
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(customShareUrl, 'custom-link')}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E6CF9C] bg-[#FFFDF8] px-4 py-2 text-xs font-semibold text-[#7A5922] transition-colors hover:bg-[#FCF5E6] sm:text-sm"
                      >
                        {copied === 'custom-link' ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Link Copied!
                          </>
                        ) : (
                          <>
                            <Link2 className="h-4 w-4" aria-hidden="true" />
                            Copy Link
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
