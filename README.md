# רשימת מתנות לאולי – הוראות התקנה

שני קבצים:
- `index.html` – האתר עצמו (עולה ל-GitHub Pages)
- `Code.gs` – שומר את הסימונים (רץ חינם ב-Google Apps Script)

## 1. חיבור השמירה (כ-5 דקות, פעם אחת)
1. נכנסים ל-https://script.google.com ולוחצים **New project**.
2. מוחקים את מה שיש בעורך ומדביקים את כל התוכן של `Code.gs`. שומרים.
3. **Deploy → New deployment** → בגלגל השיניים בוחרים **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Deploy → מאשרים הרשאות (גוגל תציג אזהרה "unverified app", זה תקין: Advanced → Go to project).
5. מעתיקים את ה-**Web app URL** (מסתיים ב-`/exec`).

## 2. חיבור האתר
ב-`index.html` מחפשים את השורה:
```
const API = "PASTE_YOUR_APPS_SCRIPT_URL_HERE";
```
ומדביקים במקום הטקסט את הכתובת מסעיף 1.

## 3. העלאה ל-GitHub Pages
1. יוצרים ריפו חדש (למשל `oli-gifts`) ומעלים אליו את `index.html`.
2. Settings → Pages → Source: **Deploy from a branch** → `main` / root → Save.
3. אחרי דקה-שתיים האתר זמין בכתובת `https://alonbraier.github.io/oli-gifts/`.

## טיפים
- לאפס את כל הסימונים: בעורך של Apps Script מריצים את הפונקציה `resetAll`.
- לשנות פריטים: עורכים את הרשימה `ITEMS` ב-`index.html` (כל פריט עם `id` ייחודי).
- ביטול סימון אפשרי רק עם אותו שם שסימן. אם מישהו התבלבל, אפשר לאפס, או לבקש ממני כלי ניקוי לפריט בודד.
