/* Learner Runtime asset loading (Phase 5D.5).
   SHA-256 IDs only. Reads Package Asset Store blobs; never med_* paths.
   Blob URLs are cached with refcounts. IndexedDB blobs are never deleted. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EGLRuntimeAssetResolver = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const HASH_RE = /^[0-9a-f]{64}$/;
  const ALLOWED = {
    'image/jpeg': 'image', 'image/png': 'image', 'image/webp': 'image',
    'audio/mpeg': 'audio', 'audio/ogg': 'audio', 'audio/wav': 'audio', 'audio/wave': 'audio',
    'audio/mp4': 'audio', 'audio/aac': 'audio'
  };

  function validHash(hash) {
    return typeof hash === 'string' && HASH_RE.test(hash);
  }

  function failResult(error, extra) {
    return Object.assign({ ok: false, url: null, error: error }, extra || {});
  }

  function create(deps) {
    deps = deps || {};
    const store = deps.store;
    const URLObj = deps.URL || (typeof URL !== 'undefined' ? URL : null);
    const AudioCtor = deps.Audio;
    const cache = new Map();
    const inflight = new Map();
    let playing = null;

    function canMakeUrl() {
      return URLObj && typeof URLObj.createObjectURL === 'function';
    }

    function mimeKind(mime, declaredKind) {
      const mapped = ALLOWED[mime];
      if (!mapped) return null;
      if (declaredKind && declaredKind !== mapped) return null;
      return mapped;
    }

    async function loadEntry(hash) {
      if (!store || typeof store.getBlob !== 'function') return failResult('store-unavailable');
      let rec;
      try { rec = await store.getBlob(hash); }
      catch (err) { return failResult('missing', { message: err && err.message }); }
      if (!rec || !rec.blob) return failResult('missing');
      const meta = rec.meta || {};
      const mime = typeof meta.mimeType === 'string' ? meta.mimeType.toLowerCase().split(';')[0].trim() : '';
      const kind = mimeKind(mime, meta.kind);
      if (!kind) return failResult('mime-mismatch', { mimeType: mime, kind: meta.kind || null });
      if (!canMakeUrl()) return failResult('url-unavailable');
      let url;
      try { url = URLObj.createObjectURL(rec.blob); }
      catch (err) { return failResult('url-unavailable', { message: err && err.message }); }
      cache.set(hash, { url: url, refs: 0, kind: kind, mimeType: mime });
      return { ok: true, url: url, hash: hash, kind: kind, mimeType: mime };
    }

    async function acquire(hash, expectedKind) {
      if (hash == null || hash === '') return failResult('empty');
      if (!validHash(hash)) return failResult('invalid-id');
      if (expectedKind && expectedKind !== 'image' && expectedKind !== 'audio') return failResult('invalid-kind');

      const hit = cache.get(hash);
      if (hit) {
        if (expectedKind && hit.kind !== expectedKind) return failResult('mime-mismatch', { kind: hit.kind, mimeType: hit.mimeType });
        hit.refs += 1;
        return { ok: true, url: hit.url, hash: hash, kind: hit.kind, mimeType: hit.mimeType, cached: true };
      }

      let pending = inflight.get(hash);
      if (!pending) {
        pending = loadEntry(hash);
        inflight.set(hash, pending);
      }
      let result;
      try { result = await pending; }
      finally {
        if (inflight.get(hash) === pending) inflight.delete(hash);
      }
      if (!result || !result.ok) return result || failResult('missing');
      if (expectedKind && result.kind !== expectedKind) return failResult('mime-mismatch', { kind: result.kind, mimeType: result.mimeType });
      const entry = cache.get(hash);
      if (!entry) return failResult('missing');
      entry.refs += 1;
      return { ok: true, url: entry.url, hash: hash, kind: entry.kind, mimeType: entry.mimeType, cached: false };
    }

    function release(hash) {
      if (!validHash(hash)) return false;
      const entry = cache.get(hash);
      if (!entry) return false;
      entry.refs -= 1;
      if (entry.refs > 0) return true;
      if (playing && playing.hash === hash) stopAudio();
      if (URLObj && typeof URLObj.revokeObjectURL === 'function' && entry.url) {
        try { URLObj.revokeObjectURL(entry.url); } catch (_) {}
      }
      cache.delete(hash);
      return true;
    }

    function releaseAll() {
      stopAudio();
      for (const entry of cache.values()) {
        if (URLObj && typeof URLObj.revokeObjectURL === 'function' && entry.url) {
          try { URLObj.revokeObjectURL(entry.url); } catch (_) {}
        }
      }
      cache.clear();
      inflight.clear();
    }

    function cachedUrl(hash) {
      const entry = cache.get(hash);
      return entry ? entry.url : null;
    }

    function refCount(hash) {
      const entry = cache.get(hash);
      return entry ? entry.refs : 0;
    }

    function stopAudio() {
      if (!playing) return;
      try { playing.el.pause(); } catch (_) {}
      try { playing.el.removeAttribute('src'); playing.el.load(); } catch (_) {}
      playing = null;
    }

    function playUrl(hash, url) {
      stopAudio();
      if (!url) return null;
      const Ctor = AudioCtor || (typeof Audio !== 'undefined' ? Audio : null);
      if (!Ctor) return null;
      const el = new Ctor(url);
      playing = { hash: hash, el: el };
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
      el.addEventListener('ended', function () {
        if (playing && playing.el === el) playing = null;
      });
      return el;
    }

    function pauseCurrent() {
      if (!playing) return;
      try { playing.el.pause(); } catch (_) {}
    }

    function currentPlayback() {
      return playing ? { hash: playing.hash, paused: !!playing.el.paused } : null;
    }

    return {
      HASH_RE: HASH_RE,
      ALLOWED: ALLOWED,
      acquire: acquire,
      release: release,
      releaseAll: releaseAll,
      cachedUrl: cachedUrl,
      refCount: refCount,
      playUrl: playUrl,
      pauseCurrent: pauseCurrent,
      stopAudio: stopAudio,
      currentPlayback: currentPlayback,
      validHash: validHash
    };
  }

  function createDefault() {
    const storeMod = (typeof EGLPackageAssetStore !== 'undefined') ? EGLPackageAssetStore : null;
    const idb = typeof indexedDB !== 'undefined' ? indexedDB : null;
    const cryptoObj = typeof crypto !== 'undefined' ? crypto : null;
    if (!storeMod || typeof storeMod.create !== 'function') return create({ store: null });
    return create({
      store: storeMod.create({ indexedDB: idb, crypto: cryptoObj }),
      URL: typeof URL !== 'undefined' ? URL : null
    });
  }

  return { create: create, createDefault: createDefault, HASH_RE: HASH_RE, ALLOWED: ALLOWED };
});
