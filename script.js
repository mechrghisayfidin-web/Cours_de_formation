/* ═══════════════════════════════════════════════
   مسارك — Script v5.0
   نظام خبير حقيقي مبني على القانون التونسي الرسمي

   مصادر موثقة:
   - tawjih.tn (فتحي بن الحاج إبراهيم + سالم عبد النور)
   - معادلة Score الرسمية: T = FG = FB + FS
   - orientini.com (قوانين إعادة التوجيه)
   ═══════════════════════════════════════════════ */
'use strict';

/* ═══════════════════════════════════════════════
   SECTION 1 — SVG ICON LIBRARY
   ═══════════════════════════════════════════════ */
const IC = {
  medical:    `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v6M7 6h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><rect x="4" y="2" width="12" height="16" rx="2" stroke="currentColor" stroke-width="1.3"/></svg>`,
  engineering:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 16l3.5-7 3.5 7M6 13h5M13 4l3 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  info_tech:  `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="4" width="14" height="10" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M7 17h6M10 14v3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  law:        `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v14M5 7l5-4 5 4M6 17h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  business:   `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 17V9l7-6 7 6v8M8 17v-5h4v5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  teaching:   `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="4" width="13" height="9" rx="1" stroke="currentColor" stroke-width="1.3"/><path d="M15 7h3M15 10h2M5 17l3-4h4l3 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  research:   `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.3"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  agri:       `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 17C4 17 4 10 10 7M10 7C10 7 10 3 16 3C16 3 16 9 10 7M10 7v10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  vocational: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 8h14M5 4h10a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="currentColor" stroke-width="1.3"/><path d="M8 12l2 2 4-4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  mechanic:   `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M14 6a3 3 0 11-4.24 4.24L5 15v2h2l4.76-4.76A3 3 0 1114 6z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  default:    `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2l2 5h5l-4 3.5 1.5 5L10 13l-4.5 2.5L7 10.5 3 7h5L10 2z" stroke="currentColor" stroke-width="1.3"/></svg>`,
  warning:    `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2L14 13H2L8 2z" stroke="currentColor" stroke-width="1.2"/><path d="M8 6v4M8 11.5v.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  info:       `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M8 7v5M8 5.5v.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  globe:      `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M2 8h12M8 2c-1.5 2-1.5 8 0 12M8 2c1.5 2 1.5 8 0 12" stroke="currentColor" stroke-width="1.1"/></svg>`,
  money:      `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.1"/></svg>`,
  check:      `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  scale:      `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M3 5l5-2 5 2M3 5l-1.5 4.5a2.5 2.5 0 005 0L5 5M13 5l-1.5 4.5a2.5 2.5 0 005 0L15 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  target:     `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.1"/><circle cx="8" cy="8" r="0.8" fill="currentColor"/></svg>`,
};

/* ═══════════════════════════════════════════════
   SECTION 2 — TUNISIAN LAW DATA (VERIFIED)
   Source: tawjih.tn, orientini.com — checked live
   ═══════════════════════════════════════════════ */

/* Official score formula reference text.
   T (Score) = FG = FB + FS
   FB (Formule de Base) = معدل الباكالوريا × 5
   FS (Formule Spécifique) = مادة أو مجموع مواد بضوارب خاصة بالشعبة الجامعية المطلوبة
   Geographic bonus: +7% when choosing a branch in your own governorate */
const SCORE_FORMULA_NOTE =
  'مجموع النقاط الرسمي T = (معدل الباكالوريا × 5) + صيغة خصوصية تختلف حسب الشعبة الجامعية المطلوبة. يُضاف Bonus جغرافي 7% عند اختيار مؤسسة في ولايتك.';

/* Legal section-transfer matrix — verified from orientini.com Q&A.
   "اقتصاد" CANNOT transfer to "علوم/تقنية" after 2nd year — gap in physics/SVT.
   This is LAW, not advice. */
const TRANSFER_LAW = {
  'اقتصاد وتصرف': { allowed: ['آداب'], reason: 'فجوة برنامج الفيزياء وعلوم الحياة والأرض — القانون يمنع تجاوزها' },
  'آداب':          { allowed: [], reason: 'لا معابر رسمية مفتوحة من الآداب نحو الشعب العلمية بعد الثانية' },
};

/* ═══════════════════════════════════════════════
   SECTION 3 — WEIGHTED SCORING ENGINE
   Profiles: med, eng, info, mech, eco, lit, teach, agri, voc
   ═══════════════════════════════════════════════ */
const PROFILES = ['med','eng','info','mech','eco','lit','teach','agri','voc'];

function zeroScores() {
  return Object.fromEntries(PROFILES.map(p => [p, 0]));
}

function addScores(target, contrib) {
  for (const k in contrib) target[k] = (target[k] || 0) + contrib[k];
  return target;
}

/* Each behavioural answer feeds specific profiles with specific weights.
   This replaces the old linear "last answer wins" logic entirely. */
const SCORE_MAP = {
  yt_tech:    { info:5, eng:3, mech:2 },
  yt_science: { med:5, agri:2 },
  yt_economy: { eco:5, lit:1 },
  yt_society: { lit:5, teach:2 },
  yt_howto:   { mech:5, voc:4, eng:2 },
  yt_story:   { lit:4, teach:3 },

  wk_disassemble: { mech:6, voc:4, eng:2 },
  wk_code:        { info:6, eng:2 },
  wk_read:        { lit:5, teach:2 },
  wk_sell:        { eco:6, lit:1 },
  wk_volunteer:   { teach:5, lit:3, med:2 },
  wk_sport:       { voc:3, mech:2 },

  prob_numbers:  { eng:5, info:4, med:3 },
  prob_hands:    { mech:6, voc:4 },
  prob_discuss:  { eco:4, lit:4, teach:2 },
  prob_research: { med:4, lit:3, eng:2 },
  prob_plan:     { eco:5, eng:2 },
  prob_creative: { lit:5, info:2 },

  env_hospital: { med:7 },
  env_workshop: { mech:6, voc:4 },
  env_screen:   { info:6, eng:3 },
  env_class:    { teach:6 },
  env_office:   { eco:6, lit:1 },
  env_lab:      { eng:5, agri:3, med:2 },
  env_outdoor:  { agri:6, voc:2 },
};

/* Sections push base weight into matching profiles */
const SECTION_WEIGHT = {
  'رياضيات':       { eng:4, info:4, med:3 },
  'علوم تجريبية':  { med:5, agri:3, eng:1 },
  'علوم إعلامية':  { info:6, eng:3 },
  'علوم تقنية':    { mech:6, eng:3, voc:2 },
  'اقتصاد وتصرف':  { eco:6, lit:1 },
  'آداب':          { lit:6, teach:3 },
};

/* ═══════════════════════════════════════════════
   SECTION 4 — QUESTION TREE (behavioural + branching)
   ═══════════════════════════════════════════════ */
