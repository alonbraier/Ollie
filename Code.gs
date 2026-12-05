// רשימת מתנות לאולי – שמירת הסימונים (Google Apps Script)
// מדביקים את כל הקובץ הזה ב-script.google.com ופורסים כ-Web App.

const KEY = "claims";
const VALID_ID = /^[a-z0-9]{1,10}$/;

function load_() {
  const raw = PropertiesService.getScriptProperties().getProperty(KEY);
  return raw ? JSON.parse(raw) : {};
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return out_({ code: 200, claims: load_() });
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) {}
  const id = String(body.id || "");
  const name = String(body.name || "").trim().slice(0, 40);
  if (!VALID_ID.test(id) || !name) return out_({ code: 400, claims: load_() });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // שני אנשים שלוחצים יחד לא ידרסו זה את זה
  try {
    const claims = load_();
    const cur = claims[id];
    let code = 200;
    if (body.action === "claim") {
      if (cur && cur.name !== name) code = 409;
      else claims[id] = { name: name, at: Date.now() };
    } else if (body.action === "release") {
      if (cur && cur.name !== name) code = 403;
      else delete claims[id];
    } else {
      code = 400;
    }
    if (code === 200) PropertiesService.getScriptProperties().setProperty(KEY, JSON.stringify(claims));
    return out_({ code: code, claims: claims });
  } finally {
    lock.releaseLock();
  }
}

// להרצה ידנית מהעורך אם רוצים לאפס את כל הסימונים
function resetAll() {
  PropertiesService.getScriptProperties().deleteProperty(KEY);
}
