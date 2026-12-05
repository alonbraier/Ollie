// רשימת מתנות לאולי – שמירת הסימונים (Google Apps Script)
// מדביקים את כל הקובץ הזה ב-script.google.com ופורסים כ-Web App.
// סימון אנונימי: כל דפדפן מקבל מזהה אקראי, ורק הוא יכול לבטל את הסימון שלו.

const KEY = "claims";
const VALID_ID = /^[a-z0-9]{1,10}$/;
const VALID_TOKEN = /^[a-z0-9]{8,40}$/;

function load_() {
  const raw = PropertiesService.getScriptProperties().getProperty(KEY);
  return raw ? JSON.parse(raw) : {};
}

// מחזיר את הסימונים בלי המזהים הסודיים, ומסמן mine למי שסימן
function view_(claims, token) {
  const out = {};
  Object.keys(claims).forEach(function (id) {
    const c = claims[id];
    out[id] = { name: c.name || "", mine: !!token && c.token === token };
  });
  return out;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const token = String((e && e.parameter && e.parameter.token) || "");
  return out_({ code: 200, claims: view_(load_(), token) });
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) {}
  const id = String(body.id || "");
  const token = String(body.token || "");
  const name = String(body.name || "").trim().slice(0, 40);
  if (!VALID_ID.test(id) || !VALID_TOKEN.test(token)) return out_({ code: 400, claims: view_(load_(), token) });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // שני אנשים שלוחצים יחד לא ידרסו זה את זה
  try {
    const claims = load_();
    const cur = claims[id];
    let code = 200;
    if (body.action === "claim") {
      if (cur && cur.token !== token) code = 409;
      else claims[id] = { name: name, token: token, at: Date.now() };
    } else if (body.action === "release") {
      if (cur && cur.token !== token) code = 403;
      else delete claims[id];
    } else {
      code = 400;
    }
    if (code === 200) PropertiesService.getScriptProperties().setProperty(KEY, JSON.stringify(claims));
    return out_({ code: code, claims: view_(claims, token) });
  } finally {
    lock.releaseLock();
  }
}

// להרצה ידנית מהעורך: מאפס את כל הסימונים
function resetAll() {
  PropertiesService.getScriptProperties().deleteProperty(KEY);
}
