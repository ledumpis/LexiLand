/**
 * Safe overlay of installed packages onto a cloned Microeconomics course.
 * Never mutates window.EGL_MICRO_COURSE. Playability uses status verified;
 * trust provenance is separate: source-verified vs studio-ready.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EGLPublishedOverlay = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function annotate(q, origin, trust, packageId) {
    const copy = clone(q);
    copy.origin = origin;
    copy.trust = trust;
    if (packageId) copy.packageId = packageId;
    return copy;
  }
  function inventories(course) {
    const chapters = (course && Array.isArray(course.chapters)) ? course.chapters : [];
    return {
      chapterIds: chapters.map(c => c.id),
      builtinIds: chapters.flatMap(c => (c.questions || []).map(q => q.id))
    };
  }
  function build(course, packages) {
    if (!course || !Array.isArray(course.chapters)) throw Error('Built-in course is required.');
    const overlay = clone(course);
    overlay.chapters = overlay.chapters.map(ch => {
      ch.questions = (ch.questions || []).map(q => annotate(q, 'builtin', q.status === 'verified' ? 'source-verified' : 'unverified'));
      return ch;
    });
    for (const pack of packages || []) {
      for (const e of pack.entries || []) {
        const ch = overlay.chapters.find(c => c.id === e.chapterId);
        if (!ch) throw Error('Unknown chapter in installed package.');
        if (ch.questions.some(q => q.id.toLowerCase() === e.question.id.toLowerCase())) throw Error('Package ID collides with built-in or another package.');
        ch.questions.push(annotate(e.question, 'package', 'studio-ready', pack.id));
      }
    }
    return overlay;
  }
  function load(course, config) {
    if (!config || !config.manager) throw Error('Package manager is required.');
    return build(course, config.manager.list());
  }
  return {build, load, inventories};
});