function buildQuestions(a) {
  const level = a.level || '';
  const section = a.section || '';
  const isEarly = ['الأولى ثانوي', 'الثانية ثانوي'].includes(level);
  const isPostBac = level === 'حصلت على الباكالوريا';
  const hasSection = !isEarly;
  const forcedMismatch = a.section_match === 'لا، أُجبرت على هذه الشعبة';

  const qs = [];

  qs.push({
    id: 'level',
    category: 'نقطة الانطلاق',
    text: 'في أي مرحلة دراسية أنت الآن؟',
    hint: 'كل الأسئلة التالية تُبنى على إجابتك هنا',
    type: 'single',
    options: [
      { icon: 'step1', label: 'الأولى ثانوي' },
      { icon: 'step2', label: 'الثانية ثانوي' },
      { icon: 'step3', label: 'الثالثة ثانوي' },
      { icon: 'step4', label: 'الرابعة ثانوي (باكالوريا)' },
      { icon: 'grad',  label: 'حصلت على الباكالوريا' },
    ]
  });

  if (isEarly) {
    qs.push({
      id: 'yt_choice',
      category: 'سلوكك الحقيقي',
      text: 'فتحت يوتيوب الآن، ماذا تختار من أول 5 فيديوهات تشدّك فعلاً؟',
      hint: 'فكّر في ما تضغط عليه فعلاً، لا فيما "يجب" أن تحبه',
      type: 'single',
      options: [
        { icon: 'yt1', label: 'شرح تقني — كيف يعمل برنامج أو جهاز', value: 'yt_tech' },
        { icon: 'yt2', label: 'تجربة علمية أو وثائقي عن الجسم/الفضاء', value: 'yt_science' },
        { icon: 'yt3', label: 'تحليل اقتصادي أو قصة نجاح تجاري', value: 'yt_economy' },
        { icon: 'yt4', label: 'نقاش مجتمعي أو تحليل نفسي/تاريخي', value: 'yt_society' },
        { icon: 'yt5', label: 'فيديو "كيف تصلح / تركّب" شيئاً بيدك', value: 'yt_howto' },
        { icon: 'yt6', label: 'قصة، فيلم قصير، أو محتوى إبداعي', value: 'yt_story' },
      ]
    });

    qs.push({
      id: 'weekend',
      category: 'وقتك الحر الحقيقي',
      text: 'يوم كامل بلا واجبات — ماذا تفعل فعلياً (لا ما تتمنى)؟',
      hint: 'الفرق بين الهواية والمهارة يظهر هنا',
      type: 'single',
      options: [
        { icon: 'wk1', label: 'أفكّك جهازاً لأفهم كيف يعمل', value: 'wk_disassemble' },
        { icon: 'wk2', label: 'أكتب كوداً أو أصمم لعبة بسيطة', value: 'wk_code' },
        { icon: 'wk3', label: 'أقرأ كتاباً حتى النهاية', value: 'wk_read' },
        { icon: 'wk4', label: 'أبيع أو أتفاوض على شيء (حتى لو صغير)', value: 'wk_sell' },
        { icon: 'wk5', label: 'أساعد شخصاً أو أتطوع', value: 'wk_volunteer' },
        { icon: 'wk6', label: 'أمارس رياضة أو نشاطاً بدنياً', value: 'wk_sport' },
      ]
    });
  }

  if (hasSection) {
    qs.push({
      id: 'section',
      category: 'الشعبة الدراسية',
      text: isPostBac ? 'ما كانت شعبتك في الباكالوريا؟' : 'ما هي شعبتك الحالية؟',
      hint: 'القانون التونسي يربط مباشرة بين شعبتك والمسارات المتاحة لك',
      type: 'single',
      options: [
        { icon: 'sci',  label: 'علوم تجريبية' },
        { icon: 'math', label: 'رياضيات' },
        { icon: 'info', label: 'علوم إعلامية' },
        { icon: 'mech', label: 'علوم تقنية' },
        { icon: 'eco',  label: 'اقتصاد وتصرف' },
        { icon: 'lit',  label: 'آداب' },
      ]
    });

    qs.push({
      id: 'section_match',
      category: 'صدق مع نفسك',
      text: 'هل أنت في الشعبة التي اخترتها فعلاً، أم وُجّهت إليها رغماً عنك؟',
      hint: 'إجابتك هنا تغيّر طبيعة كل التوصيات القادمة',
      type: 'single',
      options: [
        { icon: 'ok',     label: 'نعم، هذا اختياري واقتنعت به' },
        { icon: 'mostly', label: 'نوعاً ما، لكن كان عندي تردد' },
        { icon: 'crisis', label: 'لا، أُجبرت على هذه الشعبة' },
      ]
    });
  }

  if (forcedMismatch) {
    qs.push({
      id: 'crisis_reason',
      category: 'إدارة الأزمة',
      text: 'ما سبب عدم رضاك عن الشعبة بالضبط؟',
      hint: 'الفرق بين "أهرب من الصعوبة" و"لا أفهم المنهج" جوهري',
      type: 'single',
      options: [
        { icon: 'hard',    label: 'المواد صعبة عليّ ومعدلي ضعيف' },
        { icon: 'bored',   label: 'المواد سهلة لكن لا تثير اهتمامي' },
        { icon: 'pressure',label: 'كان قرار العائلة لا قراري' },
        { icon: 'mistake', label: 'فهمت متأخراً أنها لا تناسبني' },
      ]
    });
  }

  if (isPostBac) {
    qs.push({
      id: 'bac_score',
      category: 'نتيجة الباكالوريا',
      text: 'ما معدلك التقريبي في شهادة الباكالوريا؟',
      hint: 'معادلة Score الرسمية: (معدلك × 5) + صيغة خاصة بكل شعبة جامعية',
      type: 'single',
      options: [
        { icon: 'gold', label: '16/20 فأكثر' },
        { icon: 'silv', label: 'بين 14 و 16/20' },
        { icon: 'bron', label: 'بين 12 و 14/20' },
        { icon: 'pass', label: 'بين 10 و 12/20' },
      ]
    });
  }

  qs.push({
    id: 'prob_approach',
    category: 'طريقة تفكيرك',
    text: 'مشكلة معقدة وقفت أمامها — ما أول حركة تعملها فعلياً؟',
    hint: 'ليست أسئلة "هل تحب X" — هذه أسئلة عن سلوكك الفعلي',
    type: 'single',
    options: [
      { icon: 'numbers',  label: 'أكتب معادلة أو أرقام لأحلل الموقف', value: 'prob_numbers' },
      { icon: 'hands',    label: 'أجرّب بيدي مباشرة وأرى ماذا يحدث', value: 'prob_hands' },
      { icon: 'discuss',  label: 'أتصل بشخص لأسمع رأيه أولاً', value: 'prob_discuss' },
      { icon: 'research', label: 'أبحث وأقرأ حتى أفهم كل التفاصيل', value: 'prob_research' },
      { icon: 'plan',     label: 'أكتب خطة بخطوات قبل أي تحرك', value: 'prob_plan' },
      { icon: 'creative', label: 'أبحث عن طريقة غير تقليدية للحل', value: 'prob_creative' },
    ]
  });

  qs.push({
    id: 'work_env',
    category: 'بيئتك المستقبلية',
    text: 'تخيّل نفسك بعد 10 سنوات في يوم عمل عادي — أين أنت؟',
    hint: 'اختر الصورة التي تشعر بها أقرب لك، لا الأكثر "احتراماً اجتماعياً"',
    type: 'single',
    options: [
      { icon: 'hosp',   label: 'مستشفى أو عيادة، مع مرضى أمامي', value: 'env_hospital' },
      { icon: 'shop',   label: 'ورشة فيها آلات وأدوات حقيقية', value: 'env_workshop' },
      { icon: 'screen', label: 'مكتب، شاشة، كود أو تصميم', value: 'env_screen' },
      { icon: 'class',  label: 'قاعة درس أو تدريب أمام أشخاص', value: 'env_class' },
      { icon: 'office', label: 'اجتماعات، قرارات، أرقام مالية', value: 'env_office' },
      { icon: 'lab',    label: 'مختبر أو موقع بحث علمي', value: 'env_lab' },
      { icon: 'field',  label: 'أرض مفتوحة، مزرعة أو بيئة طبيعية', value: 'env_outdoor' },
    ]
  });

  const needsMathFilter = !isEarly && ['رياضيات', 'علوم تجريبية', 'علوم إعلامية', 'علوم تقنية'].includes(section);
  if (needsMathFilter || isEarly) {
    qs.push({
      id: 'effort_math',
      category: 'فلتر الواقعية',
      text: 'لو احتجت مجهوداً مضاعفاً في الرياضيات والفيزياء، هل أنت مستعد فعلاً؟',
      hint: 'إجابة "لا" هنا تُبعد تلقائياً المسارات التي تتطلب هذا الجهد',
      type: 'single',
      options: [
        { icon: 'yes_strong', label: 'نعم، مستعد للمجهود مهما كان' },
        { icon: 'yes_some',   label: 'نعم لكن بحدود معقولة' },
        { icon: 'no',         label: 'لا، أُفضّل تجنّب هذا المسار' },
      ]
    });
  }

  qs.push({
    id: 'duration',
    category: 'الوقت الذي تقبله',
    text: 'كم سنة دراسية إضافية بعد الباك أنت مستعد فعلياً لقبولها؟',
    hint: 'كن صريحاً — هذا يحذف أو يضيف مسارات كاملة',
    type: 'single',
    options: [
      { icon: 'fast',  label: '1 إلى 2 سنة (تكوين مهني، BTS)' },
      { icon: 'mid',   label: '3 سنوات (إجازة تطبيقية)' },
      { icon: 'long',  label: '5 سنوات (ماستر، هندسة)' },
      { icon: 'vlong', label: '7 سنوات فأكثر (طب، صيدلة)' },
    ]
  });

  qs.push({
    id: 'financial',
    category: 'وضعك المالي الحقيقي',
    text: 'ما الذي يحكم قراراتك الدراسية من الناحية المالية؟',
    hint: 'معلومة ضرورية لاقتراح مسارات قابلة للتنفيذ فعلاً',
    type: 'single',
    options: [
      { icon: 'ok',    label: 'عائلتي تقدر على دعم دراسة طويلة' },
      { icon: 'rush',  label: 'أحتاج دخلاً سريعاً مع شهادة معترف بها' },
      { icon: 'grant', label: 'أبحث عن منح أو تكوين مجاني' },
      { icon: 'dual',  label: 'أفضّل الجمع بين دراسة وعمل' },
    ]
  });

  qs.push({
    id: 'vocational_open',
    category: 'مسار سريع لسوق العمل',
    text: 'هل تجد متعة حقيقية في العمل التطبيقي أكثر من الحفظ والنظري؟',
    hint: 'BTS / مراكز ATFP تفتح وظائف حقيقية بسرعة — ليست "الخيار الأخير"',
    type: 'single',
    options: [
      { icon: 'yes_strong', label: 'نعم تماماً، أُفضّل العمل بيدي' },
      { icon: 'maybe',      label: 'ممكن، حسب المجال' },
      { icon: 'no',         label: 'لا، أُفضّل المسار الأكاديمي الطويل' },
    ]
  });

  qs.push({
    id: 'abroad',
    category: 'أفقك الجغرافي',
    text: 'هل التفكير في الدراسة أو العمل خارج تونس جزء من خطتك؟',
    hint: 'يغيّر هذا نوع النصائح حول المنح والمسارات الدولية',
    type: 'single',
    options: [
      { icon: 'fly',  label: 'نعم، هذا هدفي الأساسي' },
      { icon: 'both', label: 'أبدأ في تونس وأرى لاحقاً' },
      { icon: 'home', label: 'لا، أُريد البقاء في تونس' },
      { icon: 'idk',  label: 'لم أُفكّر في الأمر بعد' },
    ]
  });

  return qs;
}

