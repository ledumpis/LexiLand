/* Package Asset Store (Phase 5D.2). Independent of Dev Media Store.
   IndexedDB egl_pkg_assets_v1 / blobs, keyed by SHA-256 of file bytes.
   No LocalStorage binary. No Object URL lifecycle. No auto-delete on reconcile. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EGLPackageAssetStore = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DB_NAME = 'egl_pkg_assets_v1';
  const DB_VERSION = 1;
  const STORE = 'blobs';
  const IMAGE_MAX = 2 * 1024 * 1024;
  const AUDIO_MAX = 8 * 1024 * 1024;
  const HASH_RE = /^[0-9a-f]{64}$/;
  const IMAGE_MIME = { 'image/jpeg': 'image', 'image/png': 'image', 'image/webp': 'image' };
  const AUDIO_MIME = {
    'audio/mpeg': 'audio', 'audio/ogg': 'audio', 'audio/wav': 'audio', 'audio/wave': 'audio',
    'audio/mp4': 'audio', 'audio/aac': 'audio'
  };
  const ALLOWED = Object.assign({}, IMAGE_MIME, AUDIO_MIME);

  function fail(message) { throw Error(message); }
  function hex(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i++) out += ('0' + bytes[i].toString(16)).slice(-2);
    return out;
  }
  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
  function sha256pure(input) {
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
    for (let i = 0; i < input.length; i++) bytes.push(input[i] & 255);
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

  function ascii(bytes, start, text) {
    for (let i = 0; i < text.length; i++) if (bytes[start + i] !== text.charCodeAt(i)) return false;
    return true;
  }
  /* Header sniffing is a first-byte gate, not a full parser.
     JPEG: SOI only. MP3: ID3 or a Layer III frame sync (can false-positive).
     audio/mp4: require an M4A/M4B/M4P brand; generic ftyp/isom is treated as video and rejected. */
  function sniffKind(bytes, mime) {
    if (bytes.length < 12) return null;
    if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return mime === 'image/jpeg' ? 'image' : null;
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47
      && bytes[4] === 0x0D && bytes[5] === 0x0A && bytes[6] === 0x1A && bytes[7] === 0x0A) {
      return mime === 'image/png' ? 'image' : null;
    }
    if (ascii(bytes, 0, 'RIFF') && ascii(bytes, 8, 'WEBP')) {
      if (bytes.length < 16) return null;
      const four = ascii(bytes, 12, 'VP8 ') || ascii(bytes, 12, 'VP8L') || ascii(bytes, 12, 'VP8X');
      return mime === 'image/webp' && four ? 'image' : null;
    }
    if (ascii(bytes, 0, 'OggS') && bytes[4] === 0) return mime === 'audio/ogg' ? 'audio' : null;
    if (ascii(bytes, 0, 'RIFF') && ascii(bytes, 8, 'WAVE')) return (mime === 'audio/wav' || mime === 'audio/wave') ? 'audio' : null;
    if (ascii(bytes, 0, 'ID3')) return mime === 'audio/mpeg' ? 'audio' : null;
    if (bytes[0] === 0xFF && (bytes[1] & 0xE0) === 0xE0) {
      const layer = (bytes[1] >> 1) & 3;
      if (layer === 1 && mime === 'audio/mpeg') return 'audio';
    }
    if (bytes.length >= 12 && ascii(bytes, 4, 'ftyp')) {
      if (mime !== 'audio/mp4') return null;
      const brands = [];
      brands.push(String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]));
      for (let i = 16; i + 4 <= Math.min(bytes.length, 64); i += 4) {
        brands.push(String.fromCharCode(bytes[i], bytes[i + 1], bytes[i + 2], bytes[i + 3]));
      }
      const audioBrand = brands.some(b => b === 'M4A ' || b === 'M4B ' || b === 'M4P ');
      const videoHint = brands.some(b => b === 'avc1' || b === 'iso6' || b === 'mp41' || b === 'mp42');
      if (audioBrand && !videoHint) return 'audio';
      return null;
    }
    if (ascii(bytes, 0, 'ADIF')) return mime === 'audio/aac' ? 'audio' : null;
    if (bytes[0] === 0xFF && (bytes[1] & 0xF6) === 0xF0) return mime === 'audio/aac' ? 'audio' : null;
    return null;
  }

  function sanitizeFilename(name) {
    const base = String(name || 'untitled').replace(/\\/g, '/').split('/').pop();
    const clean = base.replace(/[^\w.\- ()[\]]+/g, '_').replace(/^\.+/, '').slice(0, 200);
    return clean || 'untitled';
  }
  function metaOf(record) {
    if (!record) return null;
    const { blob, ...meta } = record;
    return {
      hash: meta.hash,
      kind: meta.kind,
      mimeType: meta.mimeType,
      size: meta.size,
      filename: meta.filename,
      createdAt: meta.createdAt,
      updatedAt: meta.updatedAt,
      packageRefs: (meta.packageRefs || []).slice(),
      snapshotRefs: (meta.snapshotRefs || []).slice()
    };
  }
  function validHash(hash) {
    return typeof hash === 'string' && HASH_RE.test(hash);
  }
  function validRefId(id) {
    return typeof id === 'string' && id.trim().length > 0 && id === id.trim() && id.length <= 200;
  }
  function uniqueSorted(list) {
    return [...new Set(list)].sort();
  }
  function requestToPromise(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || Error('IndexedDB request failed.'));
    });
  }

  /* Next write must be issued inside get onsuccess. Awaiting between requests
     makes the transaction inactive in real IndexedDB. */
  function getThenWrite(store, key, onRecord) {
    return new Promise((resolve, reject) => {
      let getReq;
      try { getReq = store.get(key); }
      catch (err) { reject(err); return; }
      getReq.onerror = () => reject(getReq.error || Error('IndexedDB request failed.'));
      getReq.onsuccess = () => {
        let next;
        try { next = onRecord(getReq.result); }
        catch (err) { reject(err); return; }
        if (!next || next.op === 'none') {
          resolve(next ? next.value : undefined);
          return;
        }
        let writeReq;
        try {
          writeReq = next.op === 'delete' ? store.delete(key) : store.put(next.record);
        } catch (err) { reject(err); return; }
        writeReq.onerror = () => reject(writeReq.error || Error('IndexedDB request failed.'));
        writeReq.onsuccess = () => resolve(next.value);
      };
    });
  }

  function create(deps) {
    deps = deps || {};
    const indexedDB = deps.indexedDB;
    const cryptoObj = deps.crypto;
    const usePureHashFallback = deps.usePureHashFallback !== false;
    let db = null;
    let opening = null;

    async function digest(bytes) {
      const subtle = cryptoObj && cryptoObj.subtle;
      if (subtle && typeof subtle.digest === 'function') {
        try {
          const buf = await subtle.digest('SHA-256', bytes);
          return hex(new Uint8Array(buf));
        } catch (_) {}
      }
      if (usePureHashFallback) return sha256pure(bytes);
      fail('SHA-256 is unavailable. The asset was not stored.');
    }

    function tx(mode, fn) {
      if (!db) return Promise.reject(Error('Package asset store is not open.'));
      return new Promise((resolve, reject) => {
        let settled = false;
        let result;
        let fnDone = false;
        let work;
        const finish = (err, value) => {
          if (settled) return;
          settled = true;
          if (err) reject(err);
          else resolve(value);
        };
        let transaction;
        try { transaction = db.transaction(STORE, mode); }
        catch (err) { finish(err); return; }
        transaction.oncomplete = () => {
          if (fnDone) finish(null, result);
          else {
            Promise.resolve(work).then(value => {
              result = value;
              fnDone = true;
              finish(null, result);
            }).catch(err => finish(err));
          }
        };
        transaction.onabort = () => finish(transaction.error || Error('Package asset transaction aborted.'));
        transaction.onerror = () => finish(transaction.error || Error('Package asset transaction failed.'));
        let store;
        try { store = transaction.objectStore(STORE); }
        catch (err) { finish(err); return; }
        try { work = fn(store, transaction); }
        catch (err) {
          try { transaction.abort(); } catch (_) {}
          finish(err);
          return;
        }
        Promise.resolve(work).then(value => {
          result = value;
          fnDone = true;
        }).catch(err => {
          try { transaction.abort(); } catch (_) {}
          finish(err);
        });
      });
    }

    async function open() {
      if (db) return { name: DB_NAME, version: DB_VERSION };
      if (opening) return opening;
      if (!indexedDB || typeof indexedDB.open !== 'function') {
        return Promise.reject(Error('IndexedDB is unavailable. Package asset storage cannot be used.'));
      }
      opening = new Promise((resolve, reject) => {
        let request;
        try { request = indexedDB.open(DB_NAME, DB_VERSION); }
        catch (err) { opening = null; reject(err); return; }
        request.onblocked = () => { opening = null; reject(Error('Package asset database upgrade is blocked by another tab.')); };
        request.onerror = () => { opening = null; reject(request.error || Error('Package asset database could not be opened.')); };
        request.onupgradeneeded = () => {
          const next = request.result;
          if (!next.objectStoreNames.contains(STORE)) {
            next.createObjectStore(STORE, { keyPath: 'hash' });
          }
        };
        request.onsuccess = () => {
          db = request.result;
          db.onversionchange = () => { try { db.close(); } catch (_) {} db = null; };
          opening = null;
          resolve({ name: DB_NAME, version: DB_VERSION });
        };
      });
      return opening;
    }

    function close() {
      if (db) { try { db.close(); } catch (_) {} }
      db = null;
      opening = null;
    }

    async function load(hash) {
      if (!validHash(hash)) fail('Asset hash must be a lowercase 64-character hex SHA-256.');
      await open();
      return tx('readonly', store => requestToPromise(store.get(hash)));
    }

    async function putBlob(input) {
      const blob = input && input.blob;
      if (!blob || typeof blob.size !== 'number') fail('A File or Blob is required.');
      if (blob.size === 0) fail('File size must be greater than zero.');
      const mimeArg = typeof input.mimeType === 'string' ? input.mimeType : (typeof blob.type === 'string' ? blob.type : '');
      const mime = mimeArg.toLowerCase().split(';')[0].trim();
      if (mime === 'image/svg+xml' || mime === 'text/html') fail('SVG and HTML files are not allowed.');
      if (!ALLOWED[mime]) fail('Unsupported or disallowed media type: ' + (mime || '(missing)'));
      const kindFromMime = ALLOWED[mime];
      const kind = input.kind == null || input.kind === '' ? kindFromMime : input.kind;
      if (kind !== 'image' && kind !== 'audio') fail('Media kind must be image or audio.');
      if (kind !== kindFromMime) fail('Media kind does not match the MIME type.');
      const max = kind === 'image' ? IMAGE_MAX : AUDIO_MAX;
      if (blob.size > max) fail(kind === 'image' ? 'Image exceeds the 2 MiB limit.' : 'Audio exceeds the 8 MiB limit.');
      if (blob.size < 12) fail('File is too small to validate.');
      const bytes = new Uint8Array(await blob.arrayBuffer());
      if (bytes.length !== blob.size) fail('Blob size does not match byte length.');
      const sniffed = sniffKind(bytes, mime);
      if (!sniffed) fail('File signature does not match the declared media type.');
      if (sniffed !== kind) fail('Media kind does not match the MIME type.');
      const hash = await digest(bytes);
      if (!validHash(hash)) fail('SHA-256 is unavailable. The asset was not stored.');
      if (input.expectedHash != null) {
        if (!validHash(input.expectedHash)) fail('expectedHash must be a lowercase 64-character hex SHA-256.');
        if (input.expectedHash !== hash) fail('SHA-256 does not match expectedHash.');
      }
      const filename = sanitizeFilename(input.filename != null ? input.filename : blob.name);
      await open();
      return tx('readwrite', store => getThenWrite(store, hash, existing => {
        if (existing) {
          if (existing.kind !== kind || existing.mimeType !== mime || existing.size !== blob.size) {
            fail('Existing asset metadata conflicts with the incoming verified asset.');
          }
          return { op: 'none', value: metaOf(existing) };
        }
        const now = new Date().toISOString();
        const record = {
          hash,
          blob,
          kind,
          mimeType: mime,
          size: blob.size,
          filename,
          createdAt: now,
          updatedAt: now,
          packageRefs: [],
          snapshotRefs: []
        };
        return { op: 'put', record, value: metaOf(record) };
      }));
    }

    async function getBlob(hash) {
      const record = await load(hash);
      if (!record) return null;
      return { blob: record.blob, meta: metaOf(record) };
    }

    async function getRecord(hash) {
      const record = await load(hash);
      return metaOf(record);
    }

    async function exists(hash) {
      if (!validHash(hash)) return false;
      await open();
      const record = await tx('readonly', store => requestToPromise(store.get(hash)));
      return !!record;
    }

    async function list() {
      await open();
      const records = await tx('readonly', store => requestToPromise(store.getAll()));
      return (records || []).map(metaOf);
    }

    async function mutateRefs(hash, kind, id, add) {
      if (!validHash(hash)) fail('Asset hash must be a lowercase 64-character hex SHA-256.');
      if (!validRefId(id)) fail(kind === 'package' ? 'Package ID is invalid.' : 'Snapshot ID is invalid.');
      await open();
      return tx('readwrite', store => getThenWrite(store, hash, record => {
        if (!record) fail('Package asset not found: ' + hash);
        const key = kind === 'package' ? 'packageRefs' : 'snapshotRefs';
        const refs = Array.isArray(record[key]) ? record[key].slice() : [];
        const has = refs.includes(id);
        if ((add && has) || (!add && !has)) return { op: 'none', value: metaOf(record) };
        record[key] = add ? refs.concat([id]) : refs.filter(x => x !== id);
        record.updatedAt = new Date().toISOString();
        return { op: 'put', record, value: metaOf(record) };
      }));
    }

    function addPackageRef(hash, packageId) { return mutateRefs(hash, 'package', packageId, true); }
    function removePackageRef(hash, packageId) { return mutateRefs(hash, 'package', packageId, false); }
    function addSnapshotRef(hash, snapshotId) { return mutateRefs(hash, 'snapshot', snapshotId, true); }
    function removeSnapshotRef(hash, snapshotId) { return mutateRefs(hash, 'snapshot', snapshotId, false); }

    async function getReferences(hash) {
      const record = await load(hash);
      if (!record) fail('Package asset not found: ' + hash);
      return { packageRefs: (record.packageRefs || []).slice(), snapshotRefs: (record.snapshotRefs || []).slice() };
    }

    async function hasRefs(hash) {
      const record = await load(hash);
      if (!record) fail('Package asset not found: ' + hash);
      return (record.packageRefs || []).length > 0 || (record.snapshotRefs || []).length > 0;
    }

    async function deleteIfUnreferenced(hash) {
      if (!validHash(hash)) fail('Asset hash must be a lowercase 64-character hex SHA-256.');
      await open();
      return tx('readwrite', store => getThenWrite(store, hash, record => {
        if (!record) fail('Package asset not found: ' + hash);
        const pkgs = record.packageRefs || [];
        const snaps = record.snapshotRefs || [];
        if (pkgs.length || snaps.length) fail('Asset is still referenced and cannot be deleted.');
        return { op: 'delete', value: { hash, deleted: true } };
      }));
    }

    async function verify(hash) {
      const record = await load(hash);
      if (!record) fail('Package asset not found: ' + hash);
      const issues = [];
      if (!record.blob || typeof record.blob.size !== 'number') {
        issues.push('missing-blob');
        return { hash, ok: false, issues };
      }
      if (record.size !== record.blob.size) issues.push('size-mismatch');
      if (record.kind !== 'image' && record.kind !== 'audio') issues.push('invalid-kind');
      if (!ALLOWED[record.mimeType] || ALLOWED[record.mimeType] !== record.kind) issues.push('mime-kind-mismatch');
      let bytes;
      try { bytes = new Uint8Array(await record.blob.arrayBuffer()); }
      catch (err) {
        issues.push('unreadable-blob');
        return { hash, ok: false, issues };
      }
      const actual = await digest(bytes);
      if (actual !== hash) issues.push('hash-mismatch');
      return { hash, ok: issues.length === 0, issues, actualHash: actual };
    }

    function collectInventory(map) {
      const byId = {};
      const hashes = new Set();
      const invalidIds = [];
      const invalidHashes = [];
      if (map == null) return { byId, hashes, invalidIds, invalidHashes };
      if (typeof map !== 'object' || Array.isArray(map)) fail('Inventory must be an object of id → hash arrays.');
      for (const id of Object.keys(map)) {
        if (!validRefId(id)) invalidIds.push(id);
        const list = map[id];
        const set = new Set();
        if (!Array.isArray(list)) fail('Inventory hash lists must be arrays.');
        for (const h of list) {
          if (!validHash(h)) invalidHashes.push({ id, hash: h });
          else { set.add(h); hashes.add(h); }
        }
        byId[id] = set;
      }
      return { byId, hashes, invalidIds, invalidHashes };
    }

    async function reconcile(input) {
      input = input || {};
      const packages = collectInventory(input.expectedHashesByPackage);
      const snapshots = collectInventory(input.expectedHashesBySnapshot);
      await open();
      const records = (await tx('readonly', store => requestToPromise(store.getAll()))) || [];
      const stored = new Map(records.map(r => [r.hash, r]));
      const missingRecords = [];
      const missingBlobs = [];
      const unreadableBlobs = [];
      const orphanBlobs = [];
      const extraPackageRefs = [];
      const extraSnapshotRefs = [];
      const missingPackageRefs = [];
      const missingSnapshotRefs = [];
      const metadataInconsistencies = [];
      const hashMismatches = [];

      for (const hash of packages.hashes) {
        if (!stored.has(hash)) missingRecords.push({ hash, source: 'package' });
      }
      for (const hash of snapshots.hashes) {
        if (!stored.has(hash) && !missingRecords.some(m => m.hash === hash)) missingRecords.push({ hash, source: 'snapshot' });
      }

      for (const record of records) {
        const pkgSet = new Set(record.packageRefs || []);
        const snapSet = new Set(record.snapshotRefs || []);
        let livePkg = false;
        let liveSnap = false;
        for (const id of Object.keys(packages.byId)) {
          if (packages.byId[id].has(record.hash)) {
            livePkg = true;
            if (!pkgSet.has(id)) missingPackageRefs.push({ hash: record.hash, packageId: id });
          }
        }
        for (const id of pkgSet) {
          const inv = packages.byId[id];
          if (!inv || !inv.has(record.hash)) extraPackageRefs.push({ hash: record.hash, packageId: id });
        }
        for (const id of Object.keys(snapshots.byId)) {
          if (snapshots.byId[id].has(record.hash)) {
            liveSnap = true;
            if (!snapSet.has(id)) missingSnapshotRefs.push({ hash: record.hash, snapshotId: id });
          }
        }
        for (const id of snapSet) {
          const inv = snapshots.byId[id];
          if (!inv || !inv.has(record.hash)) extraSnapshotRefs.push({ hash: record.hash, snapshotId: id });
        }
        if (!livePkg && !liveSnap && pkgSet.size === 0 && snapSet.size === 0) {
          orphanBlobs.push(record.hash);
        }
        if (record.kind !== 'image' && record.kind !== 'audio') {
          metadataInconsistencies.push({ hash: record.hash, issue: 'invalid-kind' });
        }
        if (!ALLOWED[record.mimeType] || ALLOWED[record.mimeType] !== record.kind) {
          metadataInconsistencies.push({ hash: record.hash, issue: 'mime-kind-mismatch' });
        }
        const blobOk = record.blob && typeof record.blob.size === 'number' && typeof record.blob.arrayBuffer === 'function';
        if (!blobOk) {
          missingBlobs.push({ hash: record.hash, reason: 'missing-blob' });
        } else if (record.size !== record.blob.size) {
          metadataInconsistencies.push({ hash: record.hash, issue: 'size-mismatch' });
        }
        if (blobOk && input.verifyContent !== false) {
          try {
            const bytes = new Uint8Array(await record.blob.arrayBuffer());
            const actual = await digest(bytes);
            if (actual !== record.hash) hashMismatches.push({ hash: record.hash, actualHash: actual });
          } catch (_) {
            unreadableBlobs.push({ hash: record.hash });
          }
        }
      }

      return {
        missingRecords,
        missingBlobs,
        unreadableBlobs,
        orphanBlobs,
        extraPackageRefs,
        extraSnapshotRefs,
        missingPackageRefs,
        missingSnapshotRefs,
        invalidIds: packages.invalidIds.concat(snapshots.invalidIds),
        invalidHashes: packages.invalidHashes.concat(snapshots.invalidHashes),
        metadataInconsistencies,
        hashMismatches,
        mutated: false
      };
    }

    return {
      DB_NAME, DB_VERSION, STORE, IMAGE_MAX, AUDIO_MAX,
      open, close, putBlob, getBlob, getRecord, exists, list,
      addPackageRef, removePackageRef, addSnapshotRef, removeSnapshotRef,
      getReferences, hasRefs, deleteIfUnreferenced, verify, reconcile, digest
    };
  }

  return { create, sha256pure, DB_NAME, DB_VERSION, STORE, IMAGE_MAX, AUDIO_MAX };
});
