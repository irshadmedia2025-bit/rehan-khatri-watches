import { Watch, StoreSettings } from '../types/watch';
import { INITIAL_WATCHES, DEFAULT_SETTINGS } from '../data/initialWatches';

const WATCHES_STORAGE_KEY = 'rehan_khatri_watches_v2';
const SETTINGS_STORAGE_KEY = 'rehan_khatri_settings_v2';
const OLD_WATCHES_KEY = 'rehan_khatri_watches_v1';
const OLD_SETTINGS_KEY = 'rehan_khatri_settings_v1';

export function getStoredWatches(): Watch[] {
  if (typeof window === 'undefined') return INITIAL_WATCHES;
  try {
    // Check v2 key first
    let data = localStorage.getItem(WATCHES_STORAGE_KEY);
    
    // If v2 doesn't exist, check v1 for user-added watches to migrate them
    if (!data) {
      const v1Data = localStorage.getItem(OLD_WATCHES_KEY);
      if (v1Data) {
        try {
          const parsedV1 = JSON.parse(v1Data);
          if (Array.isArray(parsedV1) && parsedV1.length > 0) {
            data = v1Data;
            localStorage.setItem(WATCHES_STORAGE_KEY, v1Data);
          }
        } catch {
          // ignore
        }
      }
    }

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

export function saveStoredWatches(watches: Watch[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const json = JSON.stringify(watches);
    localStorage.setItem(WATCHES_STORAGE_KEY, json);
    // Also update v1 key for legacy compatibility
    try {
      localStorage.setItem(OLD_WATCHES_KEY, json);
    } catch {
      // ignore
    }
    // Dispatch custom event so all open views/tabs update immediately
    window.dispatchEvent(new CustomEvent('rk_watches_updated', { detail: watches }));
    return true;
  } catch (err) {
    console.error('Error saving watches to localStorage:', err);
    return false;
  }
}

export function getStoredSettings(): StoreSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    // Check v2 settings
    const data = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!data) {
      // Check if v1 exists
      const oldData = localStorage.getItem(OLD_SETTINGS_KEY);
      let parsed = DEFAULT_SETTINGS;
      if (oldData) {
        try {
          parsed = { ...DEFAULT_SETTINGS, ...JSON.parse(oldData) };
        } catch {
          parsed = DEFAULT_SETTINGS;
        }
      }
      // Force new requested phone number & address
      parsed.whatsappNumber = '92323296015X';
      parsed.whatsappDisplay = '+92 323 296015X';
      parsed.address = 'Shop No. 61, Street 02, Burhani Center, M.A. Jinnah Road, Karachi';
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(parsed));
      return parsed;
    }

    const parsed = JSON.parse(data);

    // If existing session still has the previous phone or old Ocean Mall address, automatically update to requested info
    if (
      parsed.whatsappNumber === '923002842841' ||
      !parsed.whatsappNumber ||
      parsed.address?.includes('Ocean Mall') ||
      !parsed.address
    ) {
      const updated = {
        ...DEFAULT_SETTINGS,
        ...parsed,
        whatsappNumber: '92323296015X',
        whatsappDisplay: '+92 323 296015X',
        address: 'Shop No. 61, Street 02, Burhani Center, M.A. Jinnah Road, Karachi',
      };
      saveStoredSettings(updated);
      return updated;
    }

    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch (err) {
    console.error('Error reading settings from localStorage:', err);
    return DEFAULT_SETTINGS;
  }
}

export function saveStoredSettings(settings: StoreSettings): void {
  if (typeof window === 'undefined') return;
  try {
    const json = JSON.stringify(settings);
    localStorage.setItem(SETTINGS_STORAGE_KEY, json);
    try {
      localStorage.setItem(OLD_SETTINGS_KEY, json);
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent('rk_settings_updated', { detail: settings }));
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
 * Clean phone string while preserving requested format like 92323296015X
 */
export function getCleanWhatsAppPhone(rawPhone?: string): string {
  if (!rawPhone) return '92323296015X';
  return rawPhone.replace(/[\s\-+()]/g, '');
}

/**
 * Generates the direct WhatsApp order link with a pre-filled luxury message
 * containing the watch name, brand, price in PKR, and reference number.
 */
export function buildWhatsAppOrderLink(
  watch: Watch,
  settings: StoreSettings
): string {
  const cleanPhone = getCleanWhatsAppPhone(settings.whatsappNumber);
  const formattedPrice = `PKR ${formatPKR(watch.price)}`;
  
  const textMessage = 
`As-salamu alaykum Rehan Khatri Watches! 🌟

I am interested in ordering this timepiece:
⌚ Watch: ${watch.name}
🏷️ Brand: ${watch.brand}
💎 Ref: ${watch.referenceNumber || 'N/A'}
💰 Price: ${formattedPrice}

Is this available at Shop No. 61, Burhani Center, M.A. Jinnah Road, Karachi or for delivery?
Thank you!`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(textMessage)}`;
}

/**
 * General inquiry WhatsApp link
 */
export function buildGeneralWhatsAppLink(settings: StoreSettings, customTopic?: string): string {
  const cleanPhone = getCleanWhatsAppPhone(settings.whatsappNumber);
  const msg = customTopic 
    ? `As-salamu alaykum Rehan Khatri Watches! I would like to inquire regarding: ${customTopic}`
    : `As-salamu alaykum Rehan Khatri Watches! I would like to inquire about your luxury timepiece collection at Burhani Center, M.A. Jinnah Road, Karachi.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
}

/**
 * Compresses and resizes an uploaded user image client-side to prevent hitting localStorage quota limits.
 * Downscales images to max 800px width/height and outputs JPEG ~60KB.
 */
export function compressImage(
  file: File,
  maxDimension = 800,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('Invalid file result'));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(reader.result as string); // fallback to raw data
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