/* ═══════════════════════════════════════════════
   SECTION 5 — GRADE SUBJECTS per section
   ═══════════════════════════════════════════════ */
const GRADE_SUBJECTS = {
  'علوم تجريبية': ['الرياضيات', 'علوم الحياة والأرض', 'الفيزياء والكيمياء', 'العربية', 'الفرنسية'],
  'رياضيات':      ['الرياضيات', 'الفيزياء والكيمياء', 'الإعلامية', 'العربية', 'الفرنسية'],
  'علوم إعلامية': ['الإعلامية', 'الرياضيات', 'الفيزياء', 'العربية', 'الفرنسية'],
  'علوم تقنية':   ['علوم تقنية (هندسة)', 'الرياضيات', 'الفيزياء', 'العربية', 'الفرنسية'],
  'اقتصاد وتصرف': ['الاقتصاد', 'التصرف', 'الرياضيات', 'العربية', 'الفرنسية'],
  'آداب':         ['العربية', 'الفرنسية', 'الفلسفة', 'التاريخ والجغرافيا', 'لغة أجنبية 2'],
};

/* ═══════════════════════════════════════════════
   SECTION 6 — OPTION ICON SVGs
   ═══════════════════════════════════════════════ */
function getOptSVG(icon) {
  const map = {
    step1:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.2"/><text x="8" y="10.5" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor">1</text></svg>`,
    step2:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.2"/><text x="8" y="10.5" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor">2</text></svg>`,
    step3:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.2"/><text x="8" y="10.5" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor">3</text></svg>`,
    step4:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.2"/><text x="8" y="10.5" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor">4</text></svg>`,
    grad:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8l6-4 6 4-6 4-6-4z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M14 8v4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    yt1:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="8" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M6 13h4M5 7l2 2 4-4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    yt2:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 2v5l-3 6h12l-3-6V2M5 2h6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    yt3:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 12L6 7 9 10 14 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    yt4:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h9a1 1 0 011 1v4a1 1 0 01-1 1H6L3 13V9H2a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="currentColor" stroke-width="1.2"/></svg>`,
    yt5:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 5a2.5 2.5 0 11-3.5 3.5L4 14l-2-2 5.5-5.5A2.5 2.5 0 1113 5z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    yt6:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2h8a1 1 0 011 1v11l-4-2-4 2V3a1 1 0 011-1z" stroke="currentColor" stroke-width="1.2"/></svg>`,
    wk1:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="3" width="10" height="10" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M6 6l4 4M10 6l-4 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    wk2:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 5L2 8l3 3M11 5l3 3-3 3M9 4l-2 8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    wk3:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 3h5a2 2 0 012 2v8a1.5 1.5 0 00-2-1.4A4 4 0 002 13V3z" stroke="currentColor" stroke-width="1.2"/></svg>`,
    wk4:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="5" width="12" height="8" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M5 5V4a3 3 0 016 0v1" stroke="currentColor" stroke-width="1.2"/></svg>`,
    wk5:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 14s-5-3.5-5-7.5A3 3 0 018 4a3 3 0 015 2.5C13 10.5 8 14 8 14z" stroke="currentColor" stroke-width="1.2"/></svg>`,
    wk6:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M5 8h6M8 5v6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    sci:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 3v6l-3 5h12l-3-5V3M5 3h6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    math:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8h8M8 4v8M12 4L4 12" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    info:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="8" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M6 13h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    mech:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M11 5a2.5 2.5 0 11-3.5 3.5L3 13l-1-1 5.5-5.5A2.5 2.5 0 1111 5z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    eco:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 12L6 7 9 10 14 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    lit:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2h8a1 1 0 011 1v11l-4-2-4 2V3a1 1 0 011-1z" stroke="currentColor" stroke-width="1.2"/></svg>`,
    ok:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mostly:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M8 5v3l2 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    crisis:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2L14 13H2L8 2z" stroke="currentColor" stroke-width="1.2"/><path d="M8 6v3M8 10.5v.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    hard:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2l1.5 4.5H14L10.5 9l1.5 4.5L8 11l-4 2.5L5.5 9 2 6.5h4.5L8 2z" stroke="currentColor" stroke-width="1.1"/></svg>`,
    bored:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 9.5s1 1 2.5 1 2.5-1 2.5-1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    pressure:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="5" cy="5" r="2.2" stroke="currentColor" stroke-width="1.1"/><circle cx="11" cy="5" r="2.2" stroke="currentColor" stroke-width="1.1"/><path d="M2 13c0-2 1.5-3.5 3-3.5S8 11 8 13M8 13c0-2 1.5-3.5 3-3.5s3 1.5 3 3.5" stroke="currentColor" stroke-width="1.1"/></svg>`,
    mistake:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    gold:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l2 5h5L11 9.5l1.5 5L8 12 3.5 14.5 5 9.5 1 6h5L8 1z" fill="currentColor" opacity="0.6"/></svg>`,
    silv:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l2 5h5L11 9.5l1.5 5L8 12 3.5 14.5 5 9.5 1 6h5L8 1z" stroke="currentColor" stroke-width="1.1"/></svg>`,
    bron:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.2"/><path d="M8 5v3l2 2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    pass:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    numbers:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 12L6 7 9 10 14 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    hands:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 2v6l-3 5h12l-3-5V2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    discuss:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 3h9a1 1 0 011 1v4a1 1 0 01-1 1H6L3 11V9H2a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" stroke-width="1.2"/></svg>`,
    research:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.2"/><path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    plan:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M5 8h6M8 5v6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    creative:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2c0 0-1 3 1 5s1 5 1 5M8 2c0 0 1 3-1 5S6 12 6 12" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    hosp:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="2" width="10" height="12" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M8 5v4M6 7h4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    shop:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 13L6 5l3 5 2-3 3 6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    screen:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="8" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M6 13h4M5 7l2 2 4-4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    class:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="10" height="7" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M14 5v7M12 10l2 2 2-2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    office:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="M2 6h12M6 6v8M10 6v8" stroke="currentColor" stroke-width="1.1"/></svg>`,
    lab:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 8l1.5 1.5 4-4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    field:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 13C4 13 4 8 8 6M8 6C8 6 8 3 12 3C12 3 12 7 8 6M8 6v7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    yes_strong:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    yes_some:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/></svg>`,
    no:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    fast:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h7L7 4M3 8l3 4M13 5l-3 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mid:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M5 8h6M8 5v6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    long:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v10M8 14v-.5M4 6l4-4 4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    vlong:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="7" r="4" stroke="currentColor" stroke-width="1.2"/><path d="M4 13c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    rush:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h7L7 4M3 8l3 4M13 5l-3 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    grant:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="6" r="3.5" stroke="currentColor" stroke-width="1.2"/><path d="M2 14c0-2.2 2.7-4 6-4s6 1.8 6 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    dual:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h5v8H2zM9 4h5v8H9z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    maybe:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M8 10V9c1.5 0 2-2 0-2.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    fly:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 10l3-3 2 1 5-5 1 4-4 4-1-2-3 3-3-2z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    both:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8h8M10 5l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    home:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8l6-5 6 5v6H10v-3H6v3H2V8z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    idk:`<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.2"/><path d="M8 10V9c1.5 0 2-2 0-2.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  };
  return map[icon] || `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.2"/></svg>`;
}

/* ═══════════════════════════════════════════════
   SECTION 7 — APP STATE
   ═══════════════════════════════════════════════ */
let state = {
  screen: 'welcome',
  currentQ: 0,
  questions: [],
  answers: {},
  selected: [],
  selectedValue: null,
  grades: {},
  scores: zeroScores(),
};

/* ═══════════════════════════════════════════════
   SECTION 8 — SCREEN / PROGRESS HELPERS
   ═══════════════════════════════════════════════ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + id);
  if (el) { el.classList.add('active'); state.screen = id; }
}

function updateProgress(current, total) {
  const pct = Math.round((current / total) * 100);
  document.querySelectorAll('.progress-fill').forEach(f => { f.style.width = pct + '%'; });
  const label = document.getElementById('qStepLabel');
  const pctEl = document.getElementById('qStepPct');
  if (label) label.textContent = `السؤال ${current} من ${total}`;
  if (pctEl) pctEl.textContent = pct + '%';
}

/* ═══════════════════════════════════════════════
   SECTION 9 — RENDER QUESTION
   ═══════════════════════════════════════════════ */
function renderQuestion(index) {
  const q = state.questions[index];
  state.selected = Array.isArray(state.answers[q.id])
    ? [...state.answers[q.id]]
    : (state.answers[q.id] ? [state.answers[q.id]] : []);

  updateProgress(index + 1, state.questions.length);

  const catEl = document.getElementById('qCategory');
  const textEl = document.getElementById('qText');
  const hintEl = document.getElementById('qHint');
  const optsEl = document.getElementById('qOptions');

  if (catEl) catEl.textContent = q.category;
  if (textEl) textEl.textContent = q.text;
  if (hintEl) hintEl.textContent = q.hint || '';
  if (!optsEl) return;

  optsEl.innerHTML = '';

  if (q.type === 'multi') {
    const note = document.createElement('div');
    note.className = 'multi-note';
    note.innerHTML = `${IC.check}<span>يمكن اختيار أكثر من خيار</span>`;
    optsEl.appendChild(note);
  }

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    const isSelected = state.selected[0] === opt.label;
    if (isSelected) btn.classList.add('selected');

    btn.innerHTML = `
      <div class="opt-icon">${getOptSVG(opt.icon)}</div>
      <div class="opt-label">${opt.label}</div>
    `;
    btn.addEventListener('click', () => selectOpt(opt, q, btn, optsEl));
    optsEl.appendChild(btn);
  });

  updateNextBtn();
}

