import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_INFO } from '../constants/assets';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../i18n/translations';
import {
  buildWhatsAppServiceUrl,
  filterServiceCategories,
  resolveInitialLanguage,
} from './siteLogic';

test('all 4 languages define complete matching structures for services, FAQ, trust, and steps', () => {
  const itCategories = TRANSLATIONS.it.services.categories;
  assert.equal(itCategories.length, 6);

  for (const lang of SUPPORTED_LANGUAGES) {
    const content = TRANSLATIONS[lang];
    assert.equal(content.trust.length, 4, `${lang} should have 4 trust metrics`);
    assert.equal(content.howItWorks.steps.length, 3, `${lang} should have 3 process steps`);
    assert.equal(content.faq.items.length, 6, `${lang} should have 6 FAQ items`);
    assert.equal(content.services.categories.length, 6, `${lang} should have 6 service categories`);
    assert.ok(content.about.paragraphs.length === 3, `${lang} should have 3 bio paragraphs`);
    assert.ok(content.legal.privacySections.length >= 3, `${lang} should have privacy sections`);
    assert.ok(content.legal.cookieSections.length >= 3, `${lang} should have cookie sections`);

    content.services.categories.forEach((cat, index) => {
      assert.equal(
        cat.id,
        itCategories[index].id,
        `${lang} category ${index} id should match Italian order`,
      );
      assert.equal(
        cat.items.length,
        itCategories[index].items.length,
        `${lang} category ${cat.id} item count should match Italian`,
      );
    });
  }
});

test('non-Italian translations retain official Italian administrative terms for clarity', () => {
  const requiredItalianTerms = [
    'Modello 730',
    'ISEE',
    'NASpI',
    'Legge 104',
    'Permesso di soggiorno',
    'SIISL',
  ];

  for (const lang of ['ua', 'en', 'ru'] as const) {
    const allServiceText = TRANSLATIONS[lang].services.categories
      .flatMap((category) => category.items)
      .join(' ');

    for (const term of requiredItalianTerms) {
      assert.ok(
        allServiceText.includes(term),
        `Expected ${lang} services to retain Italian term "${term}"`,
      );
    }
  }
});

test('filterServiceCategories returns all categories or exact filtered category', () => {
  const categories = TRANSLATIONS.it.services.categories;
  assert.equal(filterServiceCategories(categories, 'all').length, 6);

  const fiscalOnly = filterServiceCategories(categories, 'fiscal');
  assert.equal(fiscalOnly.length, 1);
  assert.equal(fiscalOnly[0].id, 'fiscal');
  assert.equal(fiscalOnly[0].title, 'Assistenza fiscale e tributaria');
});

test('resolveInitialLanguage defaults to Italian for missing or invalid stored values', () => {
  assert.equal(resolveInitialLanguage(null), 'it');
  assert.equal(resolveInitialLanguage('de'), 'it');
  assert.equal(resolveInitialLanguage('ua'), 'ua');
  assert.equal(resolveInitialLanguage('en'), 'en');
  assert.equal(resolveInitialLanguage('ru'), 'ru');
});

test('buildWhatsAppServiceUrl produces valid wa.me links with encoded context', () => {
  assert.equal(
    buildWhatsAppServiceUrl('Buongiorno'),
    'https://wa.me/393388118305',
  );
  const contextual = buildWhatsAppServiceUrl(
    'Buongiorno, informazioni su:',
    'Immigrazione e cittadinanza',
  );
  assert.ok(contextual.startsWith('https://wa.me/393388118305?text='));
  assert.ok(contextual.includes(encodeURIComponent('Immigrazione e cittadinanza')));
});

test('contacts are unified under +39 338 811 8305 with no +380 number and PEC placeholder in all languages', () => {
  assert.equal(CONTACT_INFO.phoneDisplay, '+39 338 811 8305');
  assert.equal(CONTACT_INFO.phoneUrl, 'tel:+393388118305');
  assert.equal(CONTACT_INFO.whatsappBaseUrl, 'https://wa.me/393388118305');
  assert.equal(CONTACT_INFO.viberUrl, 'viber://chat?number=%2B393388118305');
  assert.equal(CONTACT_INFO.email, 'cafunsicmalta@gmail.com');
  assert.equal(CONTACT_INFO.emailUrl, 'mailto:cafunsicmalta@gmail.com');

  const serializedAll = JSON.stringify({ CONTACT_INFO, TRANSLATIONS });
  assert.equal(serializedAll.includes('380'), false, 'Old Ukrainian number must be completely removed');

  for (const lang of SUPPORTED_LANGUAGES) {
    assert.ok(
      TRANSLATIONS[lang].footer.pecPlaceholder.includes('PEC:'),
      `${lang} should define a PEC placeholder`,
    );
    assert.ok(
      TRANSLATIONS[lang].legal.privacySections[0].body.includes('+39 338 811 8305'),
      `${lang} privacy modal should include the unified Italian phone number`,
    );
  }
});
