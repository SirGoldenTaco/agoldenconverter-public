/* aGoldenConverter on this computer: every kind of file converted here, with the free tools found on this computer
 * (the same conversions as the server: convert-core.js). Nothing is uploaded anywhere.
 *   ffmpeg (video, sound, many pictures): the copy that comes with the app (ffmpeg-static) when it has one, else one
 *   already installed, else one fetched with "Get it" (BtbN's builds) into the shared aGolden tools folder.
 *   LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip: used when they're installed. Settings → Tools shows
 *   which are found, and on Windows offers "Get it": only when pressed, after saying what is downloaded from where and
 *   how big it is, the official file is downloaded (into Downloads/<the app's name> tools), checked (the SHA-256 its release or its publisher's download server gives),
 *   then its installer is opened (or, for pandoc, it's unpacked into the shared aGolden tools folder).
 */
"use strict";
const { app, ipcMain, shell } = require("electron");
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");
const { execFile } = require("child_process");
/* Unpacks a downloaded archive. Windows' own tar is called by its full path: a different tar.exe earlier on the PATH
   (Git and other tools install one) can't read .zip files. If that fails and it is a .zip, Windows PowerShell's
   Expand-Archive is tried. A failure says what each one answered and where the downloaded file is kept, so it can be
   unpacked by hand and picked with Choose a file. */
function agUnpack(file, dest) {
  const W = process.platform === "win32", sys = path.join(process.env.SystemRoot || process.env.WINDIR || "C:\\Windows", "System32");
  const run = (cmd, args, env) => new Promise((res) => { try { execFile(cmd, args, { windowsHide: true, timeout: 600000, env: Object.assign({}, process.env, env || {}) }, (err, so, se) => res(err ? String(String(se || "").trim().split(/\r?\n/).filter(Boolean).pop() || (err.code === "ENOENT" ? "not found on this PC" : err.code || err.message) || "failed").slice(0, 220) : "")); } catch (e) { res(String(e.message || e).slice(0, 220)); } });
  return (async () => {
    const why = [], t = await run(W ? path.join(sys, "tar.exe") : "tar", ["-xf", file, "-C", dest]);
    if (!t) return;
    why.push("tar: " + t);
    if (W && /\.zip$/i.test(file)) {
      try { fs.rmSync(dest, { recursive: true, force: true }); fs.mkdirSync(dest, { recursive: true }); } catch {}
      const p = await run(path.join(sys, "WindowsPowerShell", "v1.0", "powershell.exe"), ["-NoProfile", "-NonInteractive", "-Command", "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath $env:AG_UNPACK_FILE -DestinationPath $env:AG_UNPACK_DEST -Force"], { AG_UNPACK_FILE: file, AG_UNPACK_DEST: dest });
      if (!p) return;
      why.push("PowerShell: " + p);
    }
    throw new Error("Couldn't unpack it. " + why.join(" · ") + ". The downloaded file is kept here: " + file + " (unpack it yourself, then use Choose a file…).");
  })();
}
const U = require("./convert-util");

