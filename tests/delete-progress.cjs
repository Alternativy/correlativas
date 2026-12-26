const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const start = html.indexOf('document.getElementById("btn-delete-progress")?.addEventListener');
const end = html.indexOf('window.addEventListener("storage"', start);
assert.ok(start >= 0 && end > start);
const handlerSource = html.slice(start, end);

async function run({ confirm = true, rows = [{ user_id: "user-1" }], error = null } = {}) {
  let click, reloaded = false, message = "", filter;
  const removed = [];
  const button = { disabled: false };
  const context = {
    document: { getElementById: () => ({ addEventListener: (_, fn) => { click = fn; } }) },
    window: { confirm: () => confirm, location: { reload: () => { reloaded = true; } } },
    sbUser: { id: "user-1" },
    sbClient: { from: () => ({ delete: () => ({ eq: (key, value) => {
      filter = [key, value];
      return { select: async () => ({ data: rows, error }) };
    } }) }) },
    deletingProgress: false, cloudGeneration: 0, pendingCloudWrites: new Set(),
    clearTimeout, cloudSyncTimer: null, pendingProgressMerge: null,
    SOC_STORAGE_KEY: "soc", PA_STORAGE_KEY: "pa", LOCAL_SYNC_BACKUP_KEY: "backups",
    PROGRESS_RESET_EVENT: "reset",
    localStorage: { removeItem: key => removed.push(key), setItem() {} },
    sessionStorage: { setItem() {} },
    showAuthMsg: text => { message = text; }
  };
  vm.runInNewContext(handlerSource, context);
  await click({ currentTarget: button });
  return { reloaded, removed, filter, message, button };
}

(async () => {
  const success = await run();
  assert.deepEqual(success.filter, ["user_id", "user-1"]);
  assert.deepEqual(success.removed, ["soc", "pa", "backups"]);
  assert.equal(success.reloaded, true);
  const canceled = await run({ confirm: false });
  assert.equal(canceled.filter, undefined);
  assert.equal(canceled.reloaded, false);
  for (const result of [await run({ rows: [] }), await run({ error: new Error("falló") })]) {
    assert.equal(result.reloaded, false);
    assert.deepEqual(result.removed, []);
    assert.ok(result.message);
    assert.equal(result.button.disabled, false);
  }
  console.log("Pruebas de eliminación correctas.");
})().catch(error => { console.error(error); process.exitCode = 1; });
