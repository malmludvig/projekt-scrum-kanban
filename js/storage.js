// Sparar studentens svar och kryss i webbläsaren.

const STORAGE_KEY = 'pskurs1';
const saved = loadSaved();

function loadSaved() {
  let data = {};
  try {
    data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    // Webbläsaren tillåter inte lagring, eller så är innehållet trasigt. Då börjar vi om.
  }
  // txt är texter och chk är kryss.
  return { ...data, txt: data.txt ?? {}, chk: data.chk ?? {} };
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // Webbläsaren tillåter inte lagring. Sidan fungerar ändå.
  }
}

// Kopplar en kryssruta till det sparade värdet.
function rememberCheckbox(checkbox, key) {
  checkbox.checked = Boolean(saved.chk[key]);
  checkbox.onchange = () => {
    saved.chk[key] = checkbox.checked;
    save();
  };
}

// Kopplar ett textfält till den sparade texten.
function rememberText(field) {
  field.value = saved.txt[field.id] || '';
  field.oninput = () => {
    saved.txt[field.id] = field.value;
    save();
  };
}

$$('[data-done]').forEach((checkbox) => rememberCheckbox(checkbox, checkbox.id));
$$('[data-save]').forEach(rememberText);
