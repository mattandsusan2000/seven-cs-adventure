const DOMAIN = 'dpsnc.net';
const TAB = 'Voyages';
const HEADER = ['email','pathway','registered_at','destinations','guided_at','deep_dive_at'];
function doGet(e) {
  const page = HtmlService.createTemplateFromFile('Index');
  const p = e && e.parameter || {};
  page.offer = /^v[01]{7}$/.test(p.voyage) ? p.voyage : '';
  page.view = p.view === 'papers' ? 'papers' : 'status';
  return page.evaluate().setTitle("Captain's Log").addMetaTag('viewport','width=device-width, initial-scale=1');
}
function identity_() {
  const email = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@dpsnc\.net$/.test(email)) throw new Error('DPS identity unavailable. Switch to your district Google account or contact the facilitator. No record was written.');
  return email;
}
function sheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('REGISTRY_ID');
  if (!id) throw new Error('Registry has not been configured.');
  const s = SpreadsheetApp.openById(id).getSheetByName(TAB);
  if (!s || JSON.stringify(s.getRange(1,1,1,HEADER.length).getValues()[0]) !== JSON.stringify(HEADER)) throw new Error('Registry schema mismatch. Contact the facilitator.');
  return s;
}
// Run only from the script editor, with the registry spreadsheet ID set in Script Properties.
function initializeRegistry_() {
  const id = PropertiesService.getScriptProperties().getProperty('REGISTRY_ID');
  if (!id) throw new Error('Set REGISTRY_ID first.');
  const ss = SpreadsheetApp.openById(id);
  let s = ss.getSheetByName(TAB);
  if (!s) { s = ss.insertSheet(TAB); s.getRange(1,1,1,HEADER.length).setValues([HEADER]); s.setFrozenRows(1); }
  sheet_();
}
function lookup_(s,email) {
  const n = s.getLastRow();
  if (n < 2) return null;
  const values = s.getRange(2,1,n-1,HEADER.length).getValues();
  const matches = values.map((v,i)=>({v,row:i+2})).filter(x=>String(x.v[0]).trim().toLowerCase()===email);
  if (matches.length > 1) throw new Error('Duplicate registry entries. Contact the facilitator.');
  return matches[0] || null;
}
// Prefix keeps leading zeroes intact in Sheets.
function result_(email, entry) {
  const [,pathway,,mask,guided,dive] = entry ? entry.v : ['',null,null,'v0000000'];
  if (!/^v[01]{7}$/.test(mask) || (entry && !['guided','explorer'].includes(pathway)) ||
      (!!guided !== (mask === 'v1111111')) || (guided && !(guided instanceof Date)))
    throw Error('Unexpected voyage record. Ask the facilitator to inspect it.');
  const deep = !!(guided && dive instanceof Date && dive > guided && pathway === 'explorer');
  return {email, pathway, mask, deep, hours:deep ? 3 : guided ? 1 : 0};
}
function locked_(fn) {
  const lock=LockService.getScriptLock();
  lock.waitLock(15000);
  try { return fn(); } finally { lock.releaseLock(); }
}
function getStatus() {
  const email=identity_();
  return locked_(()=>result_(email,lookup_(sheet_(),email)));
}
// Only explicit participant actions write. No client email, hours or Deep Dive input.
function saveVoyage(pathway, offer) {
  const email=identity_();
  if (!['guided','explorer'].includes(pathway) || !/^v[01]{7}$/.test(offer) || typeof offer !== 'string')
    throw Error('Open STA X TUS again to send a fresh snapshot.');
  return locked_(()=>{
    const s=sheet_(), entry=lookup_(s,email), old=result_(email,entry);
    const mask=[...old.mask].map((bit,i)=>offer[i]==='1'?'1':bit).join('');
    const route=old.pathway==='explorer'?'explorer':pathway;
    if (route!==old.pathway || mask!==old.mask) {
      const now=new Date();
      const earned=entry && entry.v[4] || (mask==='v1111111'?now:'');
      if (entry) s.getRange(entry.row,2,1,4).setValues([[route,entry.v[2],mask,earned]]);
      else s.appendRow([email,route,now,mask,earned,'']);
      SpreadsheetApp.flush();
    }
    const saved=result_(email,lookup_(s,email));
    if(saved.mask!==mask || saved.pathway!==route) throw Error('Save unconfirmed. Refresh the record.');
    return saved;
  });
}