const WIN = process.platform === "win32";
const PF = process.env.ProgramFiles || "C:\\Program Files", PF86 = process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)";
const toolsDir = () => tf.dir();        // the tools folder every aGolden app shares (toolfind.js)
const E = (k) => process.env[k] || "";
const tf = require("./toolfind")(app);        // where each tool is: the shared aGolden tools folder, your choice, the usual places, PATH
function staticFfmpeg() {
  try { const p = require("ffmpeg-static"); if (!p) return null; const u = p.replace("app.asar" + path.sep, "app.asar.unpacked" + path.sep); return fs.existsSync(u) ? u : fs.existsSync(p) ? p : null; } catch { return null; }
}
// what each tool's program is called and where it's usually installed (newest version first)
const SPECS = {
  ffmpeg: { name: "ffmpeg", exe: ["ffmpeg"], own: "ffmpeg", places: WIN ? ["C:\\ffmpeg\\bin", PF + "\\ffmpeg\\bin", PF + "\\ffmpeg*\\bin", E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*FFmpeg*\\*\\bin"] : [] },
  ffprobe: { name: "ffprobe", exe: ["ffprobe"], own: "ffmpeg", places: WIN ? ["C:\\ffmpeg\\bin", PF + "\\ffmpeg\\bin", PF + "\\ffmpeg*\\bin", E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*FFmpeg*\\*\\bin"] : [] },
  magick: { name: "ImageMagick", exe: WIN ? ["magick"] : ["magick", "convert"], places: WIN ? [PF + "\\ImageMagick*", PF86 + "\\ImageMagick*"] : [] },
  soffice: { name: "LibreOffice", exe: WIN ? ["soffice.com"] : ["soffice", "libreoffice"], places: WIN ? [PF + "\\LibreOffice*\\program", PF86 + "\\LibreOffice*\\program"] : ["/usr/lib/libreoffice/program", "/opt/libreoffice*/program"] },
  pandoc: { name: "pandoc", exe: ["pandoc"], own: "pandoc", places: WIN ? [PF + "\\Pandoc", E("LOCALAPPDATA") + "\\Pandoc"] : [] },
  calibre: { name: "Calibre", exe: ["ebook-convert"], places: WIN ? [PF + "\\Calibre2", PF86 + "\\Calibre2", PF + "\\Calibre"] : ["/opt/calibre"] },
  gs: { name: "Ghostscript", exe: WIN ? ["gswin64c", "gswin32c"] : ["gs"], places: WIN ? [PF + "\\gs\\gs*\\bin", PF86 + "\\gs\\gs*\\bin"] : [], reg: WIN ? ["HKLM\\SOFTWARE\\GPL Ghostscript", "HKLM\\SOFTWARE\\Artifex\\GPL Ghostscript"] : null },
  sevenzip: { name: "7-Zip", exe: WIN ? ["7z"] : ["7z", "7za", "7zz"], places: WIN ? [PF + "\\7-Zip", PF86 + "\\7-Zip"] : [] },
};
tf.setup(SPECS);
const T = {
  ffmpeg: () => staticFfmpeg() || tf.find("ffmpeg", SPECS.ffmpeg) || null,
  ffprobe: () => { const c = tf.chosen("ffmpeg"), sib = c && path.join(path.dirname(c), path.basename(c).replace(/ffmpeg/i, "ffprobe")); return (sib && fs.existsSync(sib) ? sib : "") || tf.find("ffprobe", SPECS.ffprobe) || null; },      // next to the ffmpeg you chose
};
for (const k of ["magick", "soffice", "pandoc", "calibre", "gs", "sevenzip"]) T[k] = () => tf.find(k, SPECS[k]) || null;
let core = null;
const C = () => core || (core = require("./convert-core")({ T, U, dataDir: path.join(app.getPath("userData"), "convert"), where: "on this computer (Settings → Tools)" }));

/* ---- the tools, what each is for, and where its official download is */
const TOOLS = [
  { key: "ffmpeg", name: "ffmpeg", for: "video, sound and many pictures", site: "https://ffmpeg.org", bundled: true, apt: "ffmpeg", get: "ffmpeg" },
  { key: "soffice", name: "LibreOffice", for: "Word, Excel and PowerPoint files, and documents to PDF", site: "https://www.libreoffice.org", apt: "libreoffice", get: "libreoffice" },
  { key: "pandoc", name: "pandoc", for: "Markdown, web pages and EPUB", site: "https://pandoc.org", apt: "pandoc", get: "pandoc" },
  { key: "calibre", name: "Calibre", for: "e-books (EPUB, Kindle) and PDF to Word", site: "https://calibre-ebook.com", apt: "calibre", get: "calibre" },
  { key: "gs", name: "Ghostscript", for: "smaller PDFs, PDF pages as pictures, PDF to text", site: "https://www.ghostscript.com", apt: "ghostscript", get: "ghostscript" },
  { key: "magick", name: "ImageMagick", for: "pictures (HEIC, PSD, SVG, icons, PDF)", site: "https://imagemagick.org", apt: "imagemagick", get: "imagemagick" },
  { key: "sevenzip", name: "7-Zip", for: "archives (ZIP, 7Z, RAR, TAR…)", site: "https://www.7-zip.org", apt: "p7zip-full", get: "sevenzip" },
];
const UA = { "User-Agent": "aGoldenConverter", Accept: "application/vnd.github+json" };
// a release's file matching re (several match: the one with the highest version number in its name)
async function ghAsset(repo, re, tag) {
  const r = await fetch("https://api.github.com/repos/" + repo + "/releases/" + (tag ? "tags/" + tag : "latest"), { headers: UA, signal: AbortSignal.timeout(20000) });
  if ((r.status === 403 || r.status === 429) && r.headers.get("x-ratelimit-remaining") === "0") { const t = new Date((Number(r.headers.get("x-ratelimit-reset")) || Date.now() / 1000 + 3600) * 1000); throw new Error("GitHub's hourly limit for this network is reached for now (60 asks an hour, shared by every app and browser here). Try again at " + t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + "."); }
  if (!r.ok) throw new Error("GitHub answered " + r.status + " for " + repo + ".");
  const ver = (n) => ((/(\d+(?:\.\d+)+)/.exec(n) || [, "0"])[1]).split(".").map((x) => x.padStart(5, "0")).join(".");
  const j = await r.json(), a = (j.assets || []).filter((x) => re.test(x.name)).sort((x, y) => (ver(x.name) < ver(y.name) ? 1 : -1))[0];
  if (!a) throw new Error("The newest " + repo + " release has no file for Windows.");
  const sha = /^sha256:([0-9a-f]{64})$/i.exec(a.digest || "");
  if (!sha) throw new Error("GitHub gives no SHA-256 for that file, so it can't be checked: it isn't downloaded.");
  return { url: a.browser_download_url, file: a.name, size: a.size, version: tag ? ((/(\d+(?:\.\d+)+)/.exec(a.name) || [, j.tag_name])[1]) : j.tag_name, host: "github.com/" + repo, sha256: sha[1].toLowerCase(), signer: "" };
}
/* Where each "Get it" download comes from (Windows, 64-bit): always the project's own releases */
const SOURCES = {
  // ffmpeg: BtbN's builds (GitHub), the newest stable release line, GPL; ffmpeg.exe and ffprobe.exe go into the shared aGolden tools folder
  ffmpeg: () => ghAsset("BtbN/FFmpeg-Builds", /^ffmpeg-n\d+\.\d+-latest-win64-gpl-\d+\.\d+\.zip$/, "latest").then((s) => Object.assign(s, { kind: "zip", want: ["ffmpeg.exe", "ffprobe.exe"], into: "ffmpeg" })),
  pandoc: () => ghAsset("jgm/pandoc", /^pandoc-[\d.]+-windows-x86_64\.zip$/).then((s) => Object.assign(s, { kind: "zip", want: ["pandoc.exe"], into: "pandoc" })),
  sevenzip: () => ghAsset("ip7z/7zip", /^7z\d+-x64\.exe$/).then((s) => Object.assign(s, { kind: "installer" })),
  ghostscript: () => ghAsset("ArtifexSoftware/ghostpdl-downloads", /^gs\d+w64\.exe$/).then((s) => Object.assign(s, { kind: "installer" })),
  imagemagick: () => ghAsset("ImageMagick/ImageMagick", /^ImageMagick-[\d.-]+-Q16-HDRI-x64-dll\.exe$/).then((s) => Object.assign(s, { kind: "installer" })),
  calibre: () => ghAsset("kovidgoyal/calibre", /^calibre-64bit-[\d.]+\.msi$/).then((s) => Object.assign(s, { kind: "installer" })),
  // LibreOffice isn't on GitHub: The Document Foundation's own download server; its installer is checked by the SHA-256 that server gives
  libreoffice: async () => {
    const base = "https://download.documentfoundation.org/libreoffice/stable/";
    const r = await fetch(base, { headers: { "User-Agent": "aGoldenConverter" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error("The LibreOffice download server answered " + r.status + ".");
    const vs = [...(await r.text()).matchAll(/href="(\d+\.\d+\.\d+)\/"/g)].map((m) => m[1]);
    const num = (v) => v.split(".").map((x) => x.padStart(4, "0")).join(".");
    const v = vs.sort((a, b) => (num(a) < num(b) ? 1 : -1))[0]; if (!v) throw new Error("No LibreOffice version found on its download server.");
    const file = "LibreOffice_" + v + "_Win_x86-64.msi", url = base + v + "/win/x86_64/" + file;
    const h = await fetch(url, { method: "HEAD", headers: { "User-Agent": "aGoldenConverter" }, redirect: "follow", signal: AbortSignal.timeout(20000) });
    if (!h.ok) throw new Error("The LibreOffice installer isn't where it should be (" + h.status + ").");
    // its SHA-256, from The Document Foundation's own download server (it answers "<hash>  <file>" for any file + ".sha256")
    let sha = "";
    try { const c = await fetch(url + ".sha256", { headers: { "User-Agent": "aGoldenConverter" }, redirect: "follow", signal: AbortSignal.timeout(20000) }); if (c.ok) sha = ((/\b([0-9a-f]{64})\b/i.exec(await c.text()) || [])[1] || "").toLowerCase(); } catch {}
    if (!sha) throw new Error("LibreOffice's download server didn't give the installer's SHA-256, so it isn't downloaded. Get it from libreoffice.org instead.");
    return { url, file, size: +h.headers.get("content-length") || 0, version: v, host: "download.documentfoundation.org", sha256: sha, kind: "installer" };
  },
};
function toolList() {
  return TOOLS.map((t) => { const p = (T[t.key] && T[t.key]()) || "", bundled = !!(t.bundled && p && p === staticFfmpeg());
    return { key: t.key, name: t.name, for: t.for, site: t.site, path: p, bundled, how: bundled ? "bundled" : tf.how(t.key), chosen: tf.chosen(t.key), looked: p ? [] : tf.looked(t.key),
      get: WIN && t.get ? t.get : "", apt: !WIN && t.apt ? "sudo apt install " + t.apt : "" }; });
}
// tool downloads go to Downloads/<this app's own name> tools (a test copy: "aGoldenConverter Test tools")
const toolDownloads = () => path.join(tf.dir(), ".downloads");      // inside the shared tools folder (never a folder in Downloads); emptied after each one
setImmediate(() => { try { fs.rmdirSync(path.join(app.getPath("downloads"), app.getName() + " tools")); } catch {} });      // the old download folder in Downloads, if it was left empty
const getting = new Map();
async function getTool(e, key) {
  const t = TOOLS.find((x) => x.get === key); if (!t || !WIN) return { ok: false, error: "Not available here." };
  if (getting.has(key)) return { ok: false, error: "Already downloading." };
  const info = await SOURCES[key](); getting.set(key, true);
  const dir = toolDownloads(); fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, info.file), part = file + ".part";
  const say = (pct, msg) => { try { e.sender.send("eng-tool-progress", key, pct, msg); } catch {} };
  try {
    const r = await fetch(info.url, { headers: { "User-Agent": "aGoldenConverter" }, redirect: "follow" });
    if (!r.ok) throw new Error("The download answered " + r.status + ".");
    const total = +r.headers.get("content-length") || info.size || 0, out = fs.createWriteStream(part), hash = crypto.createHash("sha256"), rd = r.body.getReader();
    let got = 0, last = -1;
    for (;;) { const { done, value } = await rd.read(); if (done) break; const b = Buffer.from(value); out.write(b); hash.update(b); got += b.length; const p = total ? Math.floor((got * 100) / total) : 0; if (p !== last) { last = p; say(p, "Downloading…"); } }
    await new Promise((ok, no) => out.end((err) => (err ? no(err) : ok())));
    const sum = hash.digest("hex");
    // checked before anything is opened: the SHA-256 its release (or LibreOffice's own download server) gives
    if (info.sha256) { if (sum !== info.sha256) throw new Error("The download doesn't match the SHA-256 its release gives. It was deleted."); }
    else { throw new Error("No SHA-256 to check this download against. It was deleted."); }
    fs.renameSync(part, file);
    if (info.kind === "zip") {          // pandoc, ffmpeg: unpacked into the shared aGolden tools folder (nothing installed in Windows)
      say(100, "Unpacking…"); const into = path.join(toolsDir(), info.into), tmp = into + ".new";
      fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
      await agUnpack(file, tmp);
      const found = {};
      (function walk(d) { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else { const w = info.want.find((x) => x.toLowerCase() === n.toLowerCase()); if (w && !found[w]) found[w] = p; } } })(tmp);
      const missing = info.want.filter((w) => !found[w]); if (missing.length) throw new Error(missing.join(" and ") + " wasn't in the download.");
      fs.rmSync(into, { recursive: true, force: true }); fs.mkdirSync(into, { recursive: true });
      for (const w of info.want) fs.renameSync(found[w], path.join(into, w));
      const lic = (function walk(d) { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) { const f = walk(p); if (f) return f; } else if (/^license(\.txt)?$/i.test(n)) return p; } return null; })(tmp);
      if (lic) fs.renameSync(lic, path.join(into, "LICENSE.txt"));          // the tool's own licence stays next to it
      fs.rmSync(tmp, { recursive: true, force: true }); fs.rmSync(file, { force: true });
      return { ok: true, done: true, sum };
    }
    await shell.openPath(file);          // its own installer opens: install it, then press Check again
    return { ok: true, opened: file, sum };
  } catch (err) { try { fs.rmSync(part, { force: true }); } catch {} return { ok: false, error: String(err.message || err) }; }
  finally { getting.delete(key); }
}

/* ---- converting one file: in a folder of its own, then the result goes to the save folder */
const jobs = new Map();          // id -> { procs, stopped }
function freeName(dir, name) { let p = path.join(dir, name); const ext = path.extname(name), base = name.slice(0, name.length - ext.length); for (let i = 2; fs.existsSync(p); i++) p = path.join(dir, base + " (" + i + ")" + ext); return p; }
async function convert(e, job, saveDir) {
  const id = String(job.id || ""), src = String(job.src || ""), to = String(job.to || "").toLowerCase();
  if (!id || !src || !fs.existsSync(src)) return { ok: false, error: "That file isn't there any more." };
  const c = C(), from = c.extOf(path.basename(src)), t = c.targetsFor(from).find((x) => x.to === to);
  if (!t) return { ok: false, error: from ? "Can't turn ." + from + " into ." + to + "." : "That file has no extension, so its type isn't known." };
  if (!t.ok) return { ok: false, error: t.why };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aGoldenConverter-")), me = { procs: new Set(), stopped: false }; jobs.set(id, me);
  const say = (pct, msg) => { try { e.sender.send("eng-progress", id, Math.max(0, Math.min(100, Math.round(pct || 0))), msg || ""); } catch {} };
  let pct = 0, msg = "Converting…";
  const api = { dir, msg: (m) => { msg = m; say(pct, msg); }, pct: (p) => { pct = p; say(pct, msg); }, log: () => {}, run: (file, args, o) => U.run(file, args, Object.assign({}, o, { job: me })) };
  try {
    const inFile = path.join(dir, "in." + from); try { fs.linkSync(src, inFile); } catch { fs.copyFileSync(src, inFile); }
    const base = path.basename(src).replace(/\.(tar\.(gz|bz2|xz)|[^.]+)$/i, "") || "file";
    const r = await c.convert({ data: { src: inFile, from, to, o: job.opts && typeof job.opts === "object" ? job.opts : {}, base } }, api);
    if (me.stopped) return { ok: false, cancelled: true };
    fs.mkdirSync(saveDir, { recursive: true });
    const out = freeName(saveDir, r.name); fs.copyFileSync(r.file, out);
    return { ok: true, path: out, name: path.basename(out), size: fs.statSync(out).size, files: r.files || 1 };
  } catch (err) { return me.stopped ? { ok: false, cancelled: true } : { ok: false, error: String(err.message || err), detail: err.detail ? String(err.detail).slice(0, 400) : "" }; }
  finally { jobs.delete(id); fs.rmSync(dir, { recursive: true, force: true }); }
}

/* for local.js (videos and sound on this PC): the same ffmpeg Settings → Tools finds, and the same download (12-17:
   there used to be a second downloader there, into the app's own folder) */
exports.ffmpegPaths = () => { const f = T.ffmpeg(), p = T.ffprobe(); return f && p ? { ffmpeg: f, ffprobe: p } : null; };
exports.getFfmpeg = (say) => getTool({ sender: { send: (_ch, _k, pct, msg) => say(pct || 0, msg || "Getting the video tools…") } }, "ffmpeg");
exports.setup = function (saveDir) {
  ipcMain.handle("eng-formats", () => { const c = C(), map = {}; for (const g of Object.values(c.GROUPS)) for (const x of g.ins) map[x] = c.targetsFor(x);
    return { groups: Object.entries(c.GROUPS).map(([k, g]) => ({ key: k, label: g.label, ins: g.ins })), map, tools: toolList() }; });
  ipcMain.handle("eng-convert", (e, job) => convert(e, job || {}, saveDir()));
  ipcMain.handle("eng-cancel", (_e, id) => { const j = jobs.get(String(id)); if (j) { j.stopped = true; for (const p of j.procs) U.killTree(p); } return true; });
  ipcMain.handle("eng-tool-info", async (_e, key) => { try { return Object.assign({ ok: true, folder: "the aGolden tools folder (" + tf.dir() + ")" }, await SOURCES[String(key)]()); } catch (err) { return { ok: false, error: String(err.message || err) }; } });
  ipcMain.handle("eng-tool-get", (e, key) => getTool(e, String(key)));
  ipcMain.handle("eng-tool-site", (_e, key) => { const t = TOOLS.find((x) => x.key === key); if (t) shell.openExternal(t.site); });
};
