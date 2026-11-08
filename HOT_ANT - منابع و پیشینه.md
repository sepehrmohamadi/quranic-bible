# HOT_ANT — منابع، پیشینه و زنجیرهٔ انتقال متن

> مستندسازیِ خودِ اظهارات منبعیِ ماژول `HOT_ANT` بر پایهٔ فایل‌های بستهٔ FarsiBiblePack V2. این سند نقل قول دست‌نخورده از `mods.d\hot_ant.conf` را در کنار برگردان فارسی و تجزیهٔ آن نگه می‌دارد تا پیشینهٔ متن در آینده گم نشود.

## ۱. جایی که منابع توضیح داده شده است

اظهارات منبعیِ رسمی در **`mods.d\hot_ant.conf`**، در دو کلید `About=` و `License=` نوشته شده است:

```
E:\Archive\Desktop\Research Desktop\FarsiBiblePack\mods.d\hot_ant.conf
```

فهرست کامل فایل‌های مستندساز در بسته:

| فایل | نقش | زبان |
|---|---|---|
| `mods.d\hot_ant.conf` | اظهارات رسمی منبع، نسخه، تاریخ و مجوز (`About` و `License`) | انگلیسی |
| `Arabic_Transliteration.htm` | سند روش‌شناسی نویسه‌گردانی: هدف، روش، دو مثال تطبیقی، پیوند به جدول‌ها | فارسی |
| `Farsi_Bible_Pack.htm` | معرفی بستهٔ ویرایش دوم و جایگاه `HOT_ANT` در میان ماژول‌ها | فارسی |
| `HAT.pdf` | جدول نویسه‌گردانی عبری به عربی، V1.0 — 2008-11-22 | انگلیسی |
| `AAT.pdf` | جدول نویسه‌گردانی آرامی به عربی، V1.0 — 2008-11-22 | انگلیسی |
| `Info\FarsiBiblePack.about.txt` | نویسنده، ایمیل، وب‌گاه | انگلیسی |
| `Info\FarsiBiblePack.message.txt` | فهرست هفت ماژول بسته | انگلیسی |
| `Info\Bible Pack.xlsx`، `Info\files.xlsx` | فهرست ماژول‌ها و فایل‌های بسته | انگلیسی |

جست‌وجوی کل بسته نشان داد متن منبعیِ دیگری وجود ندارد: `Info\project.aedprj` (پروژهٔ AutoPlay) فقط راه‌انداز است و هیچ توضیح منبعی در آن نیست.

