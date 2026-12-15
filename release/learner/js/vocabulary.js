/**
 * English Game Lab — Vocabulary Repository
 * Courses: Daily Life + English for Business Studies (8 units) + Microeconomics (8 chapters)
 * Business source: window.EGL_BUSINESS_COURSE
 * Microeconomics source: window.EGL_MICRO_COURSE (quiz items, verified answers only in playable words)
 */
const EGL_Vocab = {
  decks: [],
  activeDeckId: 'daily_life_01',

  // ---- Course / unit helpers ----
  BUSINESS_COURSE_ID: 'english_for_business_studies',
  BUSINESS_COURSE_NAME: 'English for Business Studies',
  MICRO_COURSE_ID: 'microeconomics',
  MICRO_COURSE_NAME: 'Microeconomics – Kinh tế vi mô',
  MANAGEMENT_COURSE_ID: 'management',
  MANAGEMENT_COURSE_NAME: 'Management',

  getBusinessCourse() {
    return window.EGL_BUSINESS_COURSE || null;
  },

  getBusinessUnits() {
    const c = this.getBusinessCourse();
    return c && Array.isArray(c.units) ? c.units : [];
  },

  isBusinessUnitId(id) {
    return typeof id === 'string' && id.indexOf('ebs_unit_') === 0;
  },

  getCourseForDeck(deckId) {
    if (this.isMicroChapterId(deckId)) return this.MICRO_COURSE_ID;
    if (this.isManagementUnitId(deckId)) return this.MANAGEMENT_COURSE_ID;
    if (this.isBusinessUnitId(deckId)) return this.BUSINESS_COURSE_ID;
    return deckId === 'daily_life_01' ? 'daily_life' : 'custom';
  },

  getBusinessDeckIds() {
    return this.getBusinessUnits().map(u => u.id);
  },

  getRandomBusinessUnitId() {
    const ids = this.getBusinessDeckIds();
    return ids.length ? ids[Math.floor(Math.random() * ids.length)] : null;
  },

  getBuiltinMicroCourse() {
    return window.EGL_MICRO_COURSE || null;
  },

  getMicroCourse() {
    return window.EGL_MICRO_RUNTIME_COURSE || window.EGL_MICRO_COURSE || null;
  },

  applyPublishedPackages() {
    window.EGL_MICRO_RUNTIME_COURSE = null;
    const builtin = this.getBuiltinMicroCourse();
    if (!builtin || typeof EGLPublishedOverlay === 'undefined' || typeof EGLPackageManager === 'undefined') return;
    try {
      const progress = (typeof EGL_Storage !== 'undefined' && EGL_Storage.KEYS)
        ? (EGL_Storage.get(EGL_Storage.KEYS.PROGRESS) || {})
        : {};
      const extraIds = Array.isArray(window.EGL_PACKAGE_EXTRA_IDS) ? window.EGL_PACKAGE_EXTRA_IDS : [];
      const storage = (typeof window !== 'undefined' && window.localStorage)
        ? window.localStorage
        : {getItem() { return null; }, setItem() {}};
      const manager = EGLPackageManager.create({
        storage,
        chapterIds: builtin.chapters.map(c => c.id),
        builtinIds: builtin.chapters.flatMap(c => (c.questions || []).map(q => q.id)).concat(extraIds),
        progressIds: Object.keys(progress.masteryMap || {})
      });
      window.EGL_MICRO_RUNTIME_COURSE = EGLPublishedOverlay.load(builtin, {manager});
    } catch (err) {
      window.EGL_MICRO_RUNTIME_COURSE = null;
      if (typeof console !== 'undefined' && console.warn) console.warn('Published packages were not applied: ' + err.message);
    }
  },

  getMicroChapters() {
    const c = this.getMicroCourse();
    return c && Array.isArray(c.chapters) ? c.chapters : [];
  },

  isMicroChapterId(id) {
    return typeof id === 'string' && id.indexOf('ktvm_ch') === 0;
  },

  getManagementCourse() {
    return window.EGL_MANAGEMENT_COURSE || null;
  },

  getManagementUnits() {
    const c = this.getManagementCourse();
    return c && Array.isArray(c.units) ? c.units : [];
  },

  isManagementUnitId(id) {
    return typeof id === 'string' && id.indexOf('qth_ch') === 0;
  },

  managementUnitToDeck(unit) {
    const all = unit.questions || [];
    const verified = all.filter(q => q.status === 'verified' && q.correct);
    const course = this.getManagementCourse();
    return {
      id: unit.id,
      name: 'Unit ' + unit.unit + ' — ' + unit.name,
      shortName: unit.name,
      unitNumber: unit.unit,
      courseId: this.MANAGEMENT_COURSE_ID,
      courseName: (course && course.name) || this.MANAGEMENT_COURSE_NAME,
      level: 'Management',
      kind: 'quiz',
      description: unit.description || (unit.name + ' · ' + verified.length + ' questions'),
      descriptionVi: unit.descriptionVi || '',
      nameVi: unit.nameVi || unit.name,
      questions: all,
      verifiedCount: verified.length,
      totalCount: all.length,
      words: verified.map(q => this.questionToWord(q, {chapter: unit.unit}))
    };
  },

  ensureManagementDecks() {
    const units = this.getManagementUnits();
    if (!units.length) return;
    let changed = false;
    units.forEach(unit => {
      const deck = this.managementUnitToDeck(unit);
      const idx = this.decks.findIndex(d => d.id === deck.id);
      const overlayFields = d => JSON.stringify({
        name:d.name, shortName:d.shortName, unitNumber:d.unitNumber, courseId:d.courseId, courseName:d.courseName,
        level:d.level, kind:d.kind, description:d.description, descriptionVi:d.descriptionVi, nameVi:d.nameVi,
        questions:d.questions, verifiedCount:d.verifiedCount, totalCount:d.totalCount, words:d.words
      });
      if (idx >= 0) {
        const existing = this.decks[idx];
        if (overlayFields(existing) === overlayFields(deck)) return;
        this.decks[idx] = Object.assign({}, existing, {
          name: deck.name,
          shortName: deck.shortName,
          unitNumber: deck.unitNumber,
          courseId: deck.courseId,
          courseName: deck.courseName,
          level: deck.level,
          kind: deck.kind,
          description: deck.description,
          descriptionVi: deck.descriptionVi,
          nameVi: deck.nameVi,
          questions: deck.questions,
          verifiedCount: deck.verifiedCount,
          totalCount: deck.totalCount,
          words: deck.words
        });
        changed = true;
      } else {
        this.decks.push(deck);
        changed = true;
      }
    });
    if (changed) this.save();
  },

  getMicroDeckIds() {
    return this.getMicroChapters().map(ch => ch.id);
  },

  getRandomMicroChapterId() {
    const ids = this.getMicroChapters()
      .filter(ch => (ch.questions || []).some(q => q.status === 'verified' && q.correct))
      .map(ch => ch.id);
    return ids.length ? ids[Math.floor(Math.random() * ids.length)] : null;
  },
  getRandomManagementUnitId() {
  const ids = this.getManagementUnits()
    .filter(unit => (unit.questions || []).some(
      q => q.status === 'verified' && q.correct
    ))
    .map(unit => unit.id);

  return ids.length
    ? ids[Math.floor(Math.random() * ids.length)]
    : null;
},

  questionToWord(q, chapter) {
    const correctOpt = (q.options || []).find(o => o.key === q.correct);
    return {
      word: q.id,
      meaning: correctOpt ? correctOpt.text : '',
      type: 'quiz',
      kind: 'quiz',
      phonetic: '',
      originalId: q.originalId,
      questionEn: q.questionEn,
      questionVi: q.questionVi,
      options: q.options,
      correct: q.correct,
      explanationEn: q.explanationEn || '',
      explanationVi: q.explanationVi || '',
      table: q.table || null,
      imageAssetId: (typeof q.imageAssetId === 'string' && /^[0-9a-f]{64}$/.test(q.imageAssetId)) ? q.imageAssetId : null,
      audioAssetId: (typeof q.audioAssetId === 'string' && /^[0-9a-f]{64}$/.test(q.audioAssetId)) ? q.audioAssetId : null,
      status: q.status,
      origin: q.origin || 'builtin',
      trust: q.trust || (q.origin === 'package' ? 'studio-ready' : (q.status === 'verified' ? 'source-verified' : 'unverified')),
      packageId: q.packageId || null,
      chapter: chapter ? chapter.chapter : null
    };
  },

  chapterToDeck(ch) {
    const all = ch.questions || [];
    const verified = all.filter(q => q.status === 'verified' && q.correct);
    const course = this.getMicroCourse();
    return {
      id: ch.id,
      name: 'Chapter ' + ch.chapter + ' — ' + ch.name,
      shortName: ch.name,
      unitNumber: ch.chapter,
      courseId: this.MICRO_COURSE_ID,
      courseName: (course && course.name) || this.MICRO_COURSE_NAME,
      level: 'Microeconomics',
      kind: 'quiz',
      description: ch.description || (ch.name + ' · ' + verified.length + ' questions'),
      descriptionVi: ch.descriptionVi || '',
      nameVi: ch.nameVi || ch.name,
      questions: all,
      verifiedCount: verified.length,
      sourceVerifiedCount: all.filter(q => q.status === 'verified' && q.origin !== 'package').length,
      packageCount: all.filter(q => q.origin === 'package').length,
      totalCount: all.length,
      words: verified.map(q => this.questionToWord(q, ch))
    };
  },

  ensureMicroDecks() {
    const chapters = this.getMicroChapters();
    if (!chapters.length) return;
    let changed = false;
    chapters.forEach(ch => {
      const deck = this.chapterToDeck(ch);
      const idx = this.decks.findIndex(d => d.id === deck.id);
      const overlayFields = d => JSON.stringify({
        name:d.name, shortName:d.shortName, unitNumber:d.unitNumber, courseId:d.courseId, courseName:d.courseName,
        level:d.level, kind:d.kind, description:d.description, descriptionVi:d.descriptionVi, nameVi:d.nameVi,
        questions:d.questions, verifiedCount:d.verifiedCount, sourceVerifiedCount:d.sourceVerifiedCount,
        packageCount:d.packageCount, totalCount:d.totalCount, words:d.words
      });
      if (idx >= 0) {
        const existing = this.decks[idx];
        if (overlayFields(existing) === overlayFields(deck)) return;
        this.decks[idx] = Object.assign({}, existing, {
          name: deck.name,
          shortName: deck.shortName,
          unitNumber: deck.unitNumber,
          courseId: deck.courseId,
          courseName: deck.courseName,
          level: deck.level,
          kind: deck.kind,
          description: deck.description,
          descriptionVi: deck.descriptionVi,
          nameVi: deck.nameVi,
          questions: deck.questions,
          verifiedCount: deck.verifiedCount,
          sourceVerifiedCount: deck.sourceVerifiedCount,
          packageCount: deck.packageCount,
          totalCount: deck.totalCount,
          words: deck.words
        });
        changed = true;
      } else {
        this.decks.push(deck);
        changed = true;
      }
    });
    if (changed) this.save();
  },

  // Build a deck object from a business unit
  unitToDeck(unit) {
    return {
      id: unit.id,
      name: 'Unit ' + unit.unit + ' — ' + unit.name,
      shortName: unit.name,
      unitNumber: unit.unit,
      courseId: this.BUSINESS_COURSE_ID,
      courseName: this.BUSINESS_COURSE_NAME,
      level: 'Business English',
      description: unit.name + ' · ' + unit.words.length + ' words',
      words: unit.words.map(w => ({
        word: w.word,
        meaning: w.meaning,
        type: w.type || 'n',
        phonetic: w.phonetic || '',
        note: w.note || ''
      }))
    };
  },

  ensureBusinessDecks() {
    const units = this.getBusinessUnits();
    if (!units.length) return;
    let changed = false;
    units.forEach(unit => {
      const deck = this.unitToDeck(unit);
      const idx = this.decks.findIndex(d => d.id === deck.id);
      if (idx >= 0) {
        // Keep user deck shell but always refresh vocabulary exactly from JSON
        // Preserve mastery separately (progress.js keyed by word), so overwriting words is safe
        const existing = this.decks[idx];
        const sameWords = existing.words.length === deck.words.length &&
          existing.words.every((w, i) => w.word === deck.words[i].word);
        if (!sameWords || existing.name !== deck.name) {
          this.decks[idx] = Object.assign({}, existing, {
            name: deck.name,
            shortName: deck.shortName,
            unitNumber: deck.unitNumber,
            courseId: deck.courseId,
            courseName: deck.courseName,
            level: deck.level,
            description: deck.description,
            words: deck.words
          });
          changed = true;
        }
      } else {
        this.decks.push(deck);
        changed = true;
      }
    });
    if (changed) this.save();
  },

  init() {
    const stored = EGL_Storage.get(EGL_Storage.KEYS.DECKS);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      this.decks = stored;
    } else {
      this.decks = [this.getDefaultDeck()];
      this.save();
    }

    // Overlay: clone-only. Same document listens for egl-packages-changed (Studio
    // dispatches; it does not also call apply). Other tabs use the storage event
    // on the packages key. Otherwise reload the learner page.
    this.applyPublishedPackages();
    if (typeof window !== 'undefined' && !this._publishedPackageListener && typeof EGLPackageManager !== 'undefined') {
      this._publishedPackageListener = true;
      const refreshOverlay = () => {
        this.applyPublishedPackages();
        this.ensureMicroDecks();
      };
      window.addEventListener('storage', e => {
        if (e.key !== EGLPackageManager.STORAGE_KEY) return;
        refreshOverlay();
      });
      window.addEventListener(EGLPackageManager.PACKAGES_CHANGED_EVENT, refreshOverlay);
    }

    // Merge business units and microeconomics chapters (idempotent)
    this.ensureBusinessDecks();
    this.ensureMicroDecks();
    this.ensureManagementDecks();

    // Migrate old saves that have a course-level business deck (255 words) — remove it
    const legacyCourseDeck = this.decks.find(d => d.id === this.BUSINESS_COURSE_ID);
    if (legacyCourseDeck) {
      this.decks = this.decks.filter(d => d.id !== this.BUSINESS_COURSE_ID);
      this.save();
    }

    const savedActive = EGL_Storage.get(EGL_Storage.KEYS.ACTIVE_DECK);
    if (savedActive && this.getDeck(savedActive)) {
      this.activeDeckId = savedActive;
    } else {
      // Prefer Daily Life if present, else first deck
      const daily = this.getDeck('daily_life_01');
      this.activeDeckId = daily ? daily.id : this.decks[0].id;
    }
  },

  save() {
    EGL_Storage.set(EGL_Storage.KEYS.DECKS, this.decks);
    EGL_Storage.set(EGL_Storage.KEYS.ACTIVE_DECK, this.activeDeckId);
  },

  getActiveDeck() {
    return this.getDeck(this.activeDeckId) || this.decks[0];
  },

  setActiveDeck(id) {
    if (this.getDeck(id)) {
      const prev = this.activeDeckId;
      this.activeDeckId = id;
      this.save();
      if (prev !== id && typeof window !== 'undefined' && window.EGL_RUNTIME_ASSETS && window.EGL_RUNTIME_ASSETS.releaseAll) {
        window.EGL_RUNTIME_ASSETS.releaseAll();
      }
    }
  },

  getDeck(id) {
    return this.decks.find(d => d.id === id);
  },

  addDeck(deck) {
    if (!deck.id) deck.id = 'deck_' + Date.now();
    const idx = this.decks.findIndex(d => d.id === deck.id);
    if (idx >= 0) this.decks[idx] = deck;
    else this.decks.push(deck);
    this.save();
  },

  importJSON(jsonText) {
    try {
      const parsed = JSON.parse(jsonText);
      if (parsed && parsed.id === this.MICRO_COURSE_ID && Array.isArray(parsed.chapters)) {
        window.EGL_MICRO_COURSE = parsed;
        this.ensureMicroDecks();
        return true;
      }
      const packs = Array.isArray(parsed) ? parsed : [parsed];
      packs.forEach(p => {
        if (p.name && Array.isArray(p.words)) this.addDeck(p);
        else if (p.chapter && Array.isArray(p.questions)) {
          const deck = this.chapterToDeck(p);
          this.addDeck(deck);
        }
      });
      return true;
    } catch (e) {
      return false;
    }
  },

  exportMicroCourseJSON() {
    const course = this.getMicroCourse();
    return course ? JSON.stringify(course, null, 2) : '';
  },

  getDefaultDeck() {
    return {
      id: "daily_life_01",
      name: "Daily Life Essentials",
      description: "Common vocabulary about everyday life",
      level: "A2",
      courseId: "daily_life",
      courseName: "Daily Life",
      words: [
        { word: "hospital", meaning: "bệnh viện", type: "noun", phonetic: "/ˈhɒspɪtl/" },
        { word: "restaurant", meaning: "nhà hàng", type: "noun", phonetic: "/ˈrestrɒnt/" },
        { word: "school", meaning: "trường học", type: "noun", phonetic: "/skuːl/" },
        { word: "bank", meaning: "ngân hàng", type: "noun", phonetic: "/bæŋk/" },
        { word: "supermarket", meaning: "siêu thị", type: "noun", phonetic: "/ˈsuːpəmɑːkɪt/" },
        { word: "library", meaning: "thư viện", type: "noun", phonetic: "/ˈlaɪbrəri/" },
        { word: "pharmacy", meaning: "tiệm thuốc", type: "noun", phonetic: "/ˈfɑːməsi/" },
        { word: "airport", meaning: "sân bay", type: "noun", phonetic: "/ˈeəpɔːt/" },
        { word: "train station", meaning: "nhà ga xe lửa", type: "noun", phonetic: "/treɪn ˈsteɪʃn/" },
        { word: "bakery", meaning: "tiệm bánh", type: "noun", phonetic: "/ˈbeɪkəri/" },
        { word: "doctor", meaning: "bác sĩ", type: "noun", phonetic: "/ˈdɒktə(r)/" },
        { word: "teacher", meaning: "giáo viên", type: "noun", phonetic: "/ˈtiːtʃə(r)/" },
        { word: "engineer", meaning: "kỹ sư", type: "noun", phonetic: "/ˌendʒɪˈnɪə(r)/" },
        { word: "chef", meaning: "đầu bếp", type: "noun", phonetic: "/ʃef/" },
        { word: "police officer", meaning: "cảnh sát", type: "noun", phonetic: "/pəˈliːs ˈɒfɪsə(r)/" },
        { word: "breakfast", meaning: "bữa sáng", type: "noun", phonetic: "/ˈbrekfəst/" },
        { word: "dinner", meaning: "bữa tối", type: "noun", phonetic: "/ˈdɪnə(r)/" },
        { word: "delicious", meaning: "ngon miệng", type: "adjective", phonetic: "/dɪˈlɪʃəs/" },
        { word: "expensive", meaning: "đắt đỏ", type: "adjective", phonetic: "/ɪkˈspensɪv/" },
        { word: "convenient", meaning: "tiện lợi", type: "adjective", phonetic: "/kənˈviːniənt/" },
        { word: "crowded", meaning: "đông đúc", type: "adjective", phonetic: "/ˈkraʊdɪd/" },
        { word: "commute", meaning: "đi làm / đi lại", type: "verb", phonetic: "/kəˈmjuːt/" },
        { word: "exercise", meaning: "tập thể dục", type: "verb", phonetic: "/ˈeksəsaɪz/" },
        { word: "relax", meaning: "thư giãn", type: "verb", phonetic: "/rɪˈlæks/" },
        { word: "schedule", meaning: "lịch trình", type: "noun", phonetic: "/ˈʃedjuːl/" },
        { word: "appointment", meaning: "cuộc hẹn", type: "noun", phonetic: "/əˈpɔɪntmənt/" },
        { word: "neighborhood", meaning: "khu xóm", type: "noun", phonetic: "/ˈneɪbəhʊd/" },
        { word: "weather", meaning: "thời tiết", type: "noun", phonetic: "/ˈweðə(r)/" },
        { word: "luggage", meaning: "hành lý", type: "noun", phonetic: "/ˈlʌɡɪdʒ/" },
        { word: "comfortable", meaning: "thoải mái", type: "adjective", phonetic: "/ˈkʌmftəbl/" }
      ]
    };
  }
};