function selectOpt(opt, q, btn, wrap) {
  wrap.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  state.selected = [opt.label];
  state.selectedValue = opt.value || null;
  updateNextBtn();
}

function updateNextBtn() {
  const btn = document.getElementById('btn-next');
  if (btn) btn.disabled = state.selected.length === 0;
}

/* ═══════════════════════════════════════════════
   SECTION 10 — NAVIGATION + LIVE SCORING
   ═══════════════════════════════════════════════ */
function nextQuestion() {
  const q = state.questions[state.currentQ];
  state.answers[q.id] = state.selected[0];

  if (state.selectedValue && SCORE_MAP[state.selectedValue]) {
    addScores(state.scores, SCORE_MAP[state.selectedValue]);
  }
  if (q.id === 'section' && SECTION_WEIGHT[state.selected[0]]) {
    addScores(state.scores, SECTION_WEIGHT[state.selected[0]]);
  }

  const branchTriggers = ['level', 'section_match'];
  if (branchTriggers.includes(q.id)) {
    const newQs = buildQuestions(state.answers);
    state.questions = newQs;
    if (q.id === 'level') {
      state.currentQ = 1;
    } else {
      state.currentQ++;
    }
  } else {
    state.currentQ++;
  }

  state.selectedValue = null;

  if (state.currentQ < state.questions.length) {
    renderQuestion(state.currentQ);
    animateCard();
  } else {
    showGradesScreen();
  }
}