هر دو صفحهٔ فارسیِ بسته با کدگذاری Windows-1256 ذخیره شده‌اند و مستقیم خوانا نیستند؛ متن استخراجشدهٔ آن‌ها برای بازبینی در `.bible-sources\tools\fbp-pages\` نگه داشته شده است (`dump-farsibiblepack-html.py`).

## ۲. متن دست‌نخوردهٔ اظهارات منبع

این متن فقط توضیحِ بیرونیِ بسته نیست؛ **فرادادهٔ خودِ ماژول** است که در `Description` و `About` جاسازی شده و هر نمایشگر SWORD آن را در پنجرهٔ «Module About» به کاربر نشان می‌دهد. به همین دلیل در هر بازتوزیعی همراه ماژول می‌ماند.

> **HOT_ANT v1.0**
> Dated: 2008-11-26
> Published by Sepehr Mohamadi — http://sepehr.mohamadi.name
>
> Aramaic(Syriac) New Testament transliterated accourding to http://sepehr.mohamadi.name/aat
>
> **Aramaic Text Reference:**
> The Syriac New Testament (The Peshitta)
> Unicode Version for E-Sword — Published by Robert Hommel 2006
>
> Hebrew Old Testament transliterated accourding to http://sepehr.mohamadi.name/hat
>
> **Hebrew Text Reference:**
> Biblia Hebraica Stuttgartensia, ed. K. Elliger and W. Rudolph (Stuttgart: Deutsche Bibelgesellschaft, 1967/77).
> Copyright held by the German Bible Society, in cooperation with the United Bible Societies (UBS).
>
> **Publication Statement:**
> Date 1987-02-07
> Oxford Text Archive, Oxford
> Address: Oxford University Computing Services, 13 Banbury Road, Oxford, OX2 6NN, info@ota.ahds.ac.uk
> **IDNO:** bibl0525
>
> **Availability:** Freely available for non-commercial use provided that this header is included in its entirety with any copy distributed. From the printed Code manual deposited with the elecronic text: "The project was made possible ... by the gracious release granted by the Deutsche Bibelstiftung, Stuttgart, publishers of Biblia Hebraica Stuttgartensia."

> **License:** Freely available for non-commercial use provided that this header is included in its entirety with any copy distributed.

### تأیید از داخل خودِ ماژول

- `Description` عنوانِ ضخیمِ بالای پنجره است و `About` متنِ بدنه؛ نشانهٔ `\par` در نمایش به شکست خط تبدیل می‌شود و همین‌طور که در فایل دیده می‌شود نمایش داده می‌شود.
- در نمایشگر Xiphos (The SWORD Project 1.73، بنیاد CrossWire، تحت GPL) متنِ نمایش‌داده‌شده با فایلِ `.conf` **واژه‌به‌واژه یکسان** است، با همان املای اصلی و همان تاریخ و همان IDNO.
- چون این اظهارنامه در خود ماژول جاسازی شده، در هر بازتوزیع با ماژول می‌ماند؛ همان چیزی که شرط «حفظ کامل هدر» بر آن تکیه دارد.
- در همان تصویر، مزمور ۸۲ در نمای موازی با چند ترجمهٔ فارسی نمایش داده شده است. در نسخهٔ بسته، عنوان مزمور («مزمور لاسف») در آغاز متن آیهٔ ۱ ذخیره شده است؛ در تصویر نمایشگر این عنوان در جریان متن دیده نمی‌شود، که به احتمال زیاد یعنی نمایشگر آن را به‌عنوان سرصفحه جدا می‌کند. روی شماره‌گذاری آیات اثری ندارد.

## ۳. تجزیهٔ اظهارات منبع

### عهد عتیق (عبری)

| مورد | مقدار |
|---|---|
| متن مرجع | Biblia Hebraica Stuttgartensia (BHS) |
| ویراستاران | K. Elliger و W. Rudolph |
| ناشر | Deutsche Bibelgesellschaft, Stuttgart — 1967/77 |
| صاحب حق نشر | انجمن کتاب مقدس آلمان (German Bible Society) با همکاری UBS |
| نسخهٔ الکترونیکیِ به‌کاررفته | متن الکترونیکی Oxford Text Archive، انتشار 1987-02-07 |
| شناسه | **IDNO: bibl0525** |
| شرایط دسترسی | استفادهٔ غیرتجاری آزاد، به‌شرط حفظ کامل هدر در هر نسخهٔ توزیع‌شده |

### عهد جدید (آرامی/سریانی)

| مورد | مقدار |
|---|---|
| متن مرجع | عهد جدید سریانی — پشیتا (The Peshitta) |
| نسخهٔ الکترونیکیِ به‌کاررفته | Peshitta، **Unicode Version for E-Sword** |
| منتشرکنندهٔ نسخهٔ یونیکد | Robert Hommel — 2006 |

### جدول‌های نویسه‌گردانی

| مورد | مقدار |
|---|---|
| جدول عبری | `HAT` — http://sepehr.mohamadi.name/hat — V1.0، 2008-11-22 |
| جدول آرامی | `AAT` — http://sepehr.mohamadi.name/aat — V1.0، 2008-11-22 |
| کاربرد | عهد عتیق با HAT و عهد جدید با AAT نویسه‌گردانی شده است |

## ۴. زنجیرهٔ انتقال متن

```
BHS (1967/77، Deutsche Bibelgesellschaft)
   └─ متن الکترونیکی Oxford Text Archive، 1987 — IDNO bibl0525
        └─ نویسه‌گردانی با جدول HAT (سپهر محمدی، ۱۳۹۰ / 2008)
             └─ ماژول SWORD «HOT_ANT» v1.0 — 2008-11-26 (zText / UTF-8 / RtoL)
                  └─ بستهٔ FarsiBiblePack V2
                       └─ استخراج محلی (2026): .bible-sources\hot_ant\ot — ۲۳٬۱۴۵ آیه

