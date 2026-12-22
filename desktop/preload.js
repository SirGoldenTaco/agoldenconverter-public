const { contextBridge, ipcRenderer, webUtils } = require("electron");

contextBridge.exposeInMainWorld("native", {
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("update-check"),
  installUpdate: () => ipcRenderer.invoke("update-install"),
  onUpdateProgress: (cb) => ipcRenderer.on("update-progress", (_e, pct) => cb(pct)),
  saveUrl: (id, url, name) => ipcRenderer.invoke("save-url", id, url, name),
  onSaveProgress: (cb) => { const f = (_e, id, pct) => cb(id, pct); ipcRenderer.on("save-progress", f); return () => ipcRenderer.removeListener("save-progress", f); },
  openPath: (p) => ipcRenderer.invoke("open-path", p),
  showPath: (p) => ipcRenderer.invoke("show-path", p),
  openFolder: () => ipcRenderer.invoke("open-folder"),
  pathOf: (file) => { try { return (file && file.agPath) || webUtils.getPathForFile(file) || ""; } catch (e) { return (file && file.agPath) || ""; } },
  engFormats: () => ipcRenderer.invoke("eng-formats"),
  engConvert: (job) => ipcRenderer.invoke("eng-convert", job),
  engCancel: (id) => ipcRenderer.invoke("eng-cancel", id),
  onEngProgress: (cb) => { const f = (_e, id, pct, msg) => cb(id, pct, msg); ipcRenderer.on("eng-progress", f); return () => ipcRenderer.removeListener("eng-progress", f); },
  toolChoose: (k) => ipcRenderer.invoke("toolfind-choose", k), toolForget: (k) => ipcRenderer.invoke("toolfind-forget", k),
  toolInfo: (k) => ipcRenderer.invoke("eng-tool-info", k), toolGet: (k) => ipcRenderer.invoke("eng-tool-get", k), toolSite: (k) => ipcRenderer.invoke("eng-tool-site", k),
  onToolProgress: (cb) => { const f = (_e, k, pct, msg) => cb(k, pct, msg); ipcRenderer.on("eng-tool-progress", f); return () => ipcRenderer.removeListener("eng-tool-progress", f); },
});
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
contextBridge.exposeInMainWorld("agVault", { get: (k) => ipcRenderer.sendSync("ag-vault", "get", String(k)), set: (k, v) => ipcRenderer.sendSync("ag-vault", "set", String(k), v == null ? "" : String(v)), safe: () => ipcRenderer.sendSync("ag-vault", "safe") });      // secrets, kept encrypted (home.js)
/* Backup (kit backup.js): the save icon next to Settings */
try { const { contextBridge: cbBk, ipcRenderer: irBk } = require("electron"); cbBk.exposeInMainWorld("agBackup", { view: () => irBk.invoke("ag-backup-view"), set: (o) => irBk.invoke("ag-backup-set", o), run: (p, w) => irBk.invoke("ag-backup-run", p, w), list: () => irBk.invoke("ag-backup-list"), compare: (id, p) => irBk.invoke("ag-backup-compare", id, p), restore: (id, g, p) => irBk.invoke("ag-backup-restore", id, g, p), pick: (w) => irBk.invoke("ag-backup-pick", w), openHere: () => irBk.invoke("ag-backup-open"), onChange: (cb) => irBk.on("ag-backup-change", () => cb()) }); } catch (e) {}
/* Settings → Text size (kit zoom-preload.txt, 12-19): the window's real zoom, so the page lays out like a smaller window and
   its rules for narrow windows see the bigger text; without this the page falls back to CSS zoom */
try { const { contextBridge: cbZm, webFrame: wfZm } = require("electron"); cbZm.exposeInMainWorld("agPageZoom", (z) => { const n = Number(z); if (!(n >= 0.5 && n <= 3)) return false; wfZm.setZoomFactor(n); return true; }); } catch (e) {}
