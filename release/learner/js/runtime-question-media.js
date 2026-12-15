/* Mounts package v2 image/audio on a quiz question. Safe if IDs are missing.
   Does not autoplay. Does not delete IndexedDB blobs. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EGLRuntimeQuestionMedia = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function t(key, fallback) {
    const i18n = (typeof EGL_I18n !== 'undefined') ? EGL_I18n : null;
    if (!i18n || typeof i18n.t !== 'function') return fallback;
    const v = i18n.t(key);
    return v === key ? fallback : v;
  }

  function getResolver(explicit) {
    if (explicit) return explicit;
    if (typeof window !== 'undefined' && window.EGL_RUNTIME_ASSETS) return window.EGL_RUNTIME_ASSETS;
    return null;
  }

  function createBinder(resolver, opts) {
    resolver = getResolver(resolver);
    const doc = (opts && opts.document) || (typeof document !== 'undefined' ? document : null);
    let gen = 0;
    const holds = [];

    function dropHolds() {
      gen += 1;
      if (resolver) {
        for (const hash of holds) resolver.release(hash);
      }
      holds.length = 0;
      if (resolver && typeof resolver.stopAudio === 'function') resolver.stopAudio();
    }

    function hold(hash) {
      holds.push(hash);
    }

    async function fillImage(host, assetId) {
      if (!host) return;
      if (!assetId) {
        host.hidden = true;
        host.innerHTML = '';
        return;
      }
      host.hidden = false;
      host.className = 'rq-media rq-image is-loading';
      host.innerHTML = '<span class="rq-status">' + t('runtime.media.imageLoading', 'Loading image…') + '</span>';
      if (!resolver) {
        host.className = 'rq-media rq-image is-error';
        host.innerHTML = '<span class="rq-status">' + t('runtime.media.imageUnavailable', 'Image unavailable') + '</span>';
        return;
      }
      const myGen = gen;
      const result = await resolver.acquire(assetId, 'image');
      if (myGen !== gen) {
        if (result && result.ok) resolver.release(assetId);
        return;
      }
      if (!result || !result.ok) {
        host.className = 'rq-media rq-image is-error';
        host.innerHTML = '<span class="rq-status">' + t('runtime.media.imageUnavailable', 'Image unavailable') + '</span>';
        return;
      }
      hold(assetId);
      if (!doc) {
        host.className = 'rq-media rq-image is-error';
        host.innerHTML = '<span class="rq-status">' + t('runtime.media.imageUnavailable', 'Image unavailable') + '</span>';
        return;
      }
      const img = doc.createElement('img');
      img.className = 'rq-img';
      img.alt = '';
      img.src = result.url;
      img.onload = function () {
        if (myGen !== gen) return;
        host.className = 'rq-media rq-image is-ready';
      };
      img.onerror = function () {
        if (myGen !== gen) return;
        host.className = 'rq-media rq-image is-error';
        host.innerHTML = '<span class="rq-status">' + t('runtime.media.imageUnavailable', 'Image unavailable') + '</span>';
      };
      host.innerHTML = '';
      host.appendChild(img);
    }

    async function fillAudio(host, assetId) {
      if (!host) return;
      if (!assetId) {
        host.hidden = true;
        host.innerHTML = '';
        return;
      }
      host.hidden = false;
      host.className = 'rq-media rq-audio is-loading';
      host.innerHTML = '<span class="rq-status">' + t('runtime.media.audioLoading', 'Loading audio…') + '</span>';
      if (!resolver) {
        host.className = 'rq-media rq-audio is-error';
        host.innerHTML = '<span class="rq-status">' + t('runtime.media.audioUnavailable', 'Audio unavailable') + '</span>';
        return;
      }
      const myGen = gen;
      const result = await resolver.acquire(assetId, 'audio');
      if (myGen !== gen) {
        if (result && result.ok) resolver.release(assetId);
        return;
      }
      if (!result || !result.ok) {
        host.className = 'rq-media rq-audio is-error';
        host.innerHTML = '<span class="rq-status">' + t('runtime.media.audioUnavailable', 'Audio unavailable') + '</span>';
        return;
      }
      hold(assetId);
      host.className = 'rq-media rq-audio is-ready';
      if (!doc) {
        host.className = 'rq-media rq-audio is-error';
        host.innerHTML = '<span class="rq-status">' + t('runtime.media.audioUnavailable', 'Audio unavailable') + '</span>';
        return;
      }
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'rq-audio-btn';
      btn.setAttribute('aria-pressed', 'false');
      const labelPlay = t('runtime.media.play', 'Play audio');
      const labelPause = t('runtime.media.pause', 'Pause audio');
      btn.textContent = labelPlay;
      btn.onclick = function () {
        const cur = resolver.currentPlayback && resolver.currentPlayback();
        if (cur && cur.hash === assetId && !cur.paused) {
          resolver.pauseCurrent();
          btn.setAttribute('aria-pressed', 'false');
          btn.textContent = labelPlay;
          return;
        }
        const el = resolver.playUrl(assetId, result.url);
        if (!el) {
          host.className = 'rq-media rq-audio is-error';
          host.innerHTML = '<span class="rq-status">' + t('runtime.media.audioUnavailable', 'Audio unavailable') + '</span>';
          return;
        }
        btn.setAttribute('aria-pressed', 'true');
        btn.textContent = labelPause;
        el.addEventListener('ended', function () {
          btn.setAttribute('aria-pressed', 'false');
          btn.textContent = labelPlay;
        });
        el.addEventListener('error', function () {
          host.className = 'rq-media rq-audio is-error';
          host.innerHTML = '<span class="rq-status">' + t('runtime.media.audioUnavailable', 'Audio unavailable') + '</span>';
        });
      };
      host.innerHTML = '';
      host.appendChild(btn);
    }

    async function bind(root, question) {
      dropHolds();
      if (!root || !question) return;
      const imageId = question.imageAssetId || null;
      const audioId = question.audioAssetId || null;
      const imgHost = root.querySelector('[data-rq-image]');
      const audHost = root.querySelector('[data-rq-audio]');
      await Promise.all([
        fillImage(imgHost, imageId),
        fillAudio(audHost, audioId)
      ]);
    }

    function destroy() {
      dropHolds();
    }

    return { bind: bind, destroy: destroy };
  }

  return { createBinder: createBinder };
});
