# حصن — موقع المتصفح

الموقع الرسمي لمتصفح **حصن** (Hisn) لأندرويد وويندوز (https://iegy.net/H/): شرح الخصائص وتحميل أحدث نسخة.

- `index.html` — الصفحة العربية
- `en/index.html` — الصفحة الإنجليزية
- `assets/hisn.css` و`assets/hisn.js` — تنسيق وحركة الصفحتين (صفحات الخصوصية بتستخدم `style.css`)
- `assets/img/` و`assets/fonts/` — الصور ولقطات البرنامج وخط IBM Plex (رخصة OFL)

عناصر `data-hisn="version|size|sha"` بيكتبها `tools/publish.py`، و`win-version|win-size|win-sha` بيملاها `hisn.js` من آخر إصدار لويندوز: ماتشيلهاش. والموقع قبل التصميم ده محفوظ في التاج `site-before-passage`. الـ sitemap وrobots.txt في ريبو `iegy.github.io`.

ملف التطبيق موجود في `download/Hisn.apk`. النشر يتم تلقائياً من ريبو Hisn (workflow «Build Hisn APK» مع خيار «نشر على الموقع») عن طريق `tools/publish.py`، اللي بيحدّث الملف و`version.json` (اللي التطبيق بيقرأه للتحديث) والإصدار والحجم وبصمة SHA-256 في الصفحتين.
تصميم وتطوير Mohammed Hussein | [iegy.net](https://iegy.net/) — © 2026 All rights reserved.
