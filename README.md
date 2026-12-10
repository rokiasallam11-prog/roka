# إشارة — تطبيق أندرويد (Capacitor)

الموقع بتاعك زي ما هو، ملفوف في تطبيق أندرويد حقيقي بيشتغل من غير نت.

## اللي جوه الفولدر

| الملف / الفولدر | إيه ده |
| --- | --- |
| `www/` | صفحاتك (index, letters, words, quiz) + الصور + الفيديو، بأسماء ملفات إنجليزي |
| `android/` | مشروع الأندرويد اللي بيتبني منه الـ APK |
| `capacitor.config.json` | اسم التطبيق (إشارة) و appId (`com.rokiasallam.isharaa`) |
| `codemagic.yaml` | إعدادات البيلد على Codemagic |
| `package.json` | مكتبات Capacitor |

## ١. ارفعي المشروع على GitHub

1. فكّي الضغط، وخُشي الفولدر `ishara-app` في VS Code (File ← Open Folder).
2. من VS Code: Source Control ← Publish to GitHub ← اختاري ريبو جديد (Private أو Public).
3. تأكدي إن `package.json` و `codemagic.yaml` و `www` في جذر الريبو، مش جوه فولدر جوه فولدر.

## ٢. اعملي البيلد على Codemagic

1. Codemagic ← Applications ← Add application ← اختاري الريبو ← Finish.
2. Start new build ← اختاري `Ishara APK` ← Start.
3. استني ٥–١٠ دقايق، وبعدها من تبويب **Artifacts** نزّلي **app-release.apk**.
4. انقليه على الموبايل وثبّتيه (لازم تسمحي بالتثبيت من مصدر غير معروف).

الملف اللي بيطلع اسمه: `android/app/build/outputs/apk/release/app-release.apk`

## ٣. لو عايزة تغيّري حاجة

- **اسم التطبيق أو الـ appId:** في `capacitor.config.json`، وبعدها `npx cap sync android`.
- **الأيقونة:** غيّري `www/icons/icon-512.png` وشغّلي `npx cap sync android` (أيقونة الأندرويد نفسها في `android/app/src/main/res/mipmap-*`).
- **أي صفحة أو صورة:** غيّري الملف جوه `www/`، وزوّدي رقم النسخة في أول `www/service-worker.js` (`v2` ← `v3`) عشان التحديث يوصل، وبعدها `npx cap sync android`.
- **أسماء الصور:** خليها إنجليزي من غير مسافات. الصور بقت في `www/images/` (حروف) و `www/word-images/` (كلمات)، والربط بينها في `www/script.js`.

## ٤. لو حبيتي توقّعي الـ APK بمفتاحك

الـ APK الحالي موقّع بمفتاح الـ debug عشان يتركب على أي موبايل للتجربة والعرض. لو احتاجتي مفتاح خاص (لنشره على جوجل بلاي مثلاً)، اعملي keystore وضيفي `signingConfigs.release` في `android/app/build.gradle`.
