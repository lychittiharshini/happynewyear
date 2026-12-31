import friendsArt from '../assets/images/friends_greeting_art_1798740257798.jpg';
import skyWash from '../assets/images/pastel_sky_wash_1798740257772.jpg';

export const ASSETS = {
  friendsArt,
  skyWash,
} as const;

export interface GreetingLetter {
  emoji: string;
  label: string;
  cardTitle: string;
  salutation: string;
  openingLine: string;
  paragraphs: string[];
  promises: string[];
  closing: string;
  signature: string;
  image: string;
  imageAlt: string;
}

export const FRIENDS_LETTER: GreetingLetter = {
  emoji: '🫶',
  label: 'Friends Wish',
  cardTitle: 'For My Friends',
  salutation: 'To My Favorite People,',
  openingLine: 'Thank you for turning ordinary days into stories we still laugh about.',
  paragraphs: [
    'Happy New Year 2027! Looking back, my brightest memories always have your voices, your jokes, and your kindness woven right through them. Thank you for showing up, cheering the loudest, listening without judgment, and making every chapter softer and brighter.',
    'This year, I am wishing you bold adventures, unexpected wins, calm hearts, and dreams that finally unfold in ways even better than you imagined. May your coffee stay warm, your playlists stay timeless, and your hardest days feel lighter because we are in it together.',
    'Let us say yes to more spontaneous plans, late-night talks, silly photos, and memories we will talk about for years to come. So lucky to walk into 2027 with friends like you.',
  ],
  promises: [
    'Loud laughter and spontaneous weekend plans',
    'Big dreams turning into real milestones',
    'Memories worth keeping forever',
  ],
  closing: 'So much love and cheers to us,',
  signature: 'With Love, Harshini 🎀',
  image: ASSETS.friendsArt,
  imageAlt: 'Watercolor bouquet of lavender, blush roses, pink ribbon, and golden sparklers',
};

export function buildShareUrl(recipientName: string, senderName?: string): string {
  const cleanRecipient = recipientName.trim();
  const cleanSender = (senderName || '').trim();
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://little-wishes-2027.vercel.app/';
  const params = new URLSearchParams();
  if (cleanRecipient) params.set('to', cleanRecipient);
  if (cleanSender) params.set('from', cleanSender);
  const query = params.toString();
  return query ? `${baseUrl}?${query}` : baseUrl;
}

export function getWhatsAppShareLink(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted webviews or iframes
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
