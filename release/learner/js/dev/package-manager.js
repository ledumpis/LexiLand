/* Isolated package management. No runtime integration or implicit storage access.
   The pre-write check detects some conflicts, but localStorage has no compare-and-swap:
   concurrent writers, including other tabs, can overwrite each other. No concurrent writer guarantee. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EGLPackageManager = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const HISTORY_KEY = 'egl_phase4c_history_v1', SNAPSHOT_KEY = 'egl_phase4c_snapshots_v1', MAX_SNAPSHOTS_PER_PACKAGE = 20, LOCK_NAME = 'egl-package-writer-v1', PACKAGES_CHANGED_EVENT = 'egl-packages-changed';
  const KEY = 'egl_phase4b_packages_v1', TX_KEY = 'egl_phase5d4_pkg_tx_v1', MAX_BYTES = 2000000, MAX_ITEMS = 5000;
  const HASH_RE = /^[0-9a-f]{64}$/;
  const ASSET_MIME = {
    'image/jpeg': 'image', 'image/png': 'image', 'image/webp': 'image',
    'audio/mpeg': 'audio', 'audio/ogg': 'audio', 'audio/wav': 'audio', 'audio/wave': 'audio',
    'audio/mp4': 'audio', 'audio/aac': 'audio'
  };
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const fail = message => { throw Error(message); };
  const text = x => typeof x === 'string' && x.trim().length > 0;
  const id = x => text(x) && x === x.trim() && x.length <= 200;
  const norm = x => x.toLowerCase();
  function jsonCopy(value) {
    const seen = new Set(); let count = 0;
    function walk(v, depth) {
      if (++count > 100000 || depth > 40) fail('Input too large or deep.');
      if (v === null || typeof v === 'string' || typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v))) return JSON.stringify(v);
      if (!v || typeof v !== 'object' || seen.has(v)) fail('Invalid JSON value.');
      const array = Array.isArray(v), proto = Object.getPrototypeOf(v);
      if (array ? proto !== Array.prototype : proto !== Object.prototype && proto !== null) fail('Invalid object.');
      seen.add(v);
      if (Object.getOwnPropertySymbols(v).length) fail('Invalid JSON property.');
      const names = Object.getOwnPropertyNames(v), keys = array ? names.filter(k => k !== 'length') : names;
      if (array && (keys.length !== v.length || keys.some((k, i) => k !== String(i)))) fail('Invalid array.');
      const parts = keys.map(k => {
        if (['__proto__','constructor','prototype'].includes(k)) fail('Invalid property.');
        const d = Object.getOwnPropertyDescriptor(v, k);
        if (!d || !own(d, 'value')) fail('Accessor not allowed.');
        if (!d.enumerable) fail('Nonenumerable property not allowed.');
        const value = walk(d.value, depth + 1);
        return array ? value : JSON.stringify(k) + ':' + value;
      });
      seen.delete(v);
      return array ? '[' + parts.join(',') + ']' : '{' + parts.join(',') + '}';
    }
    const s = walk(value, 0);
    if (s.length > MAX_BYTES) fail('Input exceeds quota.');
    return JSON.parse(s);
  }
  function equal(a, b) {
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
    const ak = Object.keys(a), bk = Object.keys(b);
    return ak.length === bk.length && ak.every(k => own(b,k) && equal(a[k],b[k]));
  }
  function object(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  function keys(v, allowed, required) {
    if (!object(v) || Object.keys(v).some(k => !allowed.includes(k)) || required.some(k => !own(v,k))) fail('Invalid object fields.');
  }
  function canonical(v) {
    if (v === null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(canonical);
    return Object.keys(v).sort().reduce((o, k) => { o[k] = canonical(v[k]); return o; }, {});
  }
  function fingerprint(entries) {
    const s = JSON.stringify(canonical((entries || []).map(e => ({chapterId:e.chapterId, question:e.question}))));
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }
  function sha256hex(message) {
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const bytes = [];
    for (let i = 0; i < message.length; i++) {
      const c = message.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | c >> 6, 0x80 | c & 63);
      else if (c >= 0xd800 && c <= 0xdbff) {
        const u = 0x10000 + ((c & 0x3ff) << 10) + (message.charCodeAt(++i) & 0x3ff);
        bytes.push(0xf0 | u >> 18, 0x80 | (u >> 12) & 63, 0x80 | (u >> 6) & 63, 0x80 | u & 63);
      } else bytes.push(0xe0 | c >> 12, 0x80 | (c >> 6) & 63, 0x80 | c & 63);
    }
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push((Math.floor(bitLen / Math.pow(2, i * 8))) & 0xff);
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a, h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);
    for (let i = 0; i < bytes.length; i += 64) {
      for (let t = 0; t < 16; t++) w[t] = (bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3];
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let t = 0; t < 64; t++) {
        const temp1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + w[t]) | 0;
        const temp2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0; h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7].map(x => ('00000000' + (x >>> 0).toString(16)).slice(-8)).join('');
  }
  function entriesSha(entries) {
    return sha256hex(JSON.stringify(canonical((entries || []).map(e => ({chapterId:e.chapterId, question:e.question})))));
  }
  function stamp(p) {
    const version = Number.isInteger(p.packageVersion) && p.packageVersion >= 1 ? p.packageVersion : 1;
    return {id:p.id, entries:p.entries, contentFingerprint: p.contentFingerprint || fingerprint(p.entries), packageVersion: version};
  }
  function questionCore(q) {
    const o = {};
    for (const k of Object.keys(q)) if (k !== 'imageAssetId' && k !== 'audioAssetId') o[k] = q[k];
    return o;
  }
  function assetIdField(q, slot) {
    if (!own(q, slot) || q[slot] == null || q[slot] === '') return null;
    if (typeof q[slot] !== 'string' || !HASH_RE.test(q[slot])) fail('Invalid ' + slot + '.');
    return q[slot];
  }
  function question(q) {
    const fields = ['id','kind','questionEn','questionVi','options','correct','status','explanationEn','explanationVi','table','imageAssetId','audioAssetId'];
    keys(q, fields, fields.filter(x => x !== 'table' && x !== 'imageAssetId' && x !== 'audioAssetId'));
    assetIdField(q, 'imageAssetId');
    assetIdField(q, 'audioAssetId');
    if (!id(q.id) || q.kind !== 'quiz' || q.status !== 'verified' || !text(q.questionEn) || ['questionVi','explanationEn','explanationVi'].some(k => typeof q[k] !== 'string') || ![q.explanationEn,q.explanationVi].some(text)) fail('Invalid question.');
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 4) fail('Invalid options.');
    const options = new Set();
    for (const o of q.options) {
      keys(o,['key','text'],['key','text']);
      if (!['A','B','C','D'].includes(o.key) || !text(o.text) || options.has(o.key)) fail('Invalid option.');
      options.add(o.key);
    }
    if (!options.has(q.correct)) fail('Invalid answer.');
    if (own(q,'table')) {
      keys(q.table,['caption','headers','rows'],['headers']);
      if (!Array.isArray(q.table.headers) || q.table.headers.some(x => typeof x !== 'string') || (own(q.table,'caption') && typeof q.table.caption !== 'string') || (own(q.table,'rows') && (!Array.isArray(q.table.rows) || q.table.rows.some(r => !Array.isArray(r) || r.some(x => typeof x !== 'string'))))) fail('Invalid table.');
    }
    return q;
  }
  function create(config) {
    if (!config || !config.storage || typeof config.storage.getItem !== 'function' || typeof config.storage.setItem !== 'function' || !Array.isArray(config.chapterIds) || !config.chapterIds.length || !Array.isArray(config.builtinIds) || !Array.isArray(config.progressIds)) fail('Complete storage and inventories required.');
    const inventory = a => { if (a.some(x => !id(x))) fail('Invalid inventory.'); return new Set(a.map(norm)); };
    const chapters = new Set(config.chapterIds), builtins = inventory(config.builtinIds), progress = inventory(config.progressIds), storage = config.storage;
    if (config.chapterIds.some(x => !id(x))) fail('Invalid inventory.');
    function manifestAsset(asset) {
      if (!object(asset) || own(asset,'url') || own(asset,'dataUri') || own(asset,'blob')) fail('Invalid asset manifest entry.');
      keys(asset, ['hash','kind','mimeType','size','filename'], ['hash','kind','mimeType','size']);
      if (!HASH_RE.test(asset.hash) || (asset.kind !== 'image' && asset.kind !== 'audio')) fail('Invalid asset manifest entry.');
      if (!ASSET_MIME[asset.mimeType] || ASSET_MIME[asset.mimeType] !== asset.kind) fail('Invalid asset MIME type.');
      if (!Number.isInteger(asset.size) || asset.size <= 0) fail('Invalid asset size.');
      return {hash:asset.hash, kind:asset.kind, mimeType:asset.mimeType, size:asset.size, filename: typeof asset.filename === 'string' ? asset.filename : 'untitled'};
    }
    function collectEntryAssets(entries, assets) {
      const byHash = new Map(assets.map(a => [a.hash, a]));
      const used = new Set();
      for (const e of entries) {
        const img = assetIdField(e.question, 'imageAssetId'), aud = assetIdField(e.question, 'audioAssetId');
        if (img) {
          const a = byHash.get(img);
          if (!a || a.kind !== 'image') fail('imageAssetId missing from manifest for ' + e.question.id + '.');
          used.add(img);
        }
        if (aud) {
          const a = byHash.get(aud);
          if (!a || a.kind !== 'audio') fail('audioAssetId missing from manifest for ' + e.question.id + '.');
          used.add(aud);
        }
      }
      for (const a of assets) if (!used.has(a.hash)) fail('Orphan asset in manifest: ' + a.hash);
      return assets;
    }
    function staging(input) {
      const p = jsonCopy(input);
      if (p.schema !== 'egl-dev-runtime-staging') fail('Invalid staging package.');
      if (p.schemaVersion === 2) {
        if (p.directlyLoadable !== false || typeof p.notice !== 'string' || !Array.isArray(p.entries) || !p.entries.length || p.entries.length > MAX_ITEMS || !Array.isArray(p.assets)) fail('Invalid staging package.');
        const hashes = new Set();
        const assets = p.assets.map(a => {
          const e = manifestAsset(a);
          if (hashes.has(e.hash)) fail('Duplicate asset hash in manifest: ' + e.hash);
          hashes.add(e.hash);
          return e;
        });
        const ids = new Set();
        const entries = p.entries.map(e => {
          keys(e,['chapterId','question','warnings'],['chapterId','question']);
          if (!id(e.chapterId) || !chapters.has(e.chapterId) || (own(e,'warnings') && (!Array.isArray(e.warnings) || e.warnings.some(x => typeof x !== 'string')))) fail('Invalid staging entry.');
          const q = question(e.question), n = norm(q.id);
          if (ids.has(n)) fail('Invalid appendix or duplicate ID.');
          ids.add(n);
          return {chapterId:e.chapterId, question:q};
        });
        collectEntryAssets(entries, assets);
        return {entries, packageSchemaVersion:2, assets};
      }
      keys(p,['schema','schemaVersion','directlyLoadable','notice','entries','sourceAppendix'],['schema','schemaVersion','directlyLoadable','notice','entries','sourceAppendix']);
      if (p.schemaVersion !== 1 || p.directlyLoadable !== false || typeof p.notice !== 'string' || !Array.isArray(p.entries) || !p.entries.length || p.entries.length > MAX_ITEMS || !Array.isArray(p.sourceAppendix) || p.sourceAppendix.length !== p.entries.length) fail('Invalid staging package.');
      const ids = new Set();
      const entries = p.entries.map((e,i) => {
        keys(e,['chapterId','question','warnings'],['chapterId','question','warnings']);
        if (!id(e.chapterId) || !chapters.has(e.chapterId) || !Array.isArray(e.warnings) || e.warnings.some(x => typeof x !== 'string')) fail('Invalid staging entry.');
        const q = question(e.question), n = norm(q.id), source = p.sourceAppendix[i];
        if (own(q,'imageAssetId') || own(q,'audioAssetId')) fail('Staging v1 must not gain v2 asset IDs.');
        if (!object(source) || source.id !== q.id || source.unitId !== e.chapterId || source.status !== 'ready' || ids.has(n)) fail('Invalid appendix or duplicate ID.');
        ids.add(n);
        return {chapterId:e.chapterId, question:q};
      });
      return {entries, packageSchemaVersion:1, assets:[]};
    }
    function entryCompatible(prior, next) {
      if (prior.chapterId !== next.chapterId) return false;
      return equal(questionCore(prior.question), questionCore(next.question));
    }
    function empty() { return {schema:'egl-phase4b-packages',version:1,revision:0,packages:[],registry:[]}; }
    function validate(s) {
      keys(s,['schema','version','revision','packages','registry','lastHistoryEventId'],['schema','version','packages','registry']);
      if (s.schema !== 'egl-phase4b-packages' || s.version !== 1 || !Array.isArray(s.packages) || !Array.isArray(s.registry) || s.packages.length > MAX_ITEMS || s.registry.length > MAX_ITEMS) fail('Invalid stored state.');
      if (s.revision !== undefined && (!Number.isInteger(s.revision) || s.revision < 0)) fail('Invalid stored revision.');
      if (own(s,'lastHistoryEventId') && !id(s.lastHistoryEventId)) fail('Invalid operation receipt.');
      const registry = new Map(), packages = new Set(), active = new Set();
      for (const r of s.registry) {
        keys(r,['id','packageId','retired','chapterId','question'],['id','packageId','retired']);
        if (!id(r.id) || !id(r.packageId) || typeof r.retired !== 'boolean' || registry.has(norm(r.id)) || builtins.has(norm(r.id))) fail('Invalid stored registry.');
        if (own(r,'question') || own(r,'chapterId')) {
          if (!id(r.chapterId) || !chapters.has(r.chapterId)) fail('Invalid stored projection.');
          question(r.question);
          if (r.question.id !== r.id) fail('Invalid stored projection.');
        }
        registry.set(norm(r.id),r);
      }
      for (const p of s.packages) {
        keys(p,['id','entries','contentFingerprint','packageVersion','packageSchemaVersion','assets'],['id','entries']);
        if (!id(p.id) || packages.has(norm(p.id)) || !Array.isArray(p.entries) || !p.entries.length) fail('Invalid stored package.');
        if (own(p,'packageVersion') && (!Number.isInteger(p.packageVersion) || p.packageVersion < 1)) fail('Invalid stored package version.');
        const schemaVer = own(p,'packageSchemaVersion') ? p.packageSchemaVersion : 1;
        if (schemaVer !== 1 && schemaVer !== 2) fail('Invalid stored package schema version.');
        packages.add(norm(p.id));
        const storedAssets = [];
        if (own(p,'assets')) {
          if (schemaVer !== 2 || !Array.isArray(p.assets)) fail('Invalid stored assets.');
          const hashes = new Set();
          for (const a of p.assets) {
            const m = manifestAsset(a);
            if (hashes.has(m.hash)) fail('Duplicate asset hash in manifest: ' + m.hash);
            hashes.add(m.hash);
            storedAssets.push(m);
          }
        } else if (schemaVer === 2) fail('Invalid stored assets.');
        for (const e of p.entries) {
          keys(e,['chapterId','question'],['chapterId','question']);
          if (!id(e.chapterId) || !chapters.has(e.chapterId)) fail('Invalid stored chapter.');
          question(e.question);
          if (schemaVer === 1 && (own(e.question,'imageAssetId') || own(e.question,'audioAssetId'))) fail('Staging v1 must not gain v2 asset IDs.');
          const n = norm(e.question.id), r = registry.get(n);
          if (!r || r.retired || r.id !== e.question.id || r.packageId !== p.id || active.has(n)) fail('Invalid stored ownership.');
          active.add(n);
        }
        if (schemaVer === 2) collectEntryAssets(p.entries, storedAssets);
        if (own(p,'contentFingerprint') && (typeof p.contentFingerprint !== 'string' || !/^[0-9a-f]{8}$/.test(p.contentFingerprint) || p.contentFingerprint !== fingerprint(p.entries))) fail('Invalid stored fingerprint.');
      }
      for (const [n,r] of registry) if (!r.retired && !active.has(n)) fail('Invalid stored active ID.');
      return s;
    }
    function snapshotEmpty() { return {schema:'egl-package-snapshots',version:1,snapshots:[]}; }
    function snapshotStore() {
      const raw=storage.getItem(SNAPSHOT_KEY); let store;
      try { store=raw===null?snapshotEmpty():jsonCopy(JSON.parse(raw)); } catch (_) { fail('Snapshot storage is unreadable; package mutation blocked.'); }
      keys(store,['schema','version','snapshots'],['schema','version','snapshots']);
      if(store.schema!=='egl-package-snapshots'||store.version!==1||!Array.isArray(store.snapshots)) fail('Invalid snapshot storage.');
      const ids=new Set();
      for(const snap of store.snapshots) {
        if(!object(snap)||!id(snap.snapshotId)||ids.has(snap.snapshotId)) fail('Invalid or duplicate snapshot ID.');
        ids.add(snap.snapshotId);
      }
      return {raw,store};
    }
    function validateSnapshot(snap, expectedPackageId) {
      const allowed=['snapshotId','packageId','createdAt','reason','packageVersion','storeRevision','fingerprint','courseId','chapterIds','questionCount','entries','provenance','contentSha256','assets','packageSchemaVersion'];
      const required=allowed.filter(k=>k!=='contentSha256' && k!=='assets' && k!=='packageSchemaVersion');
      keys(snap,allowed,required);
      if(!id(snap.snapshotId)||!id(snap.packageId)|| (expectedPackageId && snap.packageId!==expectedPackageId) || !['before-update','before-remove','before-restore'].includes(snap.reason) || !Number.isFinite(Date.parse(snap.createdAt)) || typeof snap.createdAt!=='string') fail('Invalid snapshot metadata or package ID mismatch.');
      if(!Number.isSafeInteger(snap.packageVersion)||snap.packageVersion<1||!Number.isSafeInteger(snap.storeRevision)||snap.storeRevision<0||typeof snap.courseId!=='string'||!id(snap.courseId)) fail('Invalid snapshot version or course.');
      if(!Array.isArray(snap.entries)||!snap.entries.length||snap.entries.length>MAX_ITEMS||snap.questionCount!==snap.entries.length) fail('Invalid snapshot question count.');
      const seen=new Set();
      for(const e of snap.entries) {
        keys(e,['chapterId','question'],['chapterId','question']);
        if(!id(e.chapterId)||!chapters.has(e.chapterId)) fail('Invalid snapshot chapter.');
        question(e.question); if(seen.has(norm(e.question.id))) fail('Duplicate snapshot question ID.'); seen.add(norm(e.question.id));
      }
      const chaptersInEntries=[...new Set(snap.entries.map(e=>e.chapterId))];
      if(!Array.isArray(snap.chapterIds)||!equal(snap.chapterIds,chaptersInEntries)) fail('Invalid snapshot chapter inventory.');
      if(typeof snap.fingerprint!=='string'||snap.fingerprint!==fingerprint(snap.entries)) fail('Snapshot fingerprint mismatch.');
      if(own(snap,'contentSha256') && (typeof snap.contentSha256!=='string' || !/^[0-9a-f]{64}$/.test(snap.contentSha256) || snap.contentSha256!==entriesSha(snap.entries))) fail('Snapshot SHA-256 mismatch.');
      keys(snap.provenance,['origin','trust'],['origin','trust']);
      if(snap.provenance.origin!=='package'||snap.provenance.trust!=='studio-ready') fail('Invalid snapshot provenance.');
      return snap;
    }
    function snapshotId(packageId, revision, reason, fp) {
      const source=packageId+'|'+revision+'|'+reason+'|'+fp; let h=2166136261;
      for(let i=0;i<source.length;i++){h^=source.charCodeAt(i);h=Math.imul(h,16777619);}
      return 'snap-'+('00000000'+(h>>>0).toString(16)).slice(-8)+'-'+revision;
    }
    function assertHistoryState(state) {
      const {h}=historyRead();
      resolveHistory(h,state);
    }
    function makeSnapshot(pack, revision, reason) {
      const storeState=snapshotStore();
      const fp=stamp(pack).contentFingerprint, sid=snapshotId(pack.id,revision,reason,fp);
      for(const existingSnapshot of storeState.store.snapshots) {
        try { validateSnapshot(existingSnapshot,existingSnapshot.packageId); }
        catch (err) {
          if (existingSnapshot.snapshotId === sid) fail('Snapshot ID collision; package mutation blocked.');
        }
      }
      const existing=storeState.store.snapshots.find(x=>x.snapshotId===sid);
      const snap={snapshotId:sid,packageId:pack.id,createdAt:new Date().toISOString(),reason,packageVersion:stamp(pack).packageVersion,storeRevision:revision,fingerprint:fp,courseId:config.courseId||'microeconomics',chapterIds:[...new Set(pack.entries.map(e=>e.chapterId))],questionCount:pack.entries.length,entries:jsonCopy(pack.entries),provenance:{origin:'package',trust:'studio-ready'}};
      if ((pack.packageSchemaVersion||1)===2) {
        snap.packageSchemaVersion=2;
        snap.assets=jsonCopy(pack.assets||[]);
      }
      if(existing) {
        const comparable=x=>({snapshotId:x.snapshotId,packageId:x.packageId,reason:x.reason,packageVersion:x.packageVersion,storeRevision:x.storeRevision,fingerprint:x.fingerprint,courseId:x.courseId,chapterIds:x.chapterIds,questionCount:x.questionCount,entries:x.entries,provenance:x.provenance});
        if(!equal(comparable(existing),comparable(snap))) fail('Snapshot ID collision; package mutation blocked.');
        if(own(existing,'contentSha256') && existing.contentSha256!==entriesSha(existing.entries)) fail('Snapshot SHA-256 mismatch.');
        validateSnapshot(existing,pack.id); return existing;
      }
      const retained=storeState.store.snapshots.filter(x=>x.packageId===pack.id).length;
      if(retained>=MAX_SNAPSHOTS_PER_PACKAGE) fail('Snapshot retention limit reached; update/remove/restore blocked. No snapshots were deleted.');
      snap.contentSha256=entriesSha(snap.entries);
      validateSnapshot(snap,pack.id);
      storeState.store.snapshots.push(snap);
      const raw=JSON.stringify(jsonCopy(storeState.store));
      if(raw.length>MAX_BYTES) fail('Snapshot storage quota exceeded; package mutation blocked.');
      if(storage.getItem(SNAPSHOT_KEY)!==storeState.raw) fail('Snapshot storage changed concurrently.');
      storage.setItem(SNAPSHOT_KEY,raw);
      return snap;
    }
    function inspectSnapshots(packageId) {
      const {store}=snapshotStore();
      return jsonCopy(store.snapshots.filter(s=>!packageId||s.packageId===packageId).map(s=>{
        try {
          validateSnapshot(s,packageId||s.packageId);
          const current=read().state.packages.find(p=>p.id===s.packageId);
          const rec=snapshotCommitMatch(s);
          return {...s,valid:true,orphan:!rec.matched,orphanReason:rec.matched?null:rec.reason,comparison:current?{installed:true,sameFingerprint:stamp(current).contentFingerprint===s.fingerprint,packageVersion:stamp(current).packageVersion}: {installed:false,sameFingerprint:false,packageVersion:null}};
        } catch(err) { return {snapshotId:s.snapshotId,packageId:s.packageId,createdAt:s.createdAt,reason:s.reason,valid:false,orphan:false,error:err.message}; }
      }).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))));
    }
    function read() {
      const raw = storage.getItem(KEY);
      if (raw === null) return {raw,state:empty()};
      if (typeof raw !== 'string' || raw.length > MAX_BYTES) fail('Invalid stored content.');
      let state; try { state = JSON.parse(raw); } catch (_) { fail('Invalid stored content.'); }
      return {raw,state:validate(jsonCopy(state))};
    }
    // History contains metadata only. A receipt in the package write proves a pending
    // event committed; revisions/fingerprints alone are not proof of a transaction.
    function historyRead() {
      const raw = storage.getItem(HISTORY_KEY);
      let h;
      try { h = raw === null ? {schema:'egl-package-history',version:1,events:[],pending:null} : jsonCopy(JSON.parse(raw)); }
      catch (_) { fail('History storage is unreadable; package writes blocked.'); }
      keys(h,['schema','version','events','pending'],['schema','version','events','pending']);
      if (h.schema !== 'egl-package-history' || h.version !== 1 || !Array.isArray(h.events)) fail('Invalid history storage.');
      const seen = new Set();
      const fields = ['eventId','packageId','action','timestamp','packageVersionBefore','packageVersionAfter','storeRevisionBefore','storeRevisionAfter','contentFingerprintBefore','contentFingerprintAfter','courseId','chapterIds','questionCountBefore','questionCountAfter','addedQuestionIds','removedQuestionIds','modifiedQuestionIds','unchangedQuestionCount'];
      function event(e) {
        keys(e,fields,fields);
        if (!id(e.eventId) || seen.has(e.eventId) || !id(e.packageId) || !['install','update','remove','restore'].includes(e.action) || typeof e.timestamp !== 'string' || !Number.isFinite(Date.parse(e.timestamp)) || !id(e.courseId)) fail('Invalid history event.');
        seen.add(e.eventId);
        for (const k of ['chapterIds','addedQuestionIds','removedQuestionIds','modifiedQuestionIds']) if (!Array.isArray(e[k]) || e[k].some(x => !id(x)) || new Set(e[k]).size !== e[k].length) fail('Invalid history IDs.');
        for (const k of ['questionCountBefore','questionCountAfter','unchangedQuestionCount','storeRevisionBefore','storeRevisionAfter']) if (!Number.isSafeInteger(e[k]) || e[k] < 0) fail('Invalid history count.');
        if (e.storeRevisionAfter !== e.storeRevisionBefore + 1) fail('Invalid history revision.');
        for (const k of ['packageVersionBefore','packageVersionAfter']) if (e[k] !== null && (!Number.isSafeInteger(e[k]) || e[k] < 1)) fail('Invalid history version.');
        for (const k of ['contentFingerprintBefore','contentFingerprintAfter']) if (e[k] !== null && (typeof e[k] !== 'string' || !/^[0-9a-f]{8}$/.test(e[k]))) fail('Invalid history fingerprint.');
      }
      h.events.forEach(event);
      if (h.pending !== null) {
        keys(h.pending,['event','beforeReceipt'],['event','beforeReceipt']);
        event(h.pending.event);
        if (h.pending.beforeReceipt !== null && !id(h.pending.beforeReceipt)) fail('Invalid history journal.');
      }
      return {raw,h};
    }
    function historyWrite(previous, h) {
      const raw = JSON.stringify(jsonCopy(h));
      if (raw.length > MAX_BYTES) fail('History quota exceeded; no history is pruned.');
      if (storage.getItem(HISTORY_KEY) !== previous) fail('History changed concurrently.');
      storage.setItem(HISTORY_KEY,raw);
      return raw;
    }
    function resolveHistory(h, state) {
      if (!h.pending) return;
      const p = h.pending, e = p.event, receipt = state.lastHistoryEventId || null, revision = state.revision || 0;
      if (receipt === e.eventId && revision === e.storeRevisionAfter) h.events.push(e);
      else if (receipt !== p.beforeReceipt || revision !== e.storeRevisionBefore) fail('Unresolved history conflict; package writes blocked.');
      // Otherwise the package write never happened. Do not manufacture success.
      h.pending = null;
    }
    function snapshotCommitMatch(snap) {
      const action = {'before-update':'update','before-remove':'remove','before-restore':'restore'}[snap.reason];
      if (!action) return {matched:false, reason:'Unknown snapshot reason; not treated as a committed operation.'};
      const {h} = historyRead();
      try { resolveHistory(h, read().state); } catch (_) { /* report against durable events only */ }
      const matched = h.events.some(e => e.packageId === snap.packageId && e.action === action && e.storeRevisionBefore === snap.storeRevision);
      return {matched, reason: matched ? null : 'Snapshot has no matching committed ' + action + ' at storeRevision ' + snap.storeRevision};
    }
    function historySnapshot() {
      const {h} = historyRead();
      const pending = h.pending !== null;
      resolveHistory(h, read().state);
      return jsonCopy({events:h.events.sort((a,b) => b.storeRevisionAfter-a.storeRevisionAfter),pending});
    }
    function reconcileHistory() {
      const {raw,h} = historyRead();
      if (h.pending === null) return {status:'already-clean', pending:false};
      resolveHistory(h, read().state);
      historyWrite(raw, h);
      return {status:'reconciled', pending:h.pending !== null, eventCount:h.events.length};
    }
    function recovery() {
      const state = read().state;
      const {h} = historyRead();
      let historyConflict = null;
      try { resolveHistory(jsonCopy(h), state); } catch (err) { historyConflict = err.message; }
      const {store} = snapshotStore();
      const snapshots = store.snapshots.map(s => {
        let valid = true, error = null;
        try { validateSnapshot(s, s.packageId); } catch (err) { valid = false; error = err.message; }
        const rec = valid ? snapshotCommitMatch(s) : {matched:true, reason:null};
        return {snapshotId:s.snapshotId, packageId:s.packageId, reason:s.reason, storeRevision:s.storeRevision, valid, error, orphan:valid && !rec.matched, orphanReason:valid && !rec.matched ? rec.reason : null};
      });
      return jsonCopy({
        pendingHistory: h.pending !== null,
        pendingEventId: h.pending && h.pending.event ? h.pending.event.eventId : null,
        historyConflict,
        revision: Number.isInteger(state.revision) ? state.revision : 0,
        snapshots
      });
    }
    function commit(previous, state, packageId, action) {
      const before = previous === null ? empty() : JSON.parse(previous);
      state.revision = (Number.isInteger(state.revision) ? state.revision : 0) + 1;
      validate(state);
      if (storage.getItem(KEY) !== previous) fail('Storage changed concurrently.');
      const snapshot = historyRead(), h = snapshot.h;
      resolveHistory(h,before);
      const old = before.packages.find(p => p.id === packageId), next = state.packages.find(p => p.id === packageId);
      const oldEntries = old ? old.entries : [], nextEntries = next ? next.entries : [];
      const oldMap = new Map(oldEntries.map(e => [e.question.id,e])), nextMap = new Map(nextEntries.map(e => [e.question.id,e]));
      const token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      const e = {
        eventId:'pkg-' + token, packageId, action, timestamp:new Date().toISOString(),
        packageVersionBefore:old ? stamp(old).packageVersion : null, packageVersionAfter:next ? stamp(next).packageVersion : null,
        storeRevisionBefore:before.revision || 0, storeRevisionAfter:state.revision,
        contentFingerprintBefore:old ? stamp(old).contentFingerprint : null, contentFingerprintAfter:next ? stamp(next).contentFingerprint : null,
        courseId:config.courseId || 'microeconomics', chapterIds:[...new Set([...oldEntries,...nextEntries].map(e => e.chapterId))],
        questionCountBefore:oldEntries.length, questionCountAfter:nextEntries.length,
        addedQuestionIds:[...nextMap.keys()].filter(k => !oldMap.has(k)), removedQuestionIds:[...oldMap.keys()].filter(k => !nextMap.has(k)),
        modifiedQuestionIds:[...nextMap.keys()].filter(k => oldMap.has(k) && !equal(oldMap.get(k),nextMap.get(k))),
        unchangedQuestionCount:[...nextMap.keys()].filter(k => oldMap.has(k) && equal(oldMap.get(k),nextMap.get(k))).length
      };
      state.lastHistoryEventId = e.eventId;
      const raw = JSON.stringify(state);
      if (raw.length > MAX_BYTES || state.registry.length > MAX_ITEMS) fail('Storage quota exceeded.');
      h.pending = {event:e,beforeReceipt:before.lastHistoryEventId || null};
      const journalRaw = historyWrite(snapshot.raw,h); // prepare BEFORE touching packages
      if (storage.getItem(KEY) !== previous) fail('Storage changed concurrently.');
      storage.setItem(KEY,raw); // single package write includes the receipt
      h.events.push(e); h.pending = null;
      // A finalization error cannot turn an already committed operation into failure.
      // The durable journal + receipt are reconciled on the next mutation/read projection.
      try { historyWrite(journalRaw,h); } catch (_) { /* pending remains durable */ }
    }
    function remember(r, e, packageId) {
      r.id = e.question.id; r.packageId = packageId; r.retired = false; r.chapterId = e.chapterId; r.question = jsonCopy(e.question);
    }
    function put(packageId, input, update) {
      if (!id(packageId)) fail('Explicit package ID required.');
      const staged = staging(input), entries = staged.entries, current = read(), state = current.state;
      const existing = state.packages.find(p => p.id === packageId);
      const previousPack = existing ? jsonCopy(existing) : null;
      const retired = !existing && state.registry.some(r => r.packageId === packageId);
      if (update ? !existing : existing) fail(update ? 'Package not found.' : 'Package already exists.');
      if (!update && retired) {
        for (const e of entries) {
          const r = state.registry.find(x => norm(x.id) === norm(e.question.id));
          if (!r || r.packageId !== packageId || !own(r,'question') || !equal({chapterId:r.chapterId,question:r.question}, e)) fail('Cannot restore a retired package whose content changed or lacks a stored projection.');
        }
      } else if (!update && state.registry.some(r => norm(r.packageId) === norm(packageId))) fail('Package identity is retired.');
      const old = new Map((existing ? existing.entries : []).map(e => [norm(e.question.id),e]));
      const next = new Set();
      for (const e of entries) {
        const n = norm(e.question.id), r = state.registry.find(x => norm(x.id) === n), prior = old.get(n);
        if (builtins.has(n)) fail('Built-in ID collision.');
        if (r) {
          if (r.packageId !== packageId) fail('ID already used or substantive content changed.');
          if (retired) { /* restore compares stored projection above */ }
          else if (!prior || r.retired || !entryCompatible(prior,e)) fail('ID already used or substantive content changed.');
        } else if (progress.has(n)) fail('Progress ID collision.');
        next.add(n);
      }
      const nextFp = fingerprint(entries);
      if (existing) {
        for (const e of existing.entries) if (!next.has(norm(e.question.id))) {
          const r = state.registry.find(x => norm(x.id) === norm(e.question.id));
          r.retired = true; if (own(r,'question')) r.question = jsonCopy(e.question); r.chapterId = e.chapterId;
        }
        const prevVer = Number.isInteger(existing.packageVersion) ? existing.packageVersion : 1;
        const prevFp = existing.contentFingerprint || fingerprint(existing.entries);
        existing.entries = entries;
        existing.contentFingerprint = nextFp;
        existing.packageVersion = prevFp === nextFp ? prevVer : prevVer + 1;
        existing.packageSchemaVersion = staged.packageSchemaVersion;
        if (staged.packageSchemaVersion === 2) existing.assets = jsonCopy(staged.assets);
        else { if (own(existing,'assets')) delete existing.assets; existing.packageSchemaVersion = 1; }
      } else {
        const rec = {id:packageId,entries,contentFingerprint:nextFp,packageVersion:1,packageSchemaVersion:staged.packageSchemaVersion};
        if (staged.packageSchemaVersion === 2) rec.assets = jsonCopy(staged.assets);
        state.packages.push(rec);
      }
      for (const e of entries) {
        const n = norm(e.question.id), r = state.registry.find(x => norm(x.id) === n);
        if (r) remember(r,e,packageId);
        else state.registry.push({id:e.question.id,packageId,retired:false,chapterId:e.chapterId,question:jsonCopy(e.question)});
      }
      if(previousPack && !equal(previousPack.entries,entries)) { assertHistoryState(current.state); makeSnapshot(previousPack,current.state.revision||0,'before-update'); }
      commit(current.raw,state,packageId,update ? 'update' : 'install');
      return jsonCopy(entries);
    }
    function comparePackage(packageId, input) {
      if (!id(packageId)) fail('Explicit package ID required.');
      const incoming = staging(input).entries, current = read(), existing = current.state.packages.find(p => p.id === packageId);
      if (!existing) fail('Package not found.');
      const oldMap = new Map(existing.entries.map(e => [norm(e.question.id), e]));
      const newMap = new Map(incoming.map(e => [norm(e.question.id), e]));
      const added = [], removed = [], modified = [], unchanged = [];
      for (const [n, e] of newMap) {
        const prior = oldMap.get(n);
        if (!prior) added.push(e.question.id);
        else if (equal(prior, e)) unchanged.push(e.question.id);
        else modified.push(e.question.id);
      }
      for (const [n, e] of oldMap) if (!newMap.has(n)) removed.push(e.question.id);
      const marked = stamp(existing);
      return jsonCopy({
        packageId,
        packageVersion: marked.packageVersion,
        currentFingerprint: marked.contentFingerprint,
        incomingFingerprint: fingerprint(incoming),
        added, removed, modified, unchanged,
        incoming: incoming.map(e => ({id:e.question.id, chapterId:e.chapterId}))
      });
    }
    function readMasteryKeys() {
      const raw = storage.getItem('egl_user_progress');
      if (raw === null) return new Set();
      let progress;
      try { progress = jsonCopy(JSON.parse(raw)); } catch (_) { fail('Progress storage is unreadable; restore blocked.'); }
      if (!object(progress) || !object(progress.masteryMap)) fail('Progress storage is unreadable; restore blocked.');
      return new Set(Object.keys(progress.masteryMap).map(k => { if (typeof k !== 'string' || !k) fail('Progress storage is unreadable; restore blocked.'); return norm(k); }));
    }
    function loadValidatedSnapshots() {
      const storeState = snapshotStore();
      for (const existingSnapshot of storeState.store.snapshots) validateSnapshot(existingSnapshot, existingSnapshot.packageId);
      return storeState;
    }
    function highestProven(state, packageId) {
      const versions = [];
      const pack = state.packages.find(p => p.id === packageId);
      if (pack) versions.push(stamp(pack).packageVersion);
      const {h} = historyRead();
      resolveHistory(h, state);
      for (const e of h.events) {
        if (e.packageId !== packageId) continue;
        if (e.packageVersionBefore !== null) versions.push(e.packageVersionBefore);
        if (e.packageVersionAfter !== null) versions.push(e.packageVersionAfter);
      }
      for (const snap of snapshotStore().store.snapshots) {
        if (snap.packageId !== packageId) continue;
        try { validateSnapshot(snap, packageId); versions.push(snap.packageVersion); } catch (_) { /* invalid snapshots do not contribute provenance */ }
      }
      return versions.length ? Math.max(...versions) : 0;
    }
    function projectionEntries(state, packageId, installed) {
      if (installed) return installed.entries;
      return state.registry.filter(r => r.packageId === packageId && own(r, 'question')).map(r => ({chapterId:r.chapterId, question:r.question}));
    }
    function restoreDiff(state, packageId, entries) {
      const installed = state.packages.find(p => p.id === packageId);
      const oldMap = new Map(projectionEntries(state, packageId, installed).map(e => [norm(e.question.id), e]));
      const newMap = new Map(entries.map(e => [norm(e.question.id), e]));
      const added = [], removed = [], modified = [], unchanged = [];
      for (const [n, e] of newMap) {
        const prior = oldMap.get(n);
        if (!prior) added.push(e.question.id);
        else if (equal(prior, e)) unchanged.push(e.question.id);
        else modified.push(e.question.id);
      }
      for (const [n, e] of oldMap) if (!newMap.has(n)) removed.push(e.question.id);
      return {installed, added, removed, modified, unchanged};
    }
    function previewRestore(packageId, snapshotId) {
      if (!id(packageId) || !id(snapshotId)) fail('Explicit package ID and snapshot ID required.');
      const current = read(), state = current.state;
      assertHistoryState(state);
      const snap = snapshotStore().store.snapshots.find(s => s.snapshotId === snapshotId);
      if (!snap) fail('Snapshot not found.');
      validateSnapshot(snap, packageId);
      const entries = jsonCopy(snap.entries);
      const diff = restoreDiff(state, packageId, entries);
      const revision = Number.isInteger(state.revision) ? state.revision : 0;
      const currentFingerprint = diff.installed ? stamp(diff.installed).contentFingerprint : null;
      const currentVersion = diff.installed ? stamp(diff.installed).packageVersion : null;
      const already = !!(diff.installed && equal(diff.installed.entries, entries));
      const mastery = readMasteryKeys();
      const masteryBlocked = already ? [] : [...diff.modified, ...diff.added].filter(qid => mastery.has(norm(qid)));
      return jsonCopy({
        packageId, snapshotId, alreadyCurrent: already,
        snapshotFingerprint: snap.fingerprint, currentFingerprint,
        currentPackageVersion: currentVersion, resultPackageVersion: already ? currentVersion : highestProven(state, packageId) + 1,
        currentRevision: revision, resultRevision: already ? revision : revision + 1,
        added: diff.added, removed: diff.removed, modified: diff.modified, unchanged: diff.unchanged,
        masteryBlocked,
        questionCount: entries.length, ids: entries.map(e => e.question.id)
      });
    }
    function restorePackage(packageId, snapshotId) {
      if (!id(packageId) || !id(snapshotId)) fail('Explicit package ID and snapshot ID required.');
      const current = read(), state = current.state;
      assertHistoryState(state);
      const snap = snapshotStore().store.snapshots.find(s => s.snapshotId === snapshotId);
      if (!snap) fail('Snapshot not found.');
      validateSnapshot(snap, packageId);
      readMasteryKeys();
      const entries = jsonCopy(snap.entries);
      const existing = state.packages.find(p => p.id === packageId);
      if (existing && equal(existing.entries, entries)) {
        return {status:'already-current', packageId, revision: Number.isInteger(state.revision) ? state.revision : 0, fingerprint: stamp(existing).contentFingerprint};
      }
      const mastery = readMasteryKeys();
      const diff = restoreDiff(state, packageId, entries);
      const blocked = [...diff.modified, ...diff.added].filter(qid => mastery.has(norm(qid)));
      if (blocked.length) fail('Restore blocked by mastery on changed question IDs: ' + blocked.join(', '));
      const next = new Set();
      for (const e of entries) {
        const n = norm(e.question.id), r = state.registry.find(x => norm(x.id) === n);
        if (builtins.has(n)) fail('Built-in ID collision.');
        if (r && r.packageId !== packageId) fail('ID belongs to another package.');
        if (r && r.packageId === packageId && !r.retired && !existing) fail('ID is active in another package.');
        next.add(n);
      }
      const activeOther = state.packages.some(p => p.id !== packageId && p.entries.some(e => next.has(norm(e.question.id))));
      if (activeOther) fail('ID is active in another package.');
      if (existing) {
        assertHistoryState(current.state);
        makeSnapshot(existing, current.state.revision || 0, 'before-restore');
      }
      const nextVer = highestProven(state, packageId) + 1;
      const snapSchema = snap.packageSchemaVersion === 2 ? 2 : 1;
      const snapAssets = snapSchema === 2 ? jsonCopy(snap.assets || []) : [];
      if (existing) {
        for (const e of existing.entries) if (!next.has(norm(e.question.id))) {
          const r = state.registry.find(x => norm(x.id) === norm(e.question.id));
          r.retired = true; if (own(r, 'question')) r.question = jsonCopy(e.question); r.chapterId = e.chapterId;
        }
        existing.entries = entries;
        existing.contentFingerprint = fingerprint(entries);
        existing.packageVersion = nextVer;
        existing.packageSchemaVersion = snapSchema;
        if (snapSchema === 2) existing.assets = snapAssets;
        else if (own(existing,'assets')) delete existing.assets;
      } else {
        const rec = {id:packageId, entries, contentFingerprint:fingerprint(entries), packageVersion:nextVer, packageSchemaVersion:snapSchema};
        if (snapSchema === 2) rec.assets = snapAssets;
        state.packages.push(rec);
      }
      for (const e of entries) {
        const n = norm(e.question.id), r = state.registry.find(x => norm(x.id) === n);
        if (r) remember(r, e, packageId);
        else state.registry.push({id:e.question.id, packageId, retired:false, chapterId:e.chapterId, question:jsonCopy(e.question)});
      }
      commit(current.raw, state, packageId, 'restore');
      return {status:'restored', packageId, revision:state.revision, fingerprint:fingerprint(entries), packageVersion:nextVer};
    }
    function hashesOfEntries(entries) {
      const s = new Set();
      for (const e of entries || []) {
        const img = e.question && e.question.imageAssetId, aud = e.question && e.question.audioAssetId;
        if (img) s.add(img);
        if (aud) s.add(aud);
      }
      return [...s].sort();
    }
    function txChecksum(doc) {
      const copy = jsonCopy(doc);
      delete copy.checksum;
      return sha256hex(JSON.stringify(canonical(copy)));
    }
    function txRead() {
      const raw = storage.getItem(TX_KEY);
      if (raw === null) return {raw:null, tx:null};
      let tx;
      try { tx = jsonCopy(JSON.parse(raw)); } catch (_) { fail('Package transaction journal is unreadable; package writes blocked.'); }
      keys(tx, ['schema','journalVersion','txId','operation','packageId','expectedRevision','storeRevisionBefore','oldHashes','newHashes','snapshotId','phase','createdAt','lastError','checksum'], ['schema','journalVersion','txId','operation','packageId','expectedRevision','oldHashes','newHashes','phase','createdAt','checksum']);
      if (tx.schema !== 'egl-phase5d4-pkg-tx' || tx.journalVersion !== 1) fail('Invalid package transaction journal.');
      if (tx.checksum !== txChecksum(tx)) fail('Package transaction journal checksum mismatch.');
      return {raw, tx};
    }
    function txWrite(doc) {
      const body = jsonCopy(doc);
      body.checksum = txChecksum(body);
      const raw = JSON.stringify(body);
      if (raw.length > MAX_BYTES) fail('Transaction journal quota exceeded.');
      storage.setItem(TX_KEY, raw);
      return body;
    }
    function txClear() {
      const empty = {schema:'egl-phase5d4-pkg-tx', journalVersion:1, txId:'cleared', operation:'none', packageId:'none', expectedRevision:0, oldHashes:[], newHashes:[], phase:'complete', createdAt:new Date().toISOString(), lastError:null, snapshotId:null, storeRevisionBefore:0};
      empty.checksum = txChecksum(empty);
      storage.setItem(TX_KEY, JSON.stringify(empty));
    }
    function pas() {
      return config.packageAssetStore || null;
    }
    async function verifyExisting(hashes) {
      if (!hashes.length) return;
      const store = pas();
      if (!store || typeof store.getRecord !== 'function') fail('Package Asset Store is unavailable.');
      for (const h of hashes) {
        const rec = await store.getRecord(h);
        if (!rec) fail('Package asset missing from store: ' + h);
        if (typeof store.verify === 'function') {
          const checked = await store.verify(h);
          if (!checked || checked.ok !== true) fail('Package asset failed integrity check: ' + h);
        }
      }
    }
    async function addRefs(kind, hashes, refId) {
      const store = pas();
      if (!hashes.length) return;
      if (!store) fail('Package Asset Store is unavailable.');
      const add = kind === 'snapshot' ? store.addSnapshotRef : store.addPackageRef;
      for (const h of hashes) await add.call(store, h, refId);
    }
    async function removePackageRefs(hashes, packageId) {
      const store = pas();
      if (!store || !hashes.length) return;
      for (const h of hashes) await store.removePackageRef(h, packageId);
    }
    async function runV2Write(action, packageId, input, expectedRevision) {
      const blobs = input && input._assetBlobs;
      const stripped = {};
      if (input) for (const k of Object.keys(input)) if (k !== '_assetBlobs') stripped[k] = input[k];
      const payload = jsonCopy(stripped);
      const staged = staging(payload);
      const newHashes = staged.assets.map(a => a.hash);
      const current = read();
      if ((Number.isInteger(current.state.revision) ? current.state.revision : 0) !== expectedRevision) fail('Package state changed; preview again before retrying.');
      const existing = current.state.packages.find(p => p.id === packageId);
      const oldHashes = existing ? hashesOfEntries(existing.entries) : [];
      const token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      const journal = {
        schema:'egl-phase5d4-pkg-tx', journalVersion:1, txId:'tx-'+token, operation:action, packageId,
        expectedRevision, storeRevisionBefore: current.state.revision || 0,
        oldHashes, newHashes, snapshotId:null, phase:'prepared', createdAt:new Date().toISOString(), lastError:null
      };
      txWrite(journal);
      const store = pas();
      if (newHashes.length && !store) fail('Package Asset Store is unavailable.');
      if (blobs) {
        for (const a of staged.assets) {
          const blob = blobs[a.hash];
          if (!blob) fail('ZIP/bundle missing asset bytes for ' + a.hash);
          await store.putBlob({blob, kind:a.kind, mimeType:a.mimeType, filename:a.filename, expectedHash:a.hash});
        }
      } else await verifyExisting(newHashes);
      journal.phase = 'blobs-ready';
      txWrite(journal);
      if (action === 'update' && existing) {
        assertHistoryState(current.state);
        const snap = makeSnapshot(existing, current.state.revision || 0, 'before-update');
        journal.snapshotId = snap.snapshotId;
        journal.phase = 'snapshot-written';
        txWrite(journal);
        await addRefs('snapshot', oldHashes, snap.snapshotId);
      }
      const entries = put(packageId, payload, action === 'update');
      journal.phase = 'package-committed';
      txWrite(journal);
      await addRefs('package', newHashes, packageId);
      const drop = oldHashes.filter(h => newHashes.indexOf(h) < 0);
      await removePackageRefs(drop, packageId);
      journal.phase = 'refs-synced';
      txWrite(journal);
      journal.phase = 'complete';
      txWrite(journal);
      txClear();
      return entries;
    }
    async function runV2Remove(packageId, expectedRevision) {
      const current = read();
      if ((Number.isInteger(current.state.revision) ? current.state.revision : 0) !== expectedRevision) fail('Package state changed; preview again before retrying.');
      const existing = current.state.packages.find(p => p.id === packageId);
      if (!existing) fail('Package not found.');
      const oldHashes = hashesOfEntries(existing.entries);
      const token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      const journal = {
        schema:'egl-phase5d4-pkg-tx', journalVersion:1, txId:'tx-'+token, operation:'remove', packageId,
        expectedRevision, storeRevisionBefore: current.state.revision || 0,
        oldHashes, newHashes:[], snapshotId:null, phase:'prepared', createdAt:new Date().toISOString(), lastError:null
      };
      txWrite(journal);
      assertHistoryState(current.state);
      const snap = makeSnapshot(existing, current.state.revision || 0, 'before-remove');
      journal.snapshotId = snap.snapshotId;
      journal.phase = 'snapshot-written';
      txWrite(journal);
      await addRefs('snapshot', oldHashes, snap.snapshotId);
      api.removePackage(packageId);
      journal.phase = 'package-committed';
      txWrite(journal);
      await removePackageRefs(oldHashes, packageId);
      journal.phase = 'refs-synced';
      txWrite(journal);
      journal.phase = 'complete';
      txWrite(journal);
      txClear();
    }
    async function runV2Restore(packageId, snapshotId, expectedRevision) {
      const current = read();
      if ((Number.isInteger(current.state.revision) ? current.state.revision : 0) !== expectedRevision) fail('Package state changed; preview again before retrying.');
      const snap = snapshotStore().store.snapshots.find(s => s.snapshotId === snapshotId);
      if (!snap) fail('Snapshot not found.');
      validateSnapshot(snap, packageId);
      const existing = current.state.packages.find(p => p.id === packageId);
      const oldHashes = existing ? hashesOfEntries(existing.entries) : hashesOfEntries(current.state.registry.filter(r => r.packageId === packageId && own(r,'question')).map(r => ({chapterId:r.chapterId, question:r.question})));
      const newHashes = hashesOfEntries(snap.entries);
      if (!newHashes.length && !oldHashes.length) return restorePackage(packageId, snapshotId);
      if (existing && equal(existing.entries, snap.entries)) return restorePackage(packageId, snapshotId);
      const token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      const journal = {
        schema:'egl-phase5d4-pkg-tx', journalVersion:1, txId:'tx-'+token, operation:'restore', packageId,
        expectedRevision, storeRevisionBefore: current.state.revision || 0,
        oldHashes, newHashes, snapshotId, phase:'prepared', createdAt:new Date().toISOString(), lastError:null
      };
      txWrite(journal);
      if (newHashes.length) await verifyExisting(newHashes);
      journal.phase = 'blobs-ready';
      txWrite(journal);
      await addRefs('package', newHashes, packageId);
      journal.phase = 'new-refs-added';
      txWrite(journal);
      const result = restorePackage(packageId, snapshotId);
      journal.phase = 'package-committed';
      txWrite(journal);
      const drop = oldHashes.filter(h => newHashes.indexOf(h) < 0);
      await removePackageRefs(drop, packageId);
      journal.phase = 'refs-synced';
      txWrite(journal);
      journal.phase = 'complete';
      txWrite(journal);
      txClear();
      return result;
    }
    async function recoverOpenTx() {
      const {tx} = txRead();
      if (!tx || tx.phase === 'complete' || tx.operation === 'none') return {status:'already-clean', pending:false};
      const pack = read().state.packages.find(p => p.id === tx.packageId);
      const committed = tx.phase === 'package-committed' || tx.phase === 'refs-synced';
      if (tx.phase === 'prepared' || tx.phase === 'blobs-ready' || tx.phase === 'snapshot-written' || tx.phase === 'new-refs-added') {
        if (pack && tx.operation !== 'remove' && (read().state.revision || 0) === tx.storeRevisionBefore) {
          return {status:'recovery-required', phase:tx.phase, txId:tx.txId, message:'Install/update did not commit; retry the original file. Journal was kept.'};
        }
        if (tx.operation === 'remove' && pack) {
          return {status:'recovery-required', phase:tx.phase, txId:tx.txId, message:'Remove did not commit; retry remove. Journal was kept.'};
        }
      }
      if (tx.operation === 'remove' && !pack) {
        await removePackageRefs(tx.oldHashes, tx.packageId);
        tx.phase = 'complete';
        txWrite(tx);
        txClear();
        return {status:'recovered', operation:'remove', packageId:tx.packageId};
      }
      if ((tx.operation === 'install' || tx.operation === 'update' || tx.operation === 'restore') && pack) {
        await addRefs('package', tx.newHashes, tx.packageId);
        const drop = (tx.oldHashes || []).filter(h => tx.newHashes.indexOf(h) < 0);
        await removePackageRefs(drop, tx.packageId);
        if (tx.snapshotId && tx.operation !== 'restore') await addRefs('snapshot', tx.oldHashes, tx.snapshotId);
        tx.phase = 'complete';
        txWrite(tx);
        txClear();
        return {status:'recovered', operation:tx.operation, packageId:tx.packageId};
      }
      return {status:'recovery-required', phase:tx.phase, txId:tx.txId, message:'Package transaction journal is ambiguous; it was not deleted.'};
    }
    const api = {
      history() { return historySnapshot(); },
      reconcileHistory() { return reconcileHistory(); },
      recovery() {
        const base = recovery();
        let tx = null, txError = null;
        try { tx = txRead().tx; } catch (err) { txError = err.message; }
        base.packageTx = tx && tx.phase !== 'complete' && tx.operation !== 'none' ? {txId:tx.txId, phase:tx.phase, operation:tx.operation, packageId:tx.packageId} : null;
        base.packageTxError = txError;
        return base;
      },
      recoverPackageTx() { return recoverOpenTx(); },
      snapshots(packageId) { return inspectSnapshots(packageId); },
      validateSnapshot(snapshotIdValue, expectedPackageId) {
        const snapshot=snapshotStore().store.snapshots.find(s=>s.snapshotId===snapshotIdValue);
        if(!snapshot) fail('Snapshot not found.');
        try { validateSnapshot(snapshot,expectedPackageId || snapshot.packageId); return {valid:true,snapshotId:snapshot.snapshotId,packageId:snapshot.packageId}; } catch(err) { return {valid:false,snapshotId:snapshot.snapshotId,packageId:snapshot.packageId,error:err.message}; }
      },
      list() { return jsonCopy(read().state.packages); },
      inspect() {
        const s = read().state;
        return jsonCopy({revision: Number.isInteger(s.revision) ? s.revision : 0, packages:s.packages.map(stamp)});
      },
      comparePackage(packageId, input) { return comparePackage(packageId, input); },
      previewRestore(packageId, snapshotId) { return previewRestore(packageId, snapshotId); },
      restorePackage(packageId, snapshotId) { return restorePackage(packageId, snapshotId); },
      importPackage(packageId, input) { return put(packageId,input,false); },
      updatePackage(packageId, input) { return put(packageId,input,true); },
      removePackage(packageId) {
        if (!id(packageId)) fail('Explicit package ID required.');
        const current = read(), state = current.state, index = state.packages.findIndex(p => p.id === packageId);
        if (index < 0) fail('Package not found.');
        const pack = state.packages[index];
        assertHistoryState(current.state);
        makeSnapshot(pack,current.state.revision||0,'before-remove');
        for (const r of state.registry) if (r.packageId === packageId) {
          r.retired = true;
          const e = pack.entries.find(x => x.question.id === r.id);
          if (e) { r.chapterId = e.chapterId; r.question = jsonCopy(e.question); }
        }
        state.packages.splice(index,1); commit(current.raw,state,packageId,'remove');
      }
    };
    // Additive async API: all cooperating tabs must use this same Web Lock.
    // Legacy synchronous APIs retain their single-writer contract.
    api.mutate = async function(action, packageId, input, expectedRevision) {
      if (!['install','update','remove','restore','recover'].includes(action)) fail('Invalid package action.');
      if (!Number.isSafeInteger(expectedRevision) || expectedRevision < 0) fail('Expected revision required.');
      const locks = config.locks || (typeof navigator !== 'undefined' && navigator.locks);
      if (!locks || typeof locks.request !== 'function') fail('Web Locks unavailable. Package writes disabled; use a supported secure browser context.');
      return locks.request(LOCK_NAME, async () => {
        if (action === 'recover') return recoverOpenTx();
        if (api.inspect().revision !== expectedRevision) fail('Package state changed; preview again before retrying.');
        if (action === 'restore') {
          if (!input || !id(input.snapshotId)) fail('Snapshot ID required.');
          const listed = api.list().find(p => p.id === packageId);
          const snapRow = api.snapshots(packageId).find(s => s.snapshotId === input.snapshotId);
          const restoreHashes = snapRow && snapRow.entries ? hashesOfEntries(snapRow.entries) : [];
          const currentHashes = listed ? hashesOfEntries(listed.entries) : [];
          if (restoreHashes.length || currentHashes.length || (listed && listed.packageSchemaVersion === 2)) {
            return runV2Restore(packageId, input.snapshotId, expectedRevision);
          }
          return api.restorePackage(packageId, input.snapshotId);
        }
        const version = input && input.schemaVersion;
        if ((action === 'install' || action === 'update') && version === 2) return runV2Write(action, packageId, input, expectedRevision);
        if (action === 'remove') {
          const pack = api.list().find(p => p.id === packageId);
          if (pack && (pack.packageSchemaVersion === 2 || hashesOfEntries(pack.entries).length)) return runV2Remove(packageId, expectedRevision);
          return api.removePackage(packageId);
        }
        return action === 'update' ? api.updatePackage(packageId,input) : api.importPackage(packageId,input);
      });
    };
    return api;
  }
  return {create, STORAGE_KEY:KEY, HISTORY_KEY, SNAPSHOT_KEY, TX_KEY, MAX_SNAPSHOTS_PER_PACKAGE, PACKAGES_CHANGED_EVENT, contentFingerprint:fingerprint, LOCK_NAME};
});
