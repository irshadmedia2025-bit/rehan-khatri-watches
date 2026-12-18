import { Watch, StoreSettings } from '../types/watch';
import { INITIAL_WATCHES, DEFAULT_SETTINGS } from '../data/initialWatches';

const WATCHES_STORAGE_KEY = 'rehan_khatri_watches_v1';
const SETTINGS_STORAGE_KEY = 'rehan_khatri_settings_v1';

export function getStoredWatches(): Watch[] {
  if (typeof window === 'undefined') return INITIAL_WATCHES;
  try {
    const data = localStorage.getItem(WATCHES_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(WATCHES_STORAGE_KEY, JSON.stringify(INITIAL_WATCHES));
      return INITIAL_WATCHES;
    }
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_WATCHES;
  } catch (err) {
    console.error('Error reading watches from localStorage:', err);
    return INITIAL_WATCHES;
  }
}

export function saveStoredWatches(watches: Watch[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(WATCHES_STORAGE_KEY, JSON.stringify(watches));
  } catch (err) {
    console.error('Error saving watches to localStorage:', err);
  }
}

export function getStoredSettings(): StoreSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const data = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
  } catch (err) {
    console.error('Error reading settings from localStorage:', err);
    return DEFAULT_SETTINGS;
  }
}

export function saveStoredSettings(settings: StoreSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Error saving settings to localStorage:', err);
  }
}

export function resetWatchesToDefaults(): Watch[] {
  saveStoredWatches(INITIAL_WATCHES);
  return INITIAL_WATCHES;
}

export function formatPKR(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generates the direct WhatsApp order link with a pre-filled luxury message
 * containing the watch name, brand, price in PKR, and reference number.
 */
export function buildWhatsAppOrderLink(
  watch: Watch,
  settings: StoreSettings
): string {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const formattedPrice = `PKR ${formatPKR(watch.price)}`;
  
  const textMessage = 
`As-salamu alaykum Rehan Khatri Watches! 🌟

I am interested in ordering this timepiece:
⌚ Watch: ${watch.name}
🏷️ Brand: ${watch.brand}
💎 Ref: ${watch.referenceNumber || 'N/A'}
💰 Price: ${formattedPrice}

Is this available for viewing at your Karachi showroom or for insured delivery?
Thank you!`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(textMessage)}`;
}

/**
 * General inquiry WhatsApp link
 */
export function buildGeneralWhatsAppLink(settings: StoreSettings, customTopic?: string): string {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const msg = customTopic 
    ? `As-salamu alaykum Rehan Khatri Watches! I would like to inquire regarding: ${customTopic}`
    : `As-salamu alaykum Rehan Khatri Watches! I would like to inquire about your luxury timepiece collection in Karachi.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
}