function animateCard() {
  const card = document.getElementById('qCard');
  if (!card) return;
  card.style.opacity = '0';
  card.style.transform = 'translateY(10px)';
  requestAnimationFrame(() => {
    card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  });
}

function goBack() {
  if (state.currentQ > 0) {
    state.currentQ--;
    renderQuestion(state.currentQ);
  } else {
    showScreen('welcome');
  }
}

/* ═══════════════════════════════════════════════
   SECTION 11 — GRADES SCREEN
   ═══════════════════════════════════════════════ */
function showGradesScreen() {
  const level = state.answers.level || '';
  const isEarly = ['الأولى ثانوي', 'الثانية ثانوي'].includes(level);

  if (isEarly || !state.answers.section) {
    showScreen('loading');
    setTimeout(generateResults, 1600);
    return;
  }

  const subjects = GRADE_SUBJECTS[state.answers.section] || GRADE_SUBJECTS['علوم تجريبية'];
  const grid = document.getElementById('gradesGrid');
  if (!grid) return;

  grid.innerHTML = '';
  subjects.forEach(sub => {
    const item = document.createElement('div');
    item.className = 'grade-item';
    item.innerHTML = `
      <div class="grade-label">${sub}</div>
      <div class="grade-input-row">
        <input class="grade-input" type="number" min="0" max="20" placeholder="0" id="g_${sub}" />
        <span class="grade-max">/ 20</span>
      </div>`;
    grid.appendChild(item);
  });

  showScreen('grades');
}

function processGrades() {
  document.querySelectorAll('.grade-input').forEach(inp => {
    const val = parseFloat(inp.value);
    if (!isNaN(val)) state.grades[inp.id.replace('g_', '')] = val;
  });
  showScreen('loading');
  setTimeout(generateResults, 1800);
}

/* ═══════════════════════════════════════════════
   SECTION 12 — RESULTS GENERATION (uses real scores)
   ═══════════════════════════════════════════════ */
