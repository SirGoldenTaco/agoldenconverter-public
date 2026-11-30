/*
 * aGoldenConverter: what converts to what, and how (one shared piece).
 * Used by the app (desktop/engine.js) with the tools found on this computer:
 *   const core = require("./convert-core")({ T, U, dataDir, where });
 *     T:  { ffmpeg, ffprobe, magick, soffice, pandoc, calibre, gs, sevenzip }: each a function giving the program's path (or null)
 *     U:  { run, writeZip, lastLines } (convert-util.js)
 *     dataDir: a folder of its own (LibreOffice's profile goes in it)
 *     where: how to say where a missing tool should be ("on this computer")
 *   core.targetsFor(ext), core.convert(job, api), core.GROUPS, core.extOf(name), core.groupOf(ext)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

module.exports = function convertCore(env) {
const T = env.T, U = env.U;
const TOOL_NAMES = { ffmpeg: 'ffmpeg', magick: 'ImageMagick', soffice: 'LibreOffice', pandoc: 'pandoc', calibre: 'Calibre', gs: 'Ghostscript', sevenzip: '7-Zip' };

/* ------------------------------------------------------------------ what converts to what */
const GROUPS = {
  image: { label: 'Images', ins: ['jpg', 'jpeg', 'jfif', 'png', 'webp', 'avif', 'heic', 'heif', 'gif', 'bmp', 'tif', 'tiff', 'ico', 'svg', 'psd', 'tga', 'jxl'] },
  audio: { label: 'Audio', ins: ['mp3', 'flac', 'wav', 'aac', 'm4a', 'ogg', 'oga', 'opus', 'wma', 'aiff', 'aif', 'amr', 'ac3', 'mka', 'alac', 'm4b'] },
  video: { label: 'Video', ins: ['mp4', 'mkv', 'webm', 'mov', 'avi', 'wmv', 'flv', 'm4v', 'ts', 'mts', 'm2ts', '3gp', 'mpg', 'mpeg', 'ogv', 'vob'] },
  doc: { label: 'Documents', ins: ['docx', 'doc', 'odt', 'rtf', 'txt', 'md', 'markdown', 'html', 'htm', 'wps', 'pages'] },
  pdf: { label: 'PDF', ins: ['pdf'] },
  ebook: { label: 'E-books', ins: ['epub', 'mobi', 'azw3', 'azw', 'fb2', 'lit', 'pdb', 'lrf', 'cbz', 'cbr', 'cb7'] },
  sheet: { label: 'Spreadsheets', ins: ['xlsx', 'xlsm', 'xls', 'ods', 'csv', 'tsv', 'json'] },
  slides: { label: 'Presentations', ins: ['pptx', 'ppt', 'odp', 'ppsx', 'pps', 'key'] },
  archive: { label: 'Archives', ins: ['zip', '7z', 'rar', 'tar', 'gz', 'tgz', 'bz2', 'tbz2', 'xz', 'txz', 'tar.gz', 'tar.bz2', 'tar.xz', 'cab', 'iso'] },
};
const LABELS = {
  jpg: 'JPG', png: 'PNG', webp: 'WebP', avif: 'AVIF', gif: 'GIF', bmp: 'BMP', tiff: 'TIFF', ico: 'Icon (ICO)',
  mp3: 'MP3', m4a: 'M4A (AAC)', aac: 'AAC', flac: 'FLAC (lossless)', wav: 'WAV', ogg: 'OGG (Vorbis)', opus: 'Opus', aiff: 'AIFF',
  mp4: 'MP4 (H.264)', mkv: 'MKV', webm: 'WebM (VP9)', mov: 'MOV', avi: 'AVI',
  pdf: 'PDF', docx: 'Word (DOCX)', doc: 'Word 97 (DOC)', odt: 'OpenDocument text (ODT)', rtf: 'Rich text (RTF)', txt: 'Plain text (TXT)',
  md: 'Markdown (MD)', html: 'Web page (HTML)', epub: 'EPUB', azw3: 'Kindle (AZW3)', mobi: 'Kindle, older (MOBI)', fb2: 'FictionBook (FB2)',
  xlsx: 'Excel (XLSX)', xls: 'Excel 97 (XLS)', ods: 'OpenDocument sheet (ODS)', csv: 'CSV', tsv: 'TSV (tabs)', json: 'JSON',
  pptx: 'PowerPoint (PPTX)', ppt: 'PowerPoint 97 (PPT)', odp: 'OpenDocument slides (ODP)',
  zip: 'ZIP', '7z': '7-Zip (7Z)', tar: 'TAR', 'tar.gz': 'TAR.GZ',
};
const norm = (e) => ({ jpeg: 'jpg', jfif: 'jpg', tif: 'tiff', htm: 'html', markdown: 'md', heif: 'heic', aif: 'aiff', oga: 'ogg', tgz: 'tar.gz', tbz2: 'tar.bz2', txz: 'tar.xz', xlsm: 'xlsx', ppsx: 'pptx', pps: 'ppt' }[e] || e);
function extOf(name) {
  const n = String(name || '').toLowerCase();
  const m = /\.(tar\.(gz|bz2|xz))$/.exec(n) || /\.([a-z0-9]+)$/.exec(n);
  return m ? m[1] : '';
}
function groupOf(ext) { for (const [k, g] of Object.entries(GROUPS)) if (g.ins.includes(ext)) return k; return null; }

