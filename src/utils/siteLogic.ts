import { CONTACT_INFO } from '../constants/assets';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';
import { Language, ServiceCategory, ServiceCategoryId } from '../i18n/types';

export type ServiceFilter = 'all' | ServiceCategoryId;

export function isSupportedLanguage(value: string | null | undefined): value is Language {
  if (!value) return false;
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

export function resolveInitialLanguage(stored: string | null | undefined): Language {
  return isSupportedLanguage(stored) ? stored : 'it';
}

export function filterServiceCategories(
  categories: ServiceCategory[],
  activeFilter: ServiceFilter,
): ServiceCategory[] {
  if (activeFilter === 'all') {
    return categories;
  }
  return categories.filter((category) => category.id === activeFilter);
}

export function buildWhatsAppServiceUrl(prefillPrefix: string, categoryTitle?: string): string {
  if (!categoryTitle) {
    return CONTACT_INFO.whatsappBaseUrl;
  }
  const message = `${prefillPrefix} ${categoryTitle}`.trim();
  return `${CONTACT_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below when clipboard permission is blocked in embedded iframe
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
