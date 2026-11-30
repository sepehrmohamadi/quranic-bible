// i18n.js — UI strings for Quranic Bible (fa default, en fallback)
'use strict';

const I18N = {
  fa: {
    appName: 'قرآن و کتاب مقدس',
    books: 'کتاب‌ها',
    surahs: 'سوره‌ها',
    chapters: 'فصل‌ها',
    about: 'درباره',
    prev: 'قبلی',
    next: 'بعدی',
    selectTranslation: 'انتخاب ترجمه',
    groupQuran: 'قرآن',
    groupBible: 'کتاب مقدس',
    loading: 'در حال بارگذاری…',
    notFound: 'متن مورد نظر یافت نشد.',
    close: 'بستن',
    license: 'مجوز',
    attribution: 'ارجاع',
    source: 'منبع',
    link: 'لینک',
    copyText: 'متن',
    copyOk: 'کپی شد ✓',
    siteLicense: 'کد این وب‌سایت با مجوز GPL-3.0 و متن‌های اصلی آن با CC BY-SA 4.0 منتشر شده است.',
    languageNames: { fa: 'فارسی', en: 'English' },
  },
  en: {
    appName: 'Quranic Bible',
    books: 'Books',
    surahs: 'Surahs',
    chapters: 'Chapters',
    about: 'About',
    prev: 'Previous',
    next: 'Next',
    selectTranslation: 'Choose a translation',
    groupQuran: 'Quran',
    groupBible: 'Bible',
    loading: 'Loading…',
    notFound: 'Requested passage not found.',
    close: 'Close',
    license: 'License',
    attribution: 'Attribution',
    source: 'Source',
    link: 'Link',
    copyText: 'Copy',
    copyOk: 'Copied ✓',
    siteLicense: 'Site code is GPL-3.0; original content is CC BY-SA 4.0.',
    languageNames: { fa: 'فارسی', en: 'English' },
  },
};

function t(key) {
  const lang = window.QB_STATE.uiLang;
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}
