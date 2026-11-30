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
    search: 'جستجو',
    searchPlaceholder: 'جستجو در متن این ترجمه…',
    searchIn: 'جستجو در',
    searchHint: 'واژه‌های دقیق؛ در نبودِ نتیجه، پیشوند واژه‌ها جستجو می‌شود.',
    loadingIndex: 'در حال بارگذاری نمایهٔ جستجو…',
    noResults: 'نتیجه‌ای یافت نشد.',
    result: 'نتیجه',
    results: 'نتیجه',
    showing: 'نمایش',
    of: 'از',
    license: 'مجوز',
    attribution: 'ارجاع',
    source: 'منبع',
    link: 'لینک',
    copyText: 'متن',
    copyOk: 'کپی شد ✓',
    siteLicense: 'کد این وب‌سایت با مجوز GPL-3.0 و متن‌های اصلی آن با CC BY-SA 4.0 منتشر شده است.',
    aboutContact: '<p>به نام خدا</p>' +
      '<p>این سایت به صورت متن باز توسط سپهر محمدی ایجاد شده و در ' +
      '<a href="https://github.com/sepehrmohamadi/quranic-bible" target="_blank" rel="noopener noreferrer">گیتهاب</a> منتشر شده است.<br>' +
      'در صورت علاقه جهت افزودن ترجمه های آزاد دیگر یا هر گونه پیشنهاد یا نقد از طریق ' +
      '<a href="https://t.me/Sepehr_mohamadi" target="_blank" rel="noopener noreferrer">آی دی تلگرام شخصی</a> یا ' +
      '<a href="https://t.me/Intertextual_wisdom" target="_blank" rel="noopener noreferrer">گروه تلگرامی معرفت بینامتنی</a> با بنده به اشتراک بگذارید.<br>' +
      'همچنین <a href="https://intertextualwisdom.ir/" target="_blank" rel="noopener noreferrer">سایت معرفت بینامتنی</a> را حتما ببینید.</p>' +
      '<p>با تشکر<br>سپهر محمدی</p>',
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
    search: 'Search',
    searchPlaceholder: 'Search this translation…',
    searchIn: 'Search in',
    searchHint: 'Exact words; falls back to prefix matching when nothing is found.',
    loadingIndex: 'Loading search index…',
    noResults: 'No results.',
    result: 'result',
    results: 'results',
    showing: 'showing',
    of: 'of',
    license: 'License',
    attribution: 'Attribution',
    source: 'Source',
    link: 'Link',
    copyText: 'Copy',
    copyOk: 'Copied ✓',
    siteLicense: 'Site code is GPL-3.0; original content is CC BY-SA 4.0.',
    aboutContact: '<p>In the name of God</p>' +
      '<p>This site has been created as open source by Sepehr Mohamadi and published on ' +
      '<a href="https://github.com/sepehrmohamadi/quranic-bible" target="_blank" rel="noopener noreferrer">GitHub</a>.<br>' +
      'If you are interested in adding other free translations, or have any suggestion or critique, please share them with me via my ' +
      '<a href="https://t.me/Sepehr_mohamadi" target="_blank" rel="noopener noreferrer">personal Telegram</a> or the ' +
      '<a href="https://t.me/Intertextual_wisdom" target="_blank" rel="noopener noreferrer">Intertextual Wisdom Telegram group</a>.<br>' +
      'Also make sure to visit the <a href="https://intertextualwisdom.ir/" target="_blank" rel="noopener noreferrer">Intertextual Wisdom website</a>.</p>' +
      '<p>Thank you<br>Sepehr Mohamadi</p>',
    languageNames: { fa: 'فارسی', en: 'English' },
  },
};

function t(key) {
  const lang = window.QB_STATE.uiLang;
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}
