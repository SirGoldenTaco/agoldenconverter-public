// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, net, shell } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const APP = "aGoldenConverter";
const RELEASES = "https://api.github.com/repos/SirGoldenTaco/agoldenconverter-public/releases/latest";
const EXE_NAME = process.platform === "linux" ? "aGoldenConverter.AppImage" : "aGoldenConverter.exe";          // the file to download from a release

let token = "";
try { token = JSON.parse(fs.readFileSync(path.join(__dirname, "update-config.json"), "utf8")).token || ""; } catch {}
let exeAssetUrl = null;
let win = null;

if (!require("./single").claim(app, "aGoldenConverter")) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });      // also brings it back from the tray

function createWindow() {
  win = new BrowserWindow({
    width: 900, height: 980, minWidth: 380, minHeight: 500, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  // The app never leaves its own page: a dropped file or a link must not replace it
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault();
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
  });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  require("./tray").attach(win, { name: "aGoldenConverter", ui: {"row": "toggle", "spots": [["#winCard", "append"]]} });   // the "Minimize to the system tray" switch
}

ipcMain.handle("app-version", () => app.getVersion());

/* ---- saving results: Downloads\<App>\name (never over an existing file) */
// Downloads\<App> unless you chose another folder (Settings → Where files are saved; the files already there can move with it)
const saveDir = require("./savedir").setup(() => path.join(app.getPath("downloads"), APP));
require("./engine").setup(saveDir);      // every kind of file converted on this computer, with the tools found here
function freeName(dir, name) {
  name = String(name || "file").replace(/[\\/:*?"<>|\x00-\x1f]/g, "_").slice(-180) || "file";
  const m = /^(.*?)((?:\.tar)?\.[^.]+)?$/.exec(name);
  let n = name, i = 2;
  while (fs.existsSync(path.join(dir, n))) n = m[1] + " (" + i++ + ")" + (m[2] || "");
  return path.join(dir, n);
}
ipcMain.handle("save-url", async (e, id, url, name) => {
  if (typeof url !== "string" || !/^https?:\/\//.test(url)) return { ok: false, error: "Bad link" };
  const dir = saveDir(); fs.mkdirSync(dir, { recursive: true });
  const target = freeName(dir, name), part = target + ".part";
  try {
    const res = await net.fetch(url);
    if (!res.ok) { let msg = "The server answered " + res.status + "."; try { msg = (await res.json()).error || msg; } catch {} return { ok: false, error: msg }; }
    const total = Number(res.headers.get("content-length")) || 0;
    const out = fs.createWriteStream(part);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      if (!out.write(Buffer.from(value))) await new Promise((r) => out.once("drain", r));
      done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("save-progress", id, pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    fs.renameSync(part, target);
    return { ok: true, path: target };
  } catch (err) {
    try { fs.unlinkSync(part); } catch {}
    return { ok: false, error: "Couldn't download it (" + (err.message || err) + ")." };
  }
});
ipcMain.handle("open-path", (_e, p) => (typeof p === "string" && p.startsWith(saveDir()) ? shell.openPath(p) : null));
ipcMain.handle("show-path", (_e, p) => { if (typeof p === "string" && p.startsWith(saveDir())) shell.showItemInFolder(p); });
ipcMain.handle("open-folder", () => { fs.mkdirSync(saveDir(), { recursive: true }); return shell.openPath(saveDir()); });

/* ---- updates from the GitHub release */
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
const ghHeaders = (accept) => ({ Accept: accept, ...(token ? { Authorization: "Bearer " + token } : {}), "User-Agent": APP + "-Windows", "X-GitHub-Api-Version": "2022-11-28" });
ipcMain.handle("update-check", async () => {
  const current = app.getVersion();
  
  try {
    const res = await fetch(RELEASES, { headers: ghHeaders("application/vnd.github+json") });
    // why GitHub said no, in words the person can act on: its hourly limit for this network (copies without a key share
    // 60 checks an hour per network), no release right now (one being published), or a refused key
    if (!res.ok) return { ok: false, error: (res.status === 403 || res.status === 429) && res.headers.get("x-ratelimit-remaining") === "0" ? "rate-limit" : "http-" + res.status,
      reset: Number(res.headers.get("x-ratelimit-reset")) || 0, keyed: !!token, current };
    const rel = await res.json();
    const latest = String(rel.tag_name || "").replace(/^v/, "");
    const asset = (rel.assets || []).find((a) => a.name === EXE_NAME);
    exeAssetUrl = asset ? asset.url : null;
    return { ok: true, current, latest, available: !!asset && newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  const target = require("./self").file();
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: ghHeaders("application/octet-stream"), redirect: "manual" });
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    const out = fs.createWriteStream(tmp);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    if (process.platform === "linux") {           // a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { return { ok: false, error: "network" }; }
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
