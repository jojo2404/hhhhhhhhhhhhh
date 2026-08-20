
const $ = (id) => document.getElementById(id);
const fields = ["name", "role", "email", "phone", "location", "website", "linkedin"];
const modeInputs = () => [...document.querySelectorAll('input[name="mode"]')];
const preview = $("signaturePreview");
const toast = $("toast");

const MODE_META = {
  standard: {
    label: "Standard corporate",
    note: "Standard corporate è la scelta giusta se vuoi una firma seria, pulita e quotidiana.",
    file: "signature-standard.html"
  },
  premium: {
    label: "Premium executive",
    note: "Premium executive aggiunge un po’ più di presenza visiva, ma resta pulita e professionale.",
    file: "signature-premium.html"
  },
  outlook: {
    label: "Outlook safe",
    note: "Outlook safe semplifica gli elementi grafici per avere una firma più solida nei client Microsoft.",
    file: "signature-outlook-safe.html"
  }
};

function esc(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function cleanUrl(value, fallback = "#") {
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return fallback;
    return url.href;
  } catch {
    return fallback;
  }
}
function telHref(phone) {
  return "tel:" + String(phone).replace(/[^\d+]/g, "");
}
function mailHref(email) {
  return "mailto:" + String(email).trim();
}
function currentMode() {
  return modeInputs().find((input) => input.checked)?.value || "standard";
}
function absoluteAsset(file) {
  return new URL(file, window.location.href).href;
}
function getConfig() {
  return {
    name: $("name").value.trim(),
    role: $("role").value.trim(),
    email: $("email").value.trim(),
    phone: $("phone").value.trim(),
    location: $("location").value.trim(),
    website: cleanUrl($("website").value.trim(), "https://www.supermercatidem.com/"),
    linkedin: cleanUrl($("linkedin").value.trim(), "https://www.linkedin.com/company/dem-supermercati/")
  };
}

function iconBadge(text, background = "#0d5ea8", color = "#ffffff") {
  return `<span style="display:inline-block;width:18px;height:18px;border-radius:6px;background:${background};color:${color};font-family:Aptos,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-size:${text === 'in' ? '9px' : '10px'};line-height:18px;text-align:center;font-weight:700;vertical-align:middle;">${esc(text)}</span>`;
}

function contactCell(content, padRight = true) {
  return `<td style="padding-right:${padRight ? '14px' : '0'};white-space:nowrap;">${content}</td>`;
}

function buildContacts(cfg) {
  const items = [];
  items.push(contactCell(`<a href="${esc(cfg.website)}" target="_blank" style="text-decoration:none;color:#11273a;">${iconBadge('W')}<span style="padding-left:6px;font-family:Aptos,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-size:11px;line-height:18px;color:#11273a;vertical-align:middle;">supermercatidem.com</span></a>`));
  items.push(contactCell(`<a href="${esc(cfg.linkedin)}" target="_blank" style="text-decoration:none;color:#11273a;">${iconBadge('in')}<span style="padding-left:6px;font-family:Aptos,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-size:11px;line-height:18px;color:#11273a;vertical-align:middle;">LinkedIn</span></a>`));
  if (cfg.email) items.push(contactCell(`<a href="${esc(mailHref(cfg.email))}" style="text-decoration:none;color:#11273a;">${iconBadge('@')}<span style="padding-left:6px;font-family:Aptos,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-size:11px;line-height:18px;color:#11273a;vertical-align:middle;">${esc(cfg.email)}</span></a>`));
  if (cfg.phone) items.push(contactCell(`<a href="${esc(telHref(cfg.phone))}" style="text-decoration:none;color:#11273a;">${iconBadge('T')}<span style="padding-left:6px;font-family:Aptos,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-size:11px;line-height:18px;color:#11273a;vertical-align:middle;">${esc(cfg.phone)}</span></a>`));
  items.push(contactCell(`${iconBadge('•')}<span style="padding-left:6px;font-family:Aptos,'Segoe UI','Helvetica Neue',Arial,sans-serif;font-size:11px;line-height:18px;color:#11273a;vertical-align:middle;">${esc(cfg.location || 'Ciampino · RM')}</span>`, false));
  return items.join('');
}