Peshitta (نسخهٔ یونیکد E-Sword، Robert Hommel 2006)
   └─ نویسه‌گردانی با جدول AAT (سپهر محمدی، ۱۳۹۰ / 2008)
        └─ همان ماژول HOT_ANT v1.0
             └─ استخراج محلی (2026): .bible-sources\hot_ant\nt — ۷٬۹۵۷ آیه
```

## ۵. مشخصات فنی اعلام‌شده در همان فایل

| کلید | مقدار |
|---|---|
| `ModDrv` | zText |
| `CompressType` | ZIP (در عمل: زنجیرهٔ stream های zlib) |
| `BlockType` | BOOK |
| `Encoding` | UTF-8 |
| `Font` | Arial |
| `Lang` | fa |
| `Direction` | RtoL |
| `Version` | 1.0 |
| `Description` | Arabic transliteration of Hebrew Old Testament, Aramaic New Testament |
| `DataPath` | `./modules/texts/ztext/hot_ant/` |

## ۶. آنچه از متن مبدأ در نویسه‌گردانی بازتاب نیافته

- **حرکت‌گذاری:** نیکودِ عبری و نقطه‌گذاری صوتی سریانی معادلی ندارند؛ بنابراین `HOT_ANT` منبع آواشناسی یا اعراب‌گذاری نیست و خوانش آن صامت‌محور است.
- **تمایزهای بگدکفت:** سخت/نرم (b/v، k/kh، p/f، t/th، g/gh، d/dh) در نگارش یکسان شده‌اند.
- **همزه:** هیچ نویسهٔ همزه‌ای در خروجی نیست؛ هر `א` و `ܐ` به `ا` تبدیل شده است.
- **شماره‌گذاری آیات:** بر مبنای KJV/ماسوری است (عهد عتیق ۳۹ کتاب / ۹۲۹ باب / ۲۳٬۱۴۵ آیه؛ عهد جدید ۲۷ کتاب / ۲۶۰ باب / ۷٬۹۵۷ آیه) و تنها یک آیهٔ خالی دارد: مکاشفه ۲۰:۹.
- **عنوان‌های مزمور:** در متن مانده‌اند، مثلاً مزمور ۸۲:۱ با عنوان «مزمور لاسف».

## ۷. وضعیت حقوقی و سیاست استفاده در این پروژه

- مجوز ماژول: «استفادهٔ غیرتجاری آزاد، به‌شرط حفظ کامل هدر در هر نسخهٔ توزیع‌شده».
- **BHS حق نشر دارد** (انجمن کتاب مقدس آلمان / UBS) و نویسه‌گردانی، اثری اشتقاقی از آن است؛ همچنین نسخهٔ یونیکد پشیتا (Hommel، 2006) شرایط خود را دارد.
- از این‌رو `HOT_ANT` نه مالکیت عمومی است و نه CC-BY؛ سیاست پروژه اجازهٔ انتشار عمومی متن کامل را نمی‌دهد. داده در `.bible-sources\` (که در گیت نادیده گرفته می‌شود) نگه داشته می‌شود و در اسناد عمومی تنها به‌صورت ارجاع و نمونه‌های کوتاه با ذکر منبع استفاده گردد.
- در خروجی استخراج‌شده، هدر مجوز در همهٔ فایل‌ها حفظ شده است (خط `# License:` در صدر هر `.txt` و فیلد `license` در هر `.json`).

## ۸. اسناد وابسته

- [HAT - نویسه‌گردانی عبری به عربی.md](HAT%20-%20نویسه‌گردانی%20عبری%20به%20عربی.md) — جدول کامل HAT با اعتبارسنجی
- [AAT - نویسه‌گردانی آرامی به عربی.md](AAT%20-%20نویسه‌گردانی%20آرامی%20به%20عربی.md) — جدول کامل AAT با اعتبارسنجی
- `.bible-sources\tools\extract-sword-ztext.mjs` — ابزار استخراج zText و `.bible-sources\tools\sword-extract-overrides.json`
- `.bible-sources\tools\tables\` — متن خام استخراج‌شده و تصویر هر دو PDF جدول‌ها
- `.bible-sources\tools\fbp-pages\` — متن خوانای دو صفحهٔ فارسیِ بسته (`Arabic_Transliteration.txt`، `Farsi_Bible_Pack.txt`) و تصویر تأییدی پنجرهٔ «Module About» (`sword-module-about.png`)