/** Every output a file of this type can become, with the tools each one needs. */
function targetsFor(ext) {
  const e = norm(ext), g = groupOf(ext);
  const list = [];
  const add = (to, tools, label) => { if (!list.some((x) => x.to === to)) list.push({ to, tools, label: label || LABELS[to] || to.toUpperCase() }); };
  if (g === 'image') {
    for (const to of ['jpg', 'png', 'webp', 'avif', 'gif', 'bmp', 'tiff', 'ico', 'pdf']) add(to, ['magick'], to === e ? LABELS[to] + ' (resized / smaller)' : null);
  } else if (g === 'audio') {
    for (const to of ['mp3', 'm4a', 'flac', 'wav', 'ogg', 'opus', 'aiff', 'aac']) add(to, ['ffmpeg'], to === e ? LABELS[to] + ' (re-encoded)' : null);
  } else if (g === 'video') {
    for (const to of ['mp4', 'mkv', 'webm', 'mov', 'avi']) add(to, ['ffmpeg'], to === e ? LABELS[to] + ' (smaller / re-encoded)' : null);
    add('gif', ['ffmpeg'], 'GIF (quick, short clips)');
    for (const to of ['mp3', 'm4a', 'flac', 'wav', 'ogg', 'opus']) add(to, ['ffmpeg'], LABELS[to] + ' (sound only)');
  } else if (g === 'doc') {
    const viaDocx = ['doc', 'rtf', 'wps', 'pages'].includes(e);
    for (const to of ['pdf', 'docx', 'odt', 'rtf', 'txt', 'doc']) {
      if (to === e) continue;
      add(to, e === 'md' ? (to === 'pdf' || to === 'doc' ? ['pandoc', 'soffice'] : ['pandoc']) : ['soffice']);
    }
    if (e !== 'html') add('html', e === 'txt' ? ['soffice'] : viaDocx ? ['soffice', 'pandoc'] : ['pandoc']);
    if (e !== 'md') add('md', e === 'txt' ? [] : viaDocx ? ['soffice', 'pandoc'] : ['pandoc']);
    add('epub', viaDocx ? ['soffice', 'pandoc'] : ['pandoc']);
    add('azw3', (viaDocx ? ['soffice'] : []).concat(['pandoc', 'calibre']));
    add('mobi', (viaDocx ? ['soffice'] : []).concat(['pandoc', 'calibre']));
  } else if (g === 'pdf') {
    add('pdf', ['gs'], 'PDF (smaller file)');
    add('docx', ['calibre']); add('odt', ['soffice']); add('rtf', ['calibre']); add('txt', ['gs']);
    add('png', ['gs'], 'PNG (one image per page)'); add('jpg', ['gs'], 'JPG (one image per page)');
    add('epub', ['calibre']); add('azw3', ['calibre']); add('mobi', ['calibre']);
  } else if (g === 'ebook') {
    for (const to of ['epub', 'azw3', 'mobi', 'pdf', 'docx', 'txt', 'fb2', 'rtf']) if (to !== e) add(to, ['calibre']);
  } else if (g === 'sheet') {
    for (const to of ['xlsx', 'xls', 'ods', 'pdf', 'html']) if (to !== e) add(to, ['soffice']);
    for (const to of ['csv', 'tsv', 'json']) if (to !== e) add(to, ['xlsx', 'xls', 'ods'].includes(e) ? ['soffice'] : []);
  } else if (g === 'slides') {
    for (const to of ['pdf', 'pptx', 'ppt', 'odp']) if (to !== e) add(to, ['soffice']);
    add('png', ['soffice', 'gs'], 'PNG (one image per slide)'); add('jpg', ['soffice', 'gs'], 'JPG (one image per slide)');
  } else if (g === 'archive') {
    for (const to of ['zip', '7z', 'tar', 'tar.gz']) add(to, ['sevenzip'], to === e ? LABELS[to] + ' (repacked)' : null);
  }
  return list.map((t) => {
    const missing = t.tools.filter((n) => !T[n]());
    return { to: t.to, label: t.label, ok: !missing.length, need: missing, why: missing.length ? 'Needs ' + missing.map((n) => TOOL_NAMES[n]).join(' and ') + ' ' + env.where + '.' : '' };
  });
}