function generateResults() {
  const a = state.answers;
  const grades = state.grades;
  const vals = Object.values(grades).filter(v => !isNaN(v));
  const avg = vals.length
    ? parseFloat((vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(1))
    : null;

  const profile = buildProfile(a, avg, state.scores);
  renderResults(profile, a, avg);
  showScreen('results');
}

const PROFILE_META = {
  med:   { icon: 'medical',    title: 'الطب والعلوم الصحية' },
  eng:   { icon: 'engineering',title: 'الهندسة' },
  info:  { icon: 'info_tech',  title: 'الإعلامية وهندسة البرمجيات' },
  mech:  { icon: 'mechanic',   title: 'الهندسة الميكانيكية والصناعية' },
  eco:   { icon: 'business',   title: 'الأعمال والتصرف' },
  lit:   { icon: 'law',        title: 'الحقوق والعلوم الإنسانية' },
  teach: { icon: 'teaching',   title: 'التعليم والتكوين' },
  agri:  { icon: 'agri',       title: 'الهندسة الفلاحية والبيئية' },
  voc:   { icon: 'vocational', title: 'التكوين المهني المتخصص' },
};

/* ═══════════════════════════════════════════════
   SECTION 13 — PROFILE BUILDER (LEGAL DATA INSIDE)
   ═══════════════════════════════════════════════ */
function buildProfile(a, avg, scores) {
  const {
    level = '', section = '', duration = '', financial = '',
    abroad = '', bac_score = '', section_match = '',
    effort_math = '', vocational_open = ''
  } = a;

  const isPostBac = level === 'حصلت على الباكالوريا';
  const wantsFast  = duration.startsWith('1');
  const refusesMath = effort_math === 'لا، أُفضّل تجنّب هذا المسار';
  const lovesVoc   = vocational_open === 'نعم تماماً، أُفضّل العمل بيدي';
  const highBac    = bac_score.includes('16');
  const midBac     = bac_score.includes('14') || bac_score.includes('12');
  const isCrisis   = section_match === 'لا، أُجبرت على هذه الشعبة';

  const adjustedScores = { ...scores };
  if (refusesMath) {
    adjustedScores.eng = Math.max(0, adjustedScores.eng - 8);
    adjustedScores.med = Math.max(0, adjustedScores.med - 5);
    adjustedScores.info = Math.max(0, adjustedScores.info - 4);
  }
  if (lovesVoc) {
    adjustedScores.voc += 10;
    adjustedScores.mech += 4;
  }
  if (wantsFast) {
    adjustedScores.voc += 6;
  }

  const ranked = PROFILES
    .map(p => ({ key: p, score: adjustedScores[p] || 0 }))
    .sort((x, y) => y.score - x.score)
    .filter(p => p.score > 0);

  const topProfiles = ranked.slice(0, 3);
  if (topProfiles.length === 0) topProfiles.push({ key: 'voc', score: 1 });

  const paths = topProfiles.map(p => buildPathCard(p.key, { highBac, midBac, wantsFast, section, isPostBac }));

  let legalWarning = null;
  if (TRANSFER_LAW[section] && level === 'الأولى ثانوي') {
    const rule = TRANSFER_LAW[section];
    legalWarning = `تنبيه قانوني: شعبة "${section}" لا يمكنها قانونياً الانتقال إلى الشعب العلمية أو التقنية بعد الثانية ثانوي. ${rule.reason}. المعبر الوحيد المتاح: ${rule.allowed.join('، ') || 'لا يوجد معبر آخر'}.`;
  }

  let crisisNote = null;
  if (isCrisis) {
    const reason = a.crisis_reason || '';
    if (reason.includes('صعبة')) {
      crisisNote = 'بما أن المواد صعبة عليك فعلياً، الأولوية هي تثبيت معدلك أولاً قبل التفكير في تغيير الشعبة. تقدّم بمطلب كتابي معلل لإدارة المعهد قبل نهاية الأسبوع الثاني من أوت، مرفقاً ببطاقات الأعداد.';
    } else if (reason.includes('سهلة')) {
      crisisNote = 'المواد سهلة لكنها لا تثيرك — هذا مختلف عن "الفشل الأكاديمي". القانون يسمح بمطلب إعادة توجيه معلل إلى إدارة المعهد، لكن المؤسسة تشترط إثبات قدرتك على تدارك النقص في مواد الشعبة الجديدة التي لم تدرسها.';
    } else if (reason.includes('العائلة')) {
      crisisNote = 'القرار العائلي محترم، لكن نجاحك الدراسي مرتبط بقناعتك أنت. حاول حواراً صريحاً مع العائلة مدعوماً بنتائجك الفعلية ومستشار التوجيه في معهدك كطرف محايد.';
    } else {
      crisisNote = 'الإدراك المتأخر شائع جداً ولا يعني فشلاً. آخر أجل لتقديم مطلب إعادة التوجيه إلى إدارة المعهد الثانوي هو نهاية الأسبوع الثاني من شهر أوت — تحرّك بسرعة إذا كنت جاداً.';
    }
  }

  let financialTip = null;
  if (financial.includes('بسرعة') || financial.includes('منح')) {
    financialTip = {
      type: financial.includes('منح') ? 'steel' : 'gold',
      text: financial.includes('منح')
        ? 'منح حقيقية متاحة: DAAD الألمانية (مجانية، تشمل المعيشة)، Erasmus+ للتبادل الجامعي، برنامج Türkiye Bursları التركي (شامل بالكامل).'
        : 'التكوين المهني عبر ATFP أو ISET الإجازة التطبيقية (3 سنوات) مجاني تقريباً ويفتح باب العمل بسرعة حقيقية، خاصة في الميكانيك والكهرباء والإعلامية.',
    };
  }

  let abroadTip = null;
  if (abroad === 'نعم، هذا هدفي الأساسي') {
    abroadTip = 'للدراسة بالخارج: ألمانيا عبر DAAD (الأرخص والأكثر جدية)، فرنسا عبر Campus France، تركيا عبر Türkiye Bursları. ابدأ الإجراءات سنة كاملة قبل التسجيل المستهدف.';
  }

  const scoreFormulaCard = isPostBac ? SCORE_FORMULA_NOTE : null;

  const steps = buildSteps(a, avg, highBac, wantsFast, isCrisis);
  const topPath = paths[0];
  const mainDesc = buildMainDesc(a, avg, topPath, isCrisis);

  return { paths, steps, mainDesc, financialTip, abroadTip, legalWarning, crisisNote, scoreFormulaCard, avg, isCrisis };
}

function buildPathCard(key, ctx) {
  const { highBac, wantsFast } = ctx;

  const CARDS = {
    med: {
      desc: 'كليات الطب: تونس، المنستير، سوسة، صفاقس، قابس — مناظرة وطنية موحدة',
      tags: [{ label: 'طب', cls: 'ember' }, { label: 'صيدلة', cls: 'ember' }, { label: 'طب أسنان', cls: 'ember' }, { label: '7 سنوات', cls: 'gold' }],
      note: 'الانتقاء الأولي: 75% معدل الامتحان الوطني + 25% معدل الامتحان الجهوي. عتبة الانتقاء التاريخية حوالي 12/20 لكنها تتغيّر سنوياً حسب عدد المترشحين.',
    },
    eng: {
      desc: highBac
        ? 'مرحلة تحضيرية (IPEIT/IPEIS) ثم مناظرة وطنية للمدارس الهندسية العمومية (ENIT، INSAT، Sup\'Com)'
        : 'إجازة علمية ثم مناظرة بالملفات للالتحاق بمرحلة هندسية، أو مدرسة هندسة خاصة مباشرة',
      tags: [{ label: 'INSAT', cls: 'ember' }, { label: 'ENIT', cls: 'ember' }, { label: '5-6 سنوات', cls: 'gold' }],
      note: 'في مناظرة المتفوقين (دورة جوان)، شرط الدخول معدل باك فوق 16/20 لكل الشعب العلمية والتقنية. خارج هذه الدورة المسار أطول لكن متاح للجميع.',
    },
    info: {
      desc: 'INSAT، ISI (إجازة وطنية في الإعلامية)، أو ISET (إجازة تطبيقية أسرع)',
      tags: [{ label: 'INSAT', cls: 'ember' }, { label: 'ISI', cls: 'ember' }, { label: wantsFast ? 'ISET' : 'مهندس', cls: 'steel' }],
      note: 'القطاع الأكثر طلباً في سوق العمل التونسي حالياً، محلياً وللعمل عن بُعد لشركات أجنبية. ISET (3 سنوات) خيار سريع وعملي جداً.',
    },
    mech: {
      desc: 'ISET (هندسة ميكانيكية أو كهربائية) أو إجازة تطبيقية في الصيانة الصناعية',
      tags: [{ label: 'ISET', cls: 'steel' }, { label: 'صناعة', cls: 'gold' }, { label: '3 سنوات', cls: 'moss' }],
      note: 'خلفية علوم تقنية ميزة مباشرة هنا. الصناعة الميكانيكية والكهربائية بتونس بها طلب مستمر على اليد العاملة المؤهلة.',
    },
    eco: {
      desc: highBac
        ? 'IHEC قرطاج (أعلى مدرسة تصرف بتونس) عبر مناظرة تنافسية جداً'
        : 'FSEG أو ISG — قبول مباشر بمعدل الباك دون مناظرة',
      tags: [{ label: highBac ? 'IHEC' : 'FSEG', cls: 'ember' }, { label: 'ISG', cls: 'steel' }],
      note: 'IHEC تتطلب معدلاً مرتفعاً ومناظرة صعبة جداً. FSEG وISG بديل واقعي وقبولهما مباشر.',
    },
    lit: {
      desc: 'كليات الحقوق (تونس، سوسة، صفاقس) أو كليات الآداب — قبول مباشر بالباك',
      tags: [{ label: 'حقوق', cls: 'steel' }, { label: 'آداب', cls: 'steel' }, { label: 'دبلوماسية', cls: 'gold' }],
      note: 'بعد الإجازة: محاماة عبر هيئة المحامين، أو مناظرة المعهد الأعلى للقضاء (تنافسية جداً)، أو إدارة عمومية.',
    },
    teach: {
      desc: 'ISEFC أو المدرسة العليا للأساتذة — مناظرة الدخول ثم مناظرة CAPES بعد التخرج',
      tags: [{ label: 'ISEFC', cls: 'moss' }, { label: 'CAPES', cls: 'gold' }, { label: 'وظيفة مضمونة', cls: 'ember' }],
      note: 'مسار مستقر مع وظيفة حكومية مضمونة بعد اجتياز مناظرة التوظيف الرسمية.',
    },
    agri: {
      desc: 'INAT (تونس) أو ESAK (القيروان) — مناظرة دخول',
      tags: [{ label: 'INAT', cls: 'moss' }, { label: 'بيئة', cls: 'moss' }, { label: '5 سنوات', cls: 'gold' }],
      note: 'قطاع في نمو مع اهتمام متزايد بالأمن الغذائي والطاقة المتجددة.',
    },
    voc: {
      desc: 'مراكز ATFP (التكوين المهني) — مؤهل تقني سامي، BTS، أو شهادة كفاءة مهنية',
      tags: [{ label: 'ATFP', cls: 'moss' }, { label: 'BTS', cls: 'moss' }, { label: '1-2 سنة', cls: 'ember' }],
      note: 'ليس "الخيار الأخير" — مسار مختصر مباشر لسوق العمل بشهادة معترف بها رسمياً، خاصة في الميكانيك والكهرباء والإعلامية.',
    },
  };

  const meta = PROFILE_META[key] || PROFILE_META.voc;
  const card = CARDS[key] || CARDS.voc;
  return { icon: meta.icon, title: meta.title, ...card };
}

function buildMainDesc(a, avg, topPath, isCrisis) {
  const { level, section, prob_approach } = a;
  let txt = '';

  if (isCrisis) {
    txt = 'بما أنك أشرت إلى عدم رضاك عن شعبتك الحالية، هذا التحليل يركّز أولاً على إدارة الوضع قبل أي توصية أخرى. ';
  } else if (['الأولى ثانوي', 'الثانية ثانوي'].includes(level)) {
    txt = 'بناءً على سلوكك الفعلي في الأسئلة السابقة (لا على ما تظن أنك تحبه)، ';
  } else if (section) {
    txt = `بناءً على شعبة ${section}${avg ? ` ومعدلك ${avg}/20` : ''} وسلوكك في حل المشكلات، `;
  }

  txt += `النتيجة الأعلى وزناً في محرك النقاط هي "${topPath.title}".`;

  if (prob_approach === 'أكتب معادلة أو أرقام لأحلل الموقف') {
    txt += ' تفكيرك التحليلي بالأرقام نقطة قوة حقيقية لهذا المسار.';
  } else if (prob_approach === 'أجرّب بيدي مباشرة وأرى ماذا يحدث') {
    txt += ' ميلك العملي اليدوي هو بالضبط ما يحتاجه هذا المجال.';
  }

  return txt;
}

function buildSteps(a, avg, highBac, wantsFast, isCrisis) {
  const { level } = a;
  const steps = [];

  if (isCrisis) {
    steps.push({ n: '1', special: false, title: 'لا تتخذ قراراً عاطفياً الآن', desc: 'افصل بين "أنا غاضب من القرار" و"هذا القرار خاطئ فعلياً" — الأول يمر، الثاني يحتاج عملاً.' });
    steps.push({ n: '2', special: false, title: 'اجمع وثائقك أولاً', desc: 'بطاقات أعداد الأولى والثانية ثانوي ضرورية لأي مطلب إعادة توجيه رسمي.' });
    steps.push({ n: '3', special: false, title: 'استشر مستشار التوجيه قبل أي قرار', desc: 'هو الوحيد القادر على تقييم حظوظك الفعلية في مطلب إعادة التوجيه.' });
  } else if (['الأولى ثانوي', 'الثانية ثانوي'].includes(level)) {
    steps.push({ n: '1', special: false, title: 'ركّز على معدلك الآن، لا على "الحلم"', desc: 'معدل الأولى والثانية يحدد تلقائياً أي الشعب ستفتح أمامك في الثالثة.' });
    steps.push({ n: '2', special: false, title: 'افحص سلوكك لا أقوالك', desc: 'ما اخترته في هذا الاختبار (الفيديوهات، وقت الفراغ) أصدق من أي إجابة مباشرة كنت ستعطيها.' });
    steps.push({ n: '3', special: false, title: 'استشر مستشار التوجيه في ثانويتك', desc: 'خدمة مجانية ومتاحة في كل ثانوية تونسية.' });
  } else if (level === 'الثالثة ثانوي') {
    steps.push({ n: '1', special: false, title: 'افهم القانون قبل أن تختار', desc: 'بعض المعابر بين الشعب مغلقة قانونياً (مثلاً اقتصاد لا يمكنه الانتقال لعلوم بسبب فجوة الفيزياء وعلوم الحياة).' });
    steps.push({ n: '2', special: false, title: 'لا تختر الرياضيات لأنها "مرموقة"', desc: 'فلتر الجهد الذي أجبت عليه أهم من أي اعتبار اجتماعي.' });
    steps.push({ n: '3', special: false, title: 'راجع طاقة استيعاب المؤسسات مسبقاً', desc: 'دليل التوجيه الجامعي السنوي (orientation.tn) يعرض عتبات الانتقاء الفعلية للسنوات السابقة.' });
  } else if (level === 'الرابعة ثانوي (باكالوريا)') {
    steps.push({ n: '1', special: false, title: 'معدل الباك هو 5× في المعادلة الرسمية', desc: highBac ? 'معدلك المرتفع يعطيك أفضلية حقيقية في صيغة Score الرسمية.' : 'كل نقطة إضافية تُضرب في 5 — لا تستهن بأي مادة.' });
    steps.push({ n: '2', special: false, title: 'افهم معادلة Score مبكراً', desc: 'T = (معدلك × 5) + صيغة خاصة بكل شعبة جامعية + Bonus جغرافي 7% إن اخترت ولايتك.' });
    steps.push({ n: '3', special: false, title: wantsFast ? 'ATFP يقبل التسجيل المباشر دون مناظرة معقدة' : 'راجع orientation.tn فور ظهور النتائج', desc: wantsFast ? 'مسار سريع وحقيقي لسوق العمل.' : 'دورة المتفوقين تبدأ أولاً (للمعدلات فوق 16) ثم الدورة الرئيسية.' });
  } else if (level === 'حصلت على الباكالوريا') {
    steps.push({ n: '1', special: false, title: 'سجّل على orientation.tn في موعدها', desc: 'الموقع الرسمي الوحيد للتوجيه الجامعي العمومي في تونس.' });
    steps.push({ n: '2', special: false, title: 'استغل الـ Bonus الجغرافي', desc: 'اختيار مؤسسة في ولايتك يضيف 7% فعلياً لمجموع نقاطك — معلومة قليل من يعرفها.' });
    steps.push({ n: '3', special: false, title: 'ضع خططاً متعددة فعلية لا وهمية', desc: 'خيار طموح بناءً على Score المتوقع، خيار واقعي، وخيار مضمون — لا تراهن كل شيء على خيار واحد.' });
  }

  steps.push({ n: 'link', special: true, title: 'orientation.tn — المرجع الرسمي الوحيد', desc: 'كل معدلات الانتقاء والمواعيد الرسمية تُنشر هناك فقط، وليس في أي موقع آخر.' });
  return steps;
}

/* ═══════════════════════════════════════════════
   SECTION 14 — RENDER RESULTS (with legal cards)
   ═══════════════════════════════════════════════ */
function renderResults(profile, a, avg) {
  const header = document.getElementById('resultsHeader');
  if (header) {
    header.innerHTML = `
      <div class="res-eyebrow">${IC.check}<span>نتيجة محرك النقاط الموزون</span></div>
      <h1 class="res-title">مسارك الأعلى توافقاً: ${profile.paths[0].title}</h1>
      <p class="res-desc">${profile.mainDesc}</p>
      ${avg ? `<p style="margin-top:12px;font-size:0.78rem;color:var(--text-muted)">معدلك التقريبي: <span style="color:var(--text-primary);font-family:var(--font-en);font-weight:600">${avg}/20</span></p>` : ''}
    `;
  }

  let html = '';

  if (profile.crisisNote) {
    html += `<div class="info-card warning" style="margin-bottom:14px">
      <span class="info-card-icon">${IC.warning}</span>
      <span><strong>إدارة الأزمة أولاً:</strong> ${profile.crisisNote}</span>
    </div>`;
  }

  if (profile.legalWarning) {
    html += `<div class="info-card warning" style="margin-bottom:14px">
      <span class="info-card-icon">${IC.scale}</span>
      <span>${profile.legalWarning}</span>
    </div>`;
  }

  if (profile.scoreFormulaCard) {
    html += `<div class="info-card steel" style="margin-bottom:14px">
      <span class="info-card-icon">${IC.target}</span>
      <span>${profile.scoreFormulaCard}</span>
    </div>`;
  }

  if (Object.keys(state.grades).length > 0) {
    html += `<div class="res-section"><div class="res-section-title">ملفّك الدراسي</div>`;
    for (const [sub, val] of Object.entries(state.grades)) {
      const pct = Math.round((val / 20) * 100);
      const color = val >= 14 ? 'var(--gold-pale)' : val >= 10 ? 'var(--ember)' : '#c0392b';
      html += `<div class="score-row">
        <span class="score-subject">${sub}</span>
        <div class="score-bar-wrap"><div class="score-bar-fill" style="width:${pct}%;background:${color}"></div></div>
        <span class="score-val">${val}/20</span>
      </div>`;
    }
    html += `</div>`;
  }

  html += `<div class="res-section"><div class="res-section-title">المسارات المرتّبة حسب محرك النقاط</div>`;
  profile.paths.forEach(p => {
    const tagsHtml = p.tags.map(t => `<span class="tag tag-${t.cls}">${t.label}</span>`).join('');
    html += `<div class="path-card">
      <div class="path-card-head">
        <div class="path-icon">${IC[p.icon] || IC.default}</div>
        <div class="path-info"><h3>${p.title}</h3><p>${p.desc}</p></div>
      </div>
      <div class="path-tags">${tagsHtml}</div>
      ${p.note ? `<div class="path-note"><span class="path-note-icon">${IC.info}</span><span>${p.note}</span></div>` : ''}
    </div>`;
  });
  html += `</div>`;

  if (profile.financialTip) {
    html += `<div class="info-card ${profile.financialTip.type}">
      <span class="info-card-icon">${IC.money}</span><span>${profile.financialTip.text}</span>
    </div>`;
  }
  if (profile.abroadTip) {
    html += `<div class="info-card steel">
      <span class="info-card-icon">${IC.globe}</span><span>${profile.abroadTip}</span>
    </div>`;
  }

  if (profile.steps.length > 0) {
    html += `<div class="res-section"><div class="res-section-title">خطواتك القادمة</div><div class="steps-list">`;
    profile.steps.forEach(s => {
      html += `<div class="step-item">
        <div class="step-num ${s.special ? 'special' : ''}">${s.special ? IC.globe : s.n}</div>
        <div class="step-body"><h4>${s.title}</h4><p>${s.desc}</p></div>
      </div>`;
    });
    html += `</div></div>`;
  }

  html += `<div class="info-card warning" style="margin-bottom:8px">
    <span class="info-card-icon" style="color:var(--gold)">${IC.warning}</span>
    <span>هذا التوجيه استشاري لا رسمي. المرجع الوحيد المُلزم قانونياً هو <strong>orientation.tn</strong> ومستشار التوجيه في مؤسستك.</span>
  </div>`;

  const body = document.getElementById('resultsBody');
  if (body) {
    body.innerHTML = html;
    setTimeout(() => {
      body.querySelectorAll('.score-bar-fill').forEach(b => {
        const w = b.style.width;
        b.style.width = '0';
        requestAnimationFrame(() => { b.style.width = w; });
      });
    }, 100);
  }
}

/* ═══════════════════════════════════════════════
   SECTION 15 — INIT
   ═══════════════════════════════════════════════ */
function startGuidance() {
  state.answers = {};
  state.grades = {};
  state.currentQ = 0;
  state.selected = [];
  state.selectedValue = null;
  state.scores = zeroScores();
  state.questions = buildQuestions({});
  showScreen('question');
  renderQuestion(0);
}

function restart() {
  state = { screen: 'welcome', currentQ: 0, questions: [], answers: {}, selected: [], selectedValue: null, grades: {}, scores: zeroScores() };
  showScreen('welcome');
}

document.addEventListener('DOMContentLoaded', () => {
  const btnStart = document.getElementById('btn-start');
  if (btnStart) btnStart.addEventListener('click', startGuidance);

  const btnNext = document.getElementById('btn-next');
  if (btnNext) btnNext.addEventListener('click', nextQuestion);

  const btnBack = document.getElementById('btn-back');
  if (btnBack) btnBack.addEventListener('click', goBack);

  const btnBackGrades = document.getElementById('btn-back-grades');
  if (btnBackGrades) btnBackGrades.addEventListener('click', () => {
    showScreen('question');
    renderQuestion(state.currentQ);
  });

  const btnGrades = document.getElementById('btn-process-grades');
  if (btnGrades) btnGrades.addEventListener('click', processGrades);

  const btnRestart = document.getElementById('btn-restart');
  if (btnRestart) btnRestart.addEventListener('click', restart);
});