function buildSignature(cfg, mode = currentMode()) {
  const logo = absoluteAsset('logo-dem.png');
  const mascot = absoluteAsset('mascot-dem.png');
  const name = esc(cfg.name || 'Joel Ciani');
  const role = esc(cfg.role || 'Ufficio Amministrazione');
  const contacts = buildContacts(cfg);
  const baseFont = `Aptos,'Segoe UI','Helvetica Neue',Arial,sans-serif`;

  if (mode === 'outlook') {
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:680px;max-width:680px;background:#ffffff;font-family:${baseFont};">
  <tr>
    <td valign="top" style="width:160px;padding:6px 18px 6px 0;">
      <img src="${esc(logo)}" width="128" alt="DEM Supermercati" style="display:block;width:128px;height:auto;border:0;">
      <div style="padding-top:10px;"><img src="${esc(mascot)}" width="54" alt="Mascotte DEM" style="display:block;width:54px;height:auto;border:0;"></div>
    </td>
    <td valign="top" style="padding:4px 0 4px 20px;border-left:4px solid #0d5ea8;">
      <div style="font-size:24px;line-height:27px;font-weight:700;color:#11273a;">${name}</div>
      <div style="padding-top:4px;font-size:11px;line-height:14px;font-weight:700;letter-spacing:1.1px;color:#0d5ea8;text-transform:uppercase;">${role}</div>
      <div style="padding-top:10px;font-size:11px;line-height:16px;color:#516779;">Qualità, freschezza e precisione ogni giorno.</div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin-top:12px;"><tr>${contacts}</tr></table>
      <div style="padding-top:10px;font-size:9px;line-height:13px;color:#8ca0b1;">DEM Supermercati · Distribuzione moderna vicina al territorio</div>
    </td>
  </tr>
</table>`.trim();
  }

  if (mode === 'premium') {
    return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;border-spacing:0;width:690px;max-width:690px;background:#ffffff;border:1px solid #d9e5ef;border-radius:22px;font-family:${baseFont};overflow:hidden;">
  <tr>
    <td style="padding:0;width:8px;background:linear-gradient(180deg,#0d5ea8 0%,#0d5ea8 60%,#ffd400 60%,#ffd400 82%,#e62935 82%,#e62935 100%);"></td>
    <td valign="top" style="width:176px;padding:18px 16px 18px 18px;background:#f9fcff;">
      <div style="padding:12px 12px 10px;border:1px solid #e1ebf4;border-radius:18px;background:#ffffff; text-align:center;">
        <img src="${esc(logo)}" width="120" alt="DEM Supermercati" style="display:block;width:120px;height:auto;border:0;margin:0 auto;">
      </div>
      <div style="padding-top:14px;text-align:center;"><img src="${esc(mascot)}" width="62" alt="Mascotte DEM" style="display:inline-block;width:62px;height:auto;border:0;"></div>
    </td>
    <td valign="top" style="padding:18px 20px 18px 6px;">
      <div style="font-size:25px;line-height:27px;font-weight:700;letter-spacing:-.03em;color:#11273a;">${name}</div>
      <div style="padding-top:4px;font-size:11px;line-height:14px;font-weight:700;letter-spacing:1.2px;color:#0d5ea8;text-transform:uppercase;">${role}</div>
      <div style="padding-top:10px;">
        <span style="display:inline-block;padding:6px 10px;border:1px solid #dce8f2;border-radius:999px;background:#f6fafe;font-size:10px;line-height:12px;font-weight:800;letter-spacing:.08em;color:#0d5ea8;">DEM SUPERMERCATI</span>
      </div>
      <div style="padding-top:11px;font-size:11px;line-height:16px;color:#4f6678;">Una firma più premium, con presenza visiva pulita e tono corporate.</div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin-top:13px;"><tr>${contacts}</tr></table>
      <div style="padding-top:12px;font-size:9px;line-height:13px;color:#8ca0b1;">Qualità · Freschezza · Convenienza</div>
    </td>
  </tr>
</table>`.trim();
  }

  return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:690px;max-width:690px;background:#ffffff;font-family:${baseFont};">
  <tr>
    <td valign="top" style="width:168px;padding:8px 18px 8px 0;">
      <img src="${esc(logo)}" width="130" alt="DEM Supermercati" style="display:block;width:130px;height:auto;border:0;">
      <div style="padding-top:14px;"><img src="${esc(mascot)}" width="58" alt="Mascotte DEM" style="display:block;width:58px;height:auto;border:0;"></div>
    </td>
    <td valign="top" style="width:4px;padding:0;"><div style="width:4px;height:132px;border-radius:99px;background:linear-gradient(180deg,#0d5ea8 0 62%,#ffd400 62% 82%,#e62935 82% 100%);font-size:1px;line-height:1px;">&nbsp;</div></td>
    <td valign="top" style="padding:8px 0 8px 20px;">
      <div style="font-size:25px;line-height:27px;font-weight:700;letter-spacing:-.03em;color:#11273a;">${name}</div>
      <div style="padding-top:4px;font-size:11px;line-height:14px;font-weight:700;letter-spacing:1.15px;color:#0d5ea8;text-transform:uppercase;">${role}</div>
      <div style="padding-top:10px;">
        <span style="display:inline-block;padding:6px 10px;border:1px solid #dce8f2;border-radius:999px;background:#f6fafe;font-size:10px;line-height:12px;font-weight:800;letter-spacing:.08em;color:#0d5ea8;">DEM SUPERMERCATI</span>
      </div>
      <div style="padding-top:10px;font-size:11px;line-height:16px;color:#4f6678;">Qualità, freschezza e precisione al servizio del territorio.</div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin-top:13px;"><tr>${contacts}</tr></table>
      <div style="padding-top:11px;font-size:9px;line-height:13px;color:#8ca0b1;">Distribuzione moderna · Brand identity coerente · Tono corporate</div>
    </td>
  </tr>
  <tr>
    <td colspan="3" style="padding-top:7px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;height:4px;"><tr><td style="width:70%;background:#0d5ea8;font-size:1px;line-height:1px;">&nbsp;</td><td style="width:18%;background:#ffd400;font-size:1px;line-height:1px;">&nbsp;</td><td style="width:12%;background:#e62935;font-size:1px;line-height:1px;">&nbsp;</td></tr></table>
    </td>
  </tr>
</table>`.trim();
}

function updateModeUI() {
  const mode = currentMode();
  $("previewModeLabel").textContent = MODE_META[mode].label;
  $("modeNote").textContent = MODE_META[mode].note;
  modeInputs().forEach((input) => input.closest(".mode-option")?.classList.toggle("active", input.checked));
}

function render() {
  updateModeUI();
  preview.innerHTML = buildSignature(getConfig(), currentMode());
}

function plainText(cfg) {
  return [cfg.name, cfg.role, 'DEM Supermercati', cfg.email, cfg.phone, 'supermercatidem.com', cfg.location].filter(Boolean).join('\n');
}

async function copySignature() {
  const cfg = getConfig();
  const mode = currentMode();
  const html = buildSignature(cfg, mode);
  const text = plainText(cfg);
  try {
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([text], { type: 'text/plain' })
        })
      ]);
      showToast(`Firma copiata: ${MODE_META[mode].label}.`);
      return;
    }
  } catch (err) {
    console.warn(err);
  }
  const range = document.createRange();
  range.selectNodeContents(preview);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  document.execCommand('copy');
  selection.removeAllRanges();
  showToast(`Firma copiata: ${MODE_META[mode].label}.`);
}

function downloadHtml() {
  const mode = currentMode();
  const html = buildSignature(getConfig(), mode);
  const doc = `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:24px;background:#ffffff;">${html}</body></html>`;
  const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = MODE_META[mode].file;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`HTML scaricato: ${MODE_META[mode].label}.`);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function setHostingStatus() {
  const status = $("hostingStatus");
  if (location.protocol === 'file:') {
    status.textContent = 'Pubblica prima su Pages';
    status.classList.add('warning');
  } else if (/github\.io$/i.test(location.hostname)) {
    status.textContent = 'GitHub Pages attivo';
  } else {
    status.textContent = 'Hosting attivo';
  }
}

fields.forEach((id) => $(id).addEventListener('input', render));
modeInputs().forEach((input) => input.addEventListener('change', render));
$("copySignature").addEventListener('click', copySignature);
$("downloadHtml").addEventListener('click', downloadHtml);
setHostingStatus();
render();