/* ------------------------------------------------------------------ helpers */
function fail(msg, detail) { const e = new Error(msg); e.detail = detail; throw e; }
const tail = (r) => U.lastLines((r && (r.err || r.out)) || '', 6);
function need(name) { const p = T[name](); if (!p) fail(`${TOOL_NAMES[name]} isn't installed ${env.where}.`); return p; }
let step = 0;
const sub = (api, name) => { const d = path.join(api.dir, name + '-' + (++step)); fs.mkdirSync(d, { recursive: true }); return d; };
function filesIn(dir) {
  const out = [];
  (function walk(d, rel) {
    for (const n of fs.readdirSync(d).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
      const f = path.join(d, n), r = rel ? rel + '/' + n : n;
      if (fs.statSync(f).isDirectory()) walk(f, r); else out.push({ name: r, file: f });
    }
  })(dir, '');
  return out;
}
function oneOrZip(api, files, zipName) {
  if (!files.length) fail('Nothing came out of that conversion.');
  if (files.length === 1) return { file: files[0].file, files: 1 };
  const z = path.join(api.dir, 'out.zip');
  U.writeZip(z, files);
  return { file: z, files: files.length, zip: zipName };
}

/* ---- ffmpeg */
async function duration(src) {
  const fp = T.ffprobe(); if (!fp) return 0;
  const r = await U.run(fp, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', src], { timeout: 60000 });
  return parseFloat(r.out) || 0;
}
async function ffmpeg(api, args, src, label) {
  const dur = await duration(src);
  api.msg(label || 'Converting…');
  const r = await api.run(need('ffmpeg'), ['-hide_banner', '-y', '-nostats', '-progress', 'pipe:1'].concat(args), {
    timeout: 6 * 3600 * 1000,
    onLine: (l, w) => { if (w === 'out' && dur) { const m = /^out_time_(?:us|ms)=(\d+)/.exec(l); if (m) api.pct((+m[1] / 1e6 / dur) * 100); } },
  });
  return r;
}
const AUDIO = {
  mp3: (o) => ['-c:a', 'libmp3lame'].concat(o.abr && o.abr !== 'best' ? ['-b:a', o.abr + 'k'] : ['-q:a', '0']),
  m4a: (o) => ['-c:a', 'aac', '-b:a', (o.abr && o.abr !== 'best' ? o.abr : '256') + 'k'],
  aac: (o) => ['-c:a', 'aac', '-b:a', (o.abr && o.abr !== 'best' ? o.abr : '256') + 'k', '-f', 'adts'],
  flac: () => ['-c:a', 'flac', '-compression_level', '8'],
  wav: () => ['-c:a', 'pcm_s16le'],
  aiff: () => ['-c:a', 'pcm_s16be'],
  ogg: (o) => ['-c:a', 'libvorbis'].concat(o.abr && o.abr !== 'best' ? ['-b:a', o.abr + 'k'] : ['-q:a', '7']),
  opus: (o) => ['-c:a', 'libopus', '-b:a', (o.abr && o.abr !== 'best' ? Math.min(+o.abr, 256) : 192) + 'k'],
};
async function doAudio(api, src, to, o) {
  const out = path.join(api.dir, 'out.' + to);
  const art = ['mp3', 'm4a', 'flac'].includes(to);
  let r = await ffmpeg(api, ['-i', src].concat(art ? ['-map', '0:a:0', '-map', '0:v:0?', '-c:v', 'copy', '-disposition:v:0', 'attached_pic'] : ['-map', '0:a:0', '-vn'], ['-map_metadata', '0'], AUDIO[to](o), [out]), src);
  if (!r.ok && art) r = await ffmpeg(api, ['-i', src, '-map', '0:a:0', '-vn', '-map_metadata', '0'].concat(AUDIO[to](o), [out]), src);
  if (!r.ok) fail(/does not contain any stream|matches no streams/i.test(r.err) ? 'That file has no sound to convert.' : "ffmpeg couldn't convert this file.", tail(r));
  return { file: out };
}
async function doVideo(api, src, to, o) {
  if (AUDIO[to] && !['gif'].includes(to)) return doAudio(api, src, to, o);
  const out = path.join(api.dir, 'out.' + to);
  const q = ['high', 'medium', 'small', 'keep'].includes(o.q) ? o.q : 'high';
  const h = [2160, 1440, 1080, 720, 480, 360].includes(+o.h) ? +o.h : 0;
  if (to === 'gif') {
    const w = Math.min(+o.gw || 480, 1280);
    const r = await ffmpeg(api, ['-i', src, '-vf', `fps=15,scale='min(iw,${w})':-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a`, '-loop', '0', out], src, 'Making the GIF…');
    if (!r.ok) fail("ffmpeg couldn't make a GIF from this video.", tail(r));
    return { file: out };
  }
  // "Fit under N MB" (Discord, e-mail…): the bitrate is worked out from the length; if the result is still too big it is made again, smaller.
  const maxMb = [8, 10, 25, 50, 100, 500].includes(+o.max) ? +o.max : 0;
  if (maxMb && ['mp4', 'mov', 'mkv', 'webm'].includes(to)) {
    const dur = await duration(src);
    if (dur > 0) {
      let small = false; try { small = fs.statSync(src).size <= maxMb * 1024 * 1024 && path.extname(src).slice(1).toLowerCase() === to && !h; } catch (e) {}
      if (small) { const r0 = await ffmpeg(api, ['-i', src, '-map', '0:v?', '-map', '0:a?', '-c', 'copy'].concat(to === 'mp4' || to === 'mov' ? ['-movflags', '+faststart'] : [], [out]), src, 'Already small enough…'); if (r0.ok) return { file: out }; }
      let budget = maxMb * 8192 * 0.94;                                     // kilobits in all, with room for the container
      for (let attempt = 0; attempt < 3; attempt++) {
        const ak = Math.min(128, Math.max(48, Math.floor(budget / dur * 0.12))), vk = Math.floor(budget / dur - ak);
        if (vk < 40) fail('This video is too long to fit under ' + maxMb + ' MB. Pick a bigger limit.', 'video bitrate would be ' + vk + 'k');
        // a small budget needs a smaller picture to stay watchable
        const capH = h || (vk < 350 ? 360 : vk < 800 ? 480 : vk < 1800 ? 720 : vk < 4500 ? 1080 : 0);
        const vfm = capH ? ['-vf', `scale=-2:'min(ih,${capH})'`] : [];
        const venc = to === 'webm' ? ['-c:v', 'libvpx-vp9', '-b:v', vk + 'k', '-maxrate', Math.floor(vk * 1.4) + 'k', '-bufsize', vk * 2 + 'k', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '3', '-pix_fmt', 'yuv420p']
          : ['-c:v', 'libx264', '-b:v', vk + 'k', '-maxrate', Math.floor(vk * 1.4) + 'k', '-bufsize', vk * 2 + 'k', '-preset', 'medium', '-pix_fmt', 'yuv420p'];
        const aenc = to === 'webm' ? ['-c:a', 'libopus', '-b:a', ak + 'k'] : ['-c:a', 'aac', '-b:a', ak + 'k'];
        const r1 = await ffmpeg(api, ['-y', '-i', src, '-map', '0:v:0', '-map', '0:a?'].concat(vfm, venc, aenc, to === 'mp4' || to === 'mov' ? ['-movflags', '+faststart'] : [], [out]), src, 'Fitting it under ' + maxMb + ' MB…');
        if (!r1.ok) fail("ffmpeg couldn't convert this video.", tail(r1));
        const got = fs.statSync(out).size;
        if (got <= maxMb * 1024 * 1024) return { file: out };
        api.log('fit: ' + Math.round(got / 1048576 * 10) / 10 + ' MB at ' + vk + 'k, trying smaller');
        budget *= Math.min(0.92, (maxMb * 1024 * 1024) / got * 0.95);
      }
      fail("Couldn't get this video under " + maxMb + ' MB. Pick a bigger limit or a smaller height.', 'three attempts');
    }
  }
  if (q === 'keep' && !h) {
    const maps = to === 'mkv' ? ['-map', '0'] : ['-map', '0:v?', '-map', '0:a?'];
    const r = await ffmpeg(api, ['-i', src].concat(maps, ['-c', 'copy'], to === 'mp4' || to === 'mov' ? ['-movflags', '+faststart'] : [], [out]), src, 'Repacking (no quality loss)…');
    if (r.ok) return { file: out };
    api.log('copy failed, re-encoding: ' + tail(r));
  }
  const qq = q === 'keep' ? 'high' : q;
  const vf = h ? ['-vf', `scale=-2:'min(ih,${h})'`] : [];
  let v, a;
  if (to === 'webm') {
    v = ['-c:v', 'libvpx-vp9', '-crf', String({ high: 30, medium: 35, small: 41 }[qq]), '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-pix_fmt', 'yuv420p'];
    a = ['-c:a', 'libopus', '-b:a', qq === 'small' ? '96k' : '160k'];
  } else if (to === 'avi') {
    v = ['-c:v', 'mpeg4', '-q:v', String({ high: 2, medium: 4, small: 7 }[qq]), '-vtag', 'xvid'];
    a = ['-c:a', 'libmp3lame', '-b:a', qq === 'small' ? '128k' : '192k'];
  } else {
    v = ['-c:v', 'libx264', '-crf', String({ high: 18, medium: 23, small: 28 }[qq]), '-preset', qq === 'high' ? 'slow' : 'medium', '-pix_fmt', 'yuv420p'];
    a = ['-c:a', 'aac', '-b:a', qq === 'small' ? '128k' : '192k'];
  }
  const maps = to === 'mkv' ? ['-map', '0:v:0', '-map', '0:a?', '-map', '0:s?', '-c:s', 'copy'] : ['-map', '0:v:0', '-map', '0:a?'];
  let r = await ffmpeg(api, ['-i', src].concat(maps, vf, v, a, to === 'mp4' || to === 'mov' ? ['-movflags', '+faststart'] : [], [out]), src);
  if (!r.ok && to === 'mkv') r = await ffmpeg(api, ['-i', src, '-map', '0:v:0', '-map', '0:a?'].concat(vf, v, a, [out]), src);
  if (!r.ok) fail("ffmpeg couldn't convert this video.", tail(r));
  return { file: out };
}

/* ---- images */
async function doImage(api, src, from, to, o) {
  const out = path.join(api.dir, 'out.' + (to === 'tiff' ? 'tif' : to));
  const iq = Math.max(1, Math.min(100, parseInt(o.iq, 10) || 90));
  const px = Math.max(16, Math.min(20000, parseInt(o.px, 10) || 0)) || 0;
  const a = [];
  if (from === 'svg') a.push('-density', '300', '-background', 'none');
  const many = ['gif', 'webp', 'pdf', 'tiff'].includes(to);
  a.push(src + (many ? '' : '[0]'), '-auto-orient');
  if (px && o.px) a.push('-resize', `${px}x${px}>`);
  if (to === 'jpg' || to === 'bmp') a.push('-background', 'white', '-alpha', 'remove', '-alpha', 'off');
  if (['jpg', 'webp', 'avif'].includes(to)) a.push('-quality', String(iq));
  if (to === 'png') a.push('-define', 'png:compression-level=9');
  if (to === 'ico') a.push('-background', 'none', '-resize', '256x256>', '-define', 'icon:auto-resize=256,128,64,48,32,16');
  if (o.strip) a.push('-strip');
  a.push(out);
  api.msg('Converting…'); api.pct(30);
  let r = T.magick() ? await api.run(T.magick(), a, { timeout: 15 * 60 * 1000 }) : { ok: false, err: 'ImageMagick missing' };
  if ((!r.ok || !fs.existsSync(out)) && T.ffmpeg() && ['png', 'jpg', 'webp', 'avif', 'bmp', 'gif', 'tiff'].includes(to) && from !== 'svg') {
    // ffmpeg can do the common still images too
    const enc = { avif: ['-c:v', 'libaom-av1', '-still-picture', '1', '-crf', String(Math.round(63 - iq * 0.45))], jpg: ['-q:v', String(Math.max(2, Math.round(31 - iq * 0.29)))], webp: ['-quality', String(iq)] }[to] || [];
    const vf = px && o.px ? ['-vf', `scale='min(${px},iw)':'min(${px},ih)':force_original_aspect_ratio=decrease`] : [];
    const r2 = await api.run(T.ffmpeg(), ['-hide_banner', '-y', '-i', src].concat(vf, enc, ['-frames:v', '1', out]), { timeout: 10 * 60 * 1000 });
    if (r2.ok) r = r2;
  }
  if (!r.ok || !fs.existsSync(out)) {
    if (!T.magick()) need('magick');
    fail("Couldn't convert this image.", tail(r));
  }
  return { file: out };
}

/* ---- LibreOffice (one at a time: it can't run twice with the same profile) */
let loChain = Promise.resolve();
const LO_PROFILE = path.join(env.dataDir, 'libreoffice-profile');
const LO_FILTER = {
  pdf: 'pdf', docx: 'docx:MS Word 2007 XML', doc: 'doc:MS Word 97', odt: 'odt', rtf: 'rtf:Rich Text Format', txt: 'txt:Text (encoded):UTF8',
  html: 'html:XHTML Writer File:UTF8', xlsx: 'xlsx:Calc MS Excel 2007 XML', xls: 'xls:MS Excel 97', ods: 'ods', pptx: 'pptx:Impress MS PowerPoint 2007 XML',
  ppt: 'ppt:MS PowerPoint 97', odp: 'odp', csv: 'csv:Text - txt - csv (StarCalc):44,34,76,1,,0,false,true,false,false,false,-1', calchtml: 'html:HTML (StarCalc)',
};
async function lo(api, src, to, infilter) {
  const soffice = need('soffice');
  const outDir = sub(api, 'lo');
  const args = ['--headless', '--invisible', '--norestore', '--nologo', '--nodefault', '--nolockcheck', '--nofirststartwizard',
    '-env:UserInstallation=' + pathToFileURL(LO_PROFILE).href];
  if (infilter) args.push('--infilter=' + infilter);
  args.push('--convert-to', LO_FILTER[to] || to, '--outdir', outDir, src);
  api.msg('Converting with LibreOffice…');
  const p = loChain.then(() => api.run(soffice, args, { timeout: 15 * 60 * 1000 }));
  loChain = p.catch(() => {});
  const r = await p;
  const files = filesIn(outDir);
  if (!files.length) fail("LibreOffice couldn't convert this file. It may be damaged or password-protected.", tail(r));
  return files;
}
/* ---- pandoc */
const PANDOC_FROM = { md: 'markdown', txt: 'markdown', html: 'html', docx: 'docx', odt: 'odt', epub: 'epub', rtf: 'rtf' };
async function pandoc(api, src, from, to, title) {
  const exe = need('pandoc');
  const out = path.join(sub(api, 'pd'), 'out.' + to);
  const toFmt = { md: 'gfm', html: 'html5', txt: 'plain' }[to] || to;
  const args = [src, '-f', PANDOC_FROM[from] || from, '-t', toFmt, '-o', out, '--wrap=none'];
  if (['html', 'epub', 'rtf', 'docx', 'odt'].includes(to)) args.push('-s');
  if (to === 'html') args.push('--embed-resources', '--metadata', 'title=' + title);
  if (to === 'epub') args.push('--metadata', 'title=' + title);
  if (to === 'md') args.push('--extract-media=' + path.join(path.dirname(out), 'media'));
  api.msg('Converting…');
  const r = await api.run(exe, args, { cwd: path.dirname(src), timeout: 10 * 60 * 1000 });
  if (!r.ok || !fs.existsSync(out)) fail("pandoc couldn't convert this file.", tail(r));
  return out;
}
/* ---- Calibre */
async function calibre(api, src, to) {
  const exe = need('calibre');
  const out = path.join(sub(api, 'cb'), 'out.' + to);
  api.msg('Converting the book…');
  const r = await api.run(exe, [src, out], { timeout: 30 * 60 * 1000, onLine: (l) => { const m = /^\s*(\d+)%/.exec(l); if (m) api.pct(+m[1]); } });
  if (!fs.existsSync(out)) fail(/DRM/i.test(r.out + r.err) ? 'This book is locked (DRM), so it can’t be converted.' : "Calibre couldn't convert this file.", tail(r));
  return out;
}
/* ---- Ghostscript */
async function gsPages(api, pdf, to, dpi) {
  const exe = need('gs');
  const d = sub(api, 'pages');
  api.msg('Making page images…');
  const r = await api.run(exe, ['-q', '-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=' + (to === 'png' ? 'png16m' : 'jpeg'), '-dJPEGQ=92', '-dTextAlphaBits=4', '-dGraphicsAlphaBits=4',
    '-r' + (Math.max(50, Math.min(600, +dpi || 150))), '-sOutputFile=' + path.join(d, 'page-%03d.' + to), pdf], { timeout: 30 * 60 * 1000 });
  const files = filesIn(d);
  if (!files.length) fail("Ghostscript couldn't read this PDF.", tail(r));
  return files;
}

/* ---- spreadsheets without LibreOffice: CSV / TSV / JSON */
function parseDelimited(text, sep) {
  const rows = []; let row = [], cell = '', q = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; continue; }
    if (c === '"' && cell === '') q = true;
    else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
function writeDelimited(rows, sep) {
  return rows.map((r) => r.map((v) => { v = v == null ? '' : String(v); return v.includes(sep) || /["\r\n]/.test(v) || (sep === ',' && /^\s|\s$/.test(v)) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(sep)).join('\r\n') + '\r\n';
}
function rowsToObjects(rows) {
  const head = (rows[0] || []).map((h, i) => h || 'column' + (i + 1));
  return rows.slice(1).filter((r) => r.some((v) => v !== '')).map((r) => {
    const o = {};
    head.forEach((h, i) => { const v = r[i] == null ? '' : r[i]; o[h] = v !== '' && /^-?\d+(\.\d+)?$/.test(v) && v.length < 16 && !/^0\d/.test(v) ? Number(v) : v; });
    return o;
  });
}
function jsonToSheets(text) {
  let data;
  try { data = JSON.parse(text.replace(/^\uFEFF/, '')); } catch (e) { fail("That JSON file isn't valid JSON."); }
  const toRows = (arr) => {
    if (!Array.isArray(arr)) arr = [arr];
    if (arr.every((x) => Array.isArray(x))) return arr.map((r) => r.map((v) => (v != null && typeof v === 'object' ? JSON.stringify(v) : v)));
    const keys = []; for (const o of arr) if (o && typeof o === 'object') for (const k of Object.keys(o)) if (!keys.includes(k)) keys.push(k);
    if (!keys.length) return [['value']].concat(arr.map((v) => [v]));
    return [keys].concat(arr.map((o) => keys.map((k) => { const v = o && o[k]; return v != null && typeof v === 'object' ? JSON.stringify(v) : v; })));
  };
  if (data && typeof data === 'object' && !Array.isArray(data) && Object.values(data).length && Object.values(data).every((v) => Array.isArray(v))) {
    return Object.entries(data).map(([name, arr]) => ({ name, rows: toRows(arr) }));
  }
  return [{ name: 'Sheet1', rows: toRows(data) }];
}

/* ------------------------------------------------------------------ the conversions */
async function convert(j, api) {
  const { src, from, to, o, base } = j.data;
  const g = groupOf(from);
  const e = norm(from);
  const name = (ext) => base + '.' + ext;
  const done = (file, ext, files) => ({ file, name: name(ext), files: files || 1 });
  const zipOr = (files, ext, what) => {
    const r = oneOrZip(api, files, base + '-' + what + '.zip');
    return r.files > 1 ? { file: r.file, name: r.zip, files: r.files } : done(r.file, ext);
  };

  if (g === 'image') return done((await doImage(api, src, e, to, o)).file, to);
  if (g === 'audio') return done((await doAudio(api, src, to, o)).file, to);
  if (g === 'video') return done((await doVideo(api, src, to, o)).file, to);

  if (g === 'pdf') {
    if (to === 'pdf') {
      const out = path.join(api.dir, 'out.pdf');
      api.msg('Making the PDF smaller…');
      const level = ['screen', 'ebook', 'printer'].includes(o.pdf) ? o.pdf : 'ebook';
      const r = await api.run(need('gs'), ['-q', '-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.6', '-dPDFSETTINGS=/' + level,
        '-dDetectDuplicateImages=true', '-dCompressFonts=true', '-sOutputFile=' + out, src], { timeout: 30 * 60 * 1000 });
      if (!fs.existsSync(out)) fail("Ghostscript couldn't read this PDF.", tail(r));
      if (fs.statSync(out).size >= fs.statSync(src).size) { api.log('compressed PDF was not smaller; sending the original'); return { file: src, name: name('pdf') }; }
      return done(out, 'pdf');
    }
    if (to === 'txt') {
      const out = path.join(api.dir, 'out.txt');
      const r = await api.run(need('gs'), ['-q', '-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=txtwrite', '-sOutputFile=' + out, src], { timeout: 20 * 60 * 1000 });
      if (!fs.existsSync(out)) fail("Ghostscript couldn't read this PDF.", tail(r));
      return done(out, 'txt');
    }
    if (to === 'png' || to === 'jpg') return zipOr(await gsPages(api, src, to, o.dpi), to, 'pages');
    if (to === 'odt') return done((await lo(api, src, 'odt', 'writer_pdf_import'))[0].file, 'odt');
    return done(await calibre(api, src, to), to);
  }

  if (g === 'ebook') return done(await calibre(api, src, to), to);

  if (g === 'doc') {
    let s = src, f = e;
    const loIn = f === 'html' ? 'HTML (StarWriter)' : f === 'txt' ? 'Text (encoded):UTF8' : undefined;
    // Word 97, RTF, WPS and Pages go through DOCX for pandoc
    const docx = async () => { if (['doc', 'rtf', 'wps', 'pages'].includes(f)) { s = (await lo(api, s, 'docx'))[0].file; f = 'docx'; } };
    if (to === 'md') {
      if (f === 'txt') return { file: src, name: name('md') };
      await docx();
      const out = await pandoc(api, s, f, 'md', base);
      const media = path.join(path.dirname(out), 'media');
      if (fs.existsSync(media) && filesIn(media).length) {
        const list = [{ name: base + '.md', file: out }].concat(filesIn(media).map((x) => ({ name: 'media/' + x.name, file: x.file })));
        const z = path.join(api.dir, 'out.zip'); U.writeZip(z, list);
        return { file: z, name: base + '-markdown.zip', files: list.length };
      }
      return done(out, 'md');
    }
    if (to === 'html' && f !== 'txt') { await docx(); return done(await pandoc(api, s, f, 'html', base), 'html'); }
    if (to === 'epub' || to === 'azw3' || to === 'mobi') {
      await docx();
      const ep = await pandoc(api, s, f, 'epub', base);
      return done(to === 'epub' ? ep : await calibre(api, ep, to), to);
    }
    if (f === 'md') {
      if (['docx', 'odt', 'rtf', 'txt'].includes(to)) return done(await pandoc(api, s, 'md', to, base), to);
      const dx = await pandoc(api, s, 'md', 'docx', base);
      return done((await lo(api, dx, to))[0].file, to);
    }
    const files = await lo(api, s, to, loIn);
    return files.length > 1 ? zipOr(files, to, to) : done(files[0].file, to);
  }

  if (g === 'sheet') {
    let s = src, f = e;
    if (f === 'json' || f === 'tsv') {
      const text = fs.readFileSync(src, 'utf8');
      const sheets = f === 'json' ? jsonToSheets(text) : [{ name: 'Sheet1', rows: parseDelimited(text, '\t') }];
      if (to === 'csv' || to === 'tsv' || to === 'json') {
        const outs = sheets.map((sh, i) => {
          const file = path.join(api.dir, 'sheet' + i + '.' + to);
          fs.writeFileSync(file, to === 'json' ? JSON.stringify(rowsToObjects(sh.rows), null, 2) : (to === 'csv' ? '\uFEFF' : '') + writeDelimited(sh.rows, to === 'csv' ? ',' : '\t'));
          return { name: (sheets.length > 1 ? base + ' - ' + String(sh.name).replace(/[\\/:*?"<>|]/g, '_') : base) + '.' + to, file };
        });
        return zipOr(outs, to, 'sheets');
      }
      if (sheets.length > 1) api.log('JSON had several lists; using the first one for ' + to);
      s = path.join(api.dir, 'in.csv');
      fs.writeFileSync(s, writeDelimited(sheets[0].rows, ','));
      f = 'csv';
    }
    if (to === 'csv' || to === 'tsv' || to === 'json') {
      let csvs;
      if (f === 'csv') csvs = [{ name: base + '.csv', file: s }];
      else csvs = (await lo(api, s, 'csv')).map((x) => ({ name: x.name, file: x.file }));
      const sheetName = (n) => (csvs.length > 1 ? n.replace(/\.csv$/i, '').replace(/^in-/, base + ' - ') : base);
      if (to === 'csv') return zipOr(csvs.map((c) => ({ name: sheetName(c.name) + '.csv', file: c.file })), 'csv', 'sheets');
      if (to === 'tsv') {
        return zipOr(csvs.map((c, i) => {
          const file = path.join(api.dir, 'out' + i + '.tsv');
          fs.writeFileSync(file, writeDelimited(parseDelimited(fs.readFileSync(c.file, 'utf8'), ','), '\t'));
          return { name: sheetName(c.name) + '.tsv', file };
        }), 'tsv', 'sheets');
      }
      const objs = csvs.map((c) => ({ name: sheetName(c.name).replace(base + ' - ', ''), rows: rowsToObjects(parseDelimited(fs.readFileSync(c.file, 'utf8'), ',')) }));
      const out = path.join(api.dir, 'out.json');
      fs.writeFileSync(out, JSON.stringify(objs.length === 1 ? objs[0].rows : Object.fromEntries(objs.map((x) => [x.name, x.rows])), null, 2));
      return done(out, 'json');
    }
    const files = await lo(api, s, to === 'html' ? 'calchtml' : to, f === 'csv' ? 'CSV:44,34,76,1' : undefined);
    return done(files[0].file, to);
  }

  if (g === 'slides') {
    if (to === 'png' || to === 'jpg') {
      const pdf = (await lo(api, src, 'pdf'))[0].file;
      return zipOr(await gsPages(api, pdf, to, o.dpi || 110), to, 'slides');
    }
    return done((await lo(api, src, to))[0].file, to);
  }

  if (g === 'archive') {
    const z = need('sevenzip');
    let dir = sub(api, 'x');
    api.msg('Opening the archive…');
    let r = await api.run(z, ['x', '-y', '-bso0', '-bsp1', '-o' + dir, src], { timeout: 6 * 3600 * 1000, onLine: (l) => { const m = /(\d+)%/.exec(l); if (m) api.pct(+m[1] / 2); } });
    if (!r.ok && /Wrong password|encrypted/i.test(r.err + r.out)) fail('That archive is password-protected.');
    let inside = filesIn(dir);
    // .tar.gz and friends: the first layer is just the .tar
    if (inside.length === 1 && /\.tar$/i.test(inside[0].name)) {
      const d2 = sub(api, 'x');
      r = await api.run(z, ['x', '-y', '-bso0', '-o' + d2, inside[0].file], { timeout: 6 * 3600 * 1000 });
      dir = d2; inside = filesIn(dir);
    }
    if (!inside.length) fail("7-Zip couldn't open that archive.", tail(r));
    api.msg('Packing…');
    const out = path.join(api.dir, 'out.' + (to === 'tar.gz' ? 'tar' : to));
    const type = { zip: 'zip', '7z': '7z', tar: 'tar', 'tar.gz': 'tar' }[to];
    r = await api.run(z, ['a', '-t' + type, '-mx=7', '-bso0', '-bsp1', out, '*'], { cwd: dir, timeout: 6 * 3600 * 1000, onLine: (l) => { const m = /(\d+)%/.exec(l); if (m) api.pct(50 + +m[1] / 2); } });
    if (!fs.existsSync(out)) fail("7-Zip couldn't pack the files.", tail(r));
    if (to !== 'tar.gz') return done(out, to);
    const gz = out + '.gz';
    r = await api.run(z, ['a', '-tgzip', '-mx=9', '-bso0', gz, out], { timeout: 6 * 3600 * 1000 });
    if (!fs.existsSync(gz)) fail("7-Zip couldn't pack the files.", tail(r));
    return done(gz, 'tar.gz');
  }
  fail("aGoldenConverter doesn't know this kind of file yet.");
}

return { T, TOOL_NAMES, GROUPS, LABELS, extOf, groupOf, targetsFor, convert, norm };
};
