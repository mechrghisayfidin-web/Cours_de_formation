
/* ═══════════════════════════════════════════════════════════
   TOGGLE SCRIPT
   ═══════════════════════════════════════════════════════════ */
function toggleToFooter() {
  document.getElementById('main-content-section').classList.remove('visible-section');
  document.getElementById('main-content-section').classList.add('hidden-section');
  document.getElementById('footer-content-section').classList.remove('hidden-section');
  document.getElementById('footer-content-section').classList.add('visible-section');
  document.getElementById('backToMainBtn').classList.add('visible');
  window.scrollTo(0, 0);
}

function toggleToMain() {
  document.getElementById('footer-content-section').classList.remove('visible-section');
  document.getElementById('footer-content-section').classList.add('hidden-section');
  document.getElementById('main-content-section').classList.remove('hidden-section');
  document.getElementById('main-content-section').classList.add('visible-section');
  document.getElementById('backToMainBtn').classList.remove('visible');
  window.scrollTo(0, 0);
}



/* ═══════════════════════════════════════════════════════════
   MAIN PROJECT JAVASCRIPT
   ═══════════════════════════════════════════════════════════ */

function buildQuestions(answers) {
  const level = answers.level || '';
  const isEarlySecondary = ['السنة الأولى ثانوي', 'السنة الثانية ثانوي'].includes(level);
  const hasSection = !isEarlySecondary;
  const isPostBac = level === 'حصلت على البكالوريا';

  const qs = [];

  qs.push({
    id: 'level',
    text: 'في أي مرحلة دراسية أنت الآن؟',
    hint: 'هذا يحدد نوع التوجيه الذي ستحصل عليه',
    type: 'single',
    options: [
      { icon: '1️⃣', label: 'السنة الأولى ثانوي' },
      { icon: '2️⃣', label: 'السنة الثانية ثانوي' },
      { icon: '3️⃣', label: 'السنة الثالثة ثانوي' },
      { icon: '4️⃣', label: 'السنة الرابعة ثانوي (بكالوريا)' },
      { icon: '🎓', label: 'حصلت على البكالوريا' },
    ]
  });

  if (isEarlySecondary) {
    qs.push({
      id: 'fav_subject_type',
      text: 'أي نوع من المواد تجدها ممتعة وسهلة عليك؟',
      hint: '✅ اختر ما ينطبق عليك أكثر',
      type: 'multi',
      options: [
        { icon: '🔢', label: 'الرياضيات والمنطق الرياضي' },
        { icon: '🧪', label: 'العلوم (أحياء، فيزياء، كيمياء)' },
        { icon: '📝', label: 'اللغات والتعبير الكتابي' },
        { icon: '📖', label: 'التاريخ والجغرافيا والفلسفة' },
        { icon: '💻', label: 'الإعلامية والتكنولوجيا' },
        { icon: '🎨', label: 'الفنون والموسيقى' },
        { icon: '💰', label: 'الاقتصاد والتصرف' },
      ]
    });
  }

  if (hasSection) {
    qs.push({
      id: 'section',
      text: isPostBac
        ? 'ما كان قسمك في الباكالوريا؟'
        : 'ما هو قسمك الدراسي الحالي؟',
      hint: isPostBac ? 'هذا يحدد المسارات المتاحة لك' : 'إذا لم تحدد بعد، اختر الأقرب لميولاتك',
      type: 'single',
      options: [
        { icon: '🔬', label: 'علوم تجريبية' },
        { icon: '📐', label: 'رياضيات' },
        { icon: '💻', label: 'تقنية' },
        { icon: '💰', label: 'اقتصاد وتصرف' },
        { icon: '📚', label: 'آداب' },
        { icon: '🎨', label: 'فنون' },
        { icon: '🕌', label: 'علوم إسلامية' },
      ]
    });
  }

  if (isPostBac) {
    qs.push({
      id: 'bac_score',
      text: 'ما هو معدلك في شهادة الباكالوريا؟',
      hint: 'المعدل يحدد مباشرة المؤسسات التي يمكنك التسجيل فيها',
      type: 'single',
      options: [
        { icon: '🏆', label: 'أكثر من 17/20 (مع مرتبة شرف)' },
        { icon: '⭐', label: 'بين 15 و 17/20' },
        { icon: '✅', label: 'بين 12 و 15/20' },
        { icon: '📌', label: 'بين 10 و 12/20' },
      ]
    });
  }

  qs.push({
    id: 'thinking_style',
    text: 'عندما تواجه مشكلة، كيف تتعامل معها عادةً؟',
    hint: 'هذا يكشف طريقة تفكيرك الحقيقية',
    type: 'single',
    options: [
      { icon: '🔢', label: 'أحللها بأرقام ومعادلات — أحب الحلول الدقيقة' },
      { icon: '🔬', label: 'أجرب وأقيس — أريد أن أرى النتيجة بنفسي' },
      { icon: '🗣️', label: 'أتحدث مع الناس وأجمع آراء — الحل الجماعي أفضل' },
      { icon: '📝', label: 'أكتب وأنظم أفكاري — أحب الترتيب والتخطيط' },
      { icon: '🎨', label: 'أبتكر حلاً مختلفاً وإبداعياً — الطرق المعتادة تمل' },
      { icon: '📚', label: 'أبحث وأقرأ حتى أفهم كل التفاصيل' },
    ]
  });

  qs.push({
    id: 'study_duration',
    text: 'كم سنة إضافية بعد الباك أنت مستعد لدراستها؟',
    hint: 'كن صريحاً — هذا يؤثر مباشرة على اختياراتك',
    type: 'single',
    options: [
      { icon: '⚡', label: '1-2 سنة فقط (ISET، BTS)' },
      { icon: '📗', label: '3 سنوات (إجازة تطبيقية)' },
      { icon: '📘', label: '4-5 سنوات (ماستر، هندسة)' },
      { icon: '🏥', label: '7-10 سنوات (الطب، الصيدلة، طب الأسنان)' },
      { icon: '🔭', label: 'أكثر من 8 سنوات (دكتوراه، بحث)' },
    ]
  });

  qs.push({
    id: 'work_env',
    text: 'في أي بيئة تتخيل نفسك تعمل يومياً في المستقبل؟',
    hint: 'اختر الأقرب لشخصيتك',
    type: 'single',
    options: [
      { icon: '🏥', label: 'مستشفى أو عيادة — مع المرضى' },
      { icon: '🏗️', label: 'ورشة أو مشروع ميداني — بناء وتنفيذ' },
      { icon: '💻', label: 'مكتب أمام شاشة — برمجة أو تحليل' },
      { icon: '🎤', label: 'قاعة أو مسرح — تدريس أو إعلام' },
      { icon: '📊', label: 'شركة أو مؤسسة — تسيير وقرارات' },
      { icon: '🔬', label: 'مختبر أو جامعة — بحث وتطوير' },
      { icon: '🌍', label: 'السفر والعمل في بيئات متنوعة' },
    ]
  });

  qs.push({
    id: 'financial',
    text: 'ما وضعك من الناحية الاقتصادية؟',
    hint: 'هذا يساعدنا في اقتراح مسارات واقعية ومناسبة',
    type: 'single',
    options: [
      { icon: '✅', label: 'عائلتي قادرة على دعم دراسة طويلة' },
      { icon: '⏳', label: 'أحتاج للعمل بسرعة ولكن أريد شهادة' },
      { icon: '🔍', label: 'أبحث عن منح دراسية أو تكوين مجاني' },
      { icon: '🤝', label: 'أفضل التكوين المزدوج (دراسة + عمل)' },
    ]
  });

  qs.push({
    id: 'abroad',
    text: 'هل تفكر جدياً في الدراسة أو العمل خارج تونس؟',
    hint: 'الجواب الصادق يغير التوصيات',
    type: 'single',
    options: [
      { icon: '✈️', label: 'نعم، هذا هدفي الأساسي' },
      { icon: '🔀', label: 'أدرس في تونس وأعمل بالخارج لاحقاً' },
      { icon: '🏠', label: 'لا، أريد البقاء والمساهمة في تونس' },
      { icon: '🤷', label: 'لم أحدد بعد' },
    ]
  });

  qs.push({
    id: 'role_model',
    text: 'أي من هؤلاء يمثّل نموذجاً للمهنة التي تحلم بها؟',
    hint: 'اختر الأقرب لتطلعاتك حتى لو لم يكن دقيقاً 100%',
    type: 'single',
    options: [
      { icon: '👨‍⚕️', label: 'طبيب أو ممرض — ينقذ الأرواح' },
      { icon: '👨‍💻', label: 'مهندس أو مطور — يبني التكنولوجيا' },
      { icon: '👨‍🏫', label: 'أستاذ أو مدرّب — ينقل المعرفة' },
      { icon: '👨‍⚖️', label: 'محامٍ أو قاضٍ — يدافع عن الحق' },
      { icon: '👨‍💼', label: 'مدير أو رجل أعمال — يقود ويبتكر' },
      { icon: '🎨', label: 'فنان أو صحفي — يعبّر ويؤثر' },
      { icon: '🔬', label: 'باحث أو أستاذ جامعي — يكشف الحقائق' },
      { icon: '🌿', label: 'مهندس فلاحي أو بيئي — يحافظ على الطبيعة' },
    ]
  });

  return qs;
}

let QUESTIONS = buildQuestions({});

const GRADE_SUBJECTS = {
  'sciences': ['الرياضيات', 'العلوم الطبيعية', 'الفيزياء والكيمياء', 'العربية', 'الفرنسية'],
  'math': ['الرياضيات', 'الفيزياء والكيمياء', 'الإعلامية', 'العربية', 'الفرنسية'],
  'tech': ['العلوم التقنية', 'الرياضيات', 'الفيزياء', 'الإعلامية', 'العربية'],
  'eco': ['الاقتصاد', 'الرياضيات', 'التصرف', 'العربية', 'الفرنسية'],
  'letters': ['العربية', 'الفرنسية', 'الفلسفة', 'التاريخ والجغرافيا', 'لغة أجنبية'],
  'arts': ['الفنون', 'العربية', 'الفرنسية', 'التاريخ', 'الفلسفة'],
  'islamic': ['العلوم الإسلامية', 'العربية', 'الفلسفة', 'الفرنسية', 'التاريخ'],
};

let state = {
  currentQ: 0,
  answers: {},
  grades: {},
  selectedOptions: [],
};

function startGuidance() {
  QUESTIONS = buildQuestions({});
  showScreen('screen-question');
  renderQuestion(0);
  updateProgress(0, QUESTIONS.length + 2);
}

function restart() {
  state = { currentQ: 0, answers: {}, grades: {}, selectedOptions: [] };
  QUESTIONS = buildQuestions({});
  updateProgress(0, QUESTIONS.length + 2);
  document.getElementById('progressLabel').textContent = 'البداية';
  showScreen('screen-welcome');
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function updateProgress(current, total) {
  const pct = Math.round((current / total) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressLabel').textContent = pct + '%';
}

function renderQuestion(index) {
  const q = QUESTIONS[index];
  state.selectedOptions = Array.isArray(state.answers[q.id])
    ? [...state.answers[q.id]]
    : (state.answers[q.id] ? [state.answers[q.id]] : []);

  document.getElementById('qBadgeText').textContent = 'السؤال ' + (index + 1) + ' من ' + QUESTIONS.length;
  document.getElementById('qText').textContent = q.text;
  document.getElementById('qHint').textContent = q.hint || '';

  const optDiv = document.getElementById('qOptions');
  optDiv.innerHTML = '';

  if (q.type === 'multi') {
    const multiInfo = document.createElement('div');
    multiInfo.className = 'multi-info';
    multiInfo.textContent = '✅ يمكنك اختيار أكثر من خيار';
    optDiv.appendChild(multiInfo);
  }

  const optionsWrap = document.createElement('div');
  optionsWrap.className = 'options';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (q.type === 'multi' && state.selectedOptions.includes(opt.label)) {
      btn.classList.add('multi-selected');
    } else if (q.type === 'single' && state.selectedOptions[0] === opt.label) {
      btn.classList.add('selected');
    }
    btn.innerHTML = '<div class="opt-icon">' + opt.icon + '</div><div class="opt-label">' + opt.label + '</div>';
    btn.onclick = function() { selectOption(opt.label, q.type, btn, optionsWrap); };
    optionsWrap.appendChild(btn);
  });

  optDiv.appendChild(optionsWrap);
  updateNextBtn();
}

function selectOption(label, type, btn, wrap) {
  if (type === 'single') {
    wrap.querySelectorAll('.option-btn').forEach(function(b) { b.classList.remove('selected'); });
    btn.classList.add('selected');
    state.selectedOptions = [label];
  } else {
    if (btn.classList.contains('multi-selected')) {
      btn.classList.remove('multi-selected');
      state.selectedOptions = state.selectedOptions.filter(function(s) { return s !== label; });
    } else {
      btn.classList.add('multi-selected');
      state.selectedOptions.push(label);
    }
  }
  updateNextBtn();
}

function updateNextBtn() {
  document.getElementById('nextBtn').disabled = state.selectedOptions.length === 0;
}

function nextQuestion() {
  const q = QUESTIONS[state.currentQ];
  state.answers[q.id] = q.type === 'multi' ? [...state.selectedOptions] : state.selectedOptions[0];

  if (q.id === 'level') {
    QUESTIONS = buildQuestions(state.answers);
    state.currentQ = 1;
  } else {
    state.currentQ++;
  }

  updateProgress(state.currentQ, QUESTIONS.length + 2);

  if (state.currentQ < QUESTIONS.length) {
    renderQuestion(state.currentQ);
  } else {
    showGradesScreen();
  }
}

function getSubjectsBySection(section) {
  const map = {
    'علوم تجريبية': 'sciences',
    'رياضيات': 'math',
    'تقنية': 'tech',
    'اقتصاد وتصرف': 'eco',
    'آداب': 'letters',
    'فنون': 'arts',
    'علوم إسلامية': 'islamic',
  };
  return GRADE_SUBJECTS[map[section] || 'sciences'];
}

function showGradesScreen() {
  const level = state.answers.level || '';
  const isEarly = ['السنة الأولى ثانوي', 'السنة الثانية ثانوي'].includes(level);

  if (isEarly || !state.answers.section) {
    showScreen('screen-loading');
    updateProgress(QUESTIONS.length + 2, QUESTIONS.length + 2);
    setTimeout(function() { generateResults(); }, 1500);
    return;
  }

  const qCard = document.querySelector('#screen-grades .q-card .q-text');
  if (qCard) {
    if (level === 'حصلت على البكالوريا') {
      qCard.textContent = 'ما كانت معدلاتك التقريبية في السنة الأخيرة (أو في الباكالوريا)؟';
    } else {
      qCard.textContent = 'ما معدلاتك التقريبية في المواد الأساسية هذه السنة؟';
    }
  }

  const subjects = getSubjectsBySection(state.answers.section);
  const grid = document.getElementById('subjectsGrid');
  grid.innerHTML = '';

  subjects.forEach(function(sub) {
    const wrap = document.createElement('div');
    wrap.className = 'subject-input-wrap';
    wrap.innerHTML = '<div class="subject-name">' + sub + '</div><div class="subject-score"><input class="score-num" type="number" min="0" max="20" placeholder="--" id="grade_' + sub + '" /><span class="score-max">/ 20</span></div>';
    grid.appendChild(wrap);
  });

  showScreen('screen-grades');
  updateProgress(QUESTIONS.length + 1, QUESTIONS.length + 2);
}

function processGrades() {
  const inputs = document.querySelectorAll('.score-num');
  inputs.forEach(function(inp) {
    if (inp.value) state.grades[inp.id.replace('grade_', '')] = parseFloat(inp.value);
  });

  showScreen('screen-loading');
  updateProgress(QUESTIONS.length + 2, QUESTIONS.length + 2);

  setTimeout(function() { generateResults(); }, 1800);
}

function generateResults() {
  const a = state.answers;
  const grades = state.grades;

  const vals = Object.values(grades).filter(function(v) { return !isNaN(v) && v !== ''; });
  const avg = vals.length ? (vals.reduce(function(s, v) { return s + v; }, 0) / vals.length).toFixed(1) : null;

  const profile = buildProfile(a, avg);
  renderResults(profile, a, avg);
  showScreen('screen-results');
}

function buildProfile(a, avg) {
  const level = a.level || '';
  const section = a.section || '';
  const roleModel = a.role_model || '';
  const thinking = a.thinking_style || '';
  const duration = a.study_duration || '';
  const financial = a.financial || '';
  const abroad = a.abroad || '';
  const bacScore = a.bac_score || '';
  const favSubjects = a.fav_subject_type || [];

  let paths = [];

  const wantsFast = duration === '1-2 سنة فقط (ISET، BTS)';
  const needsMoney = financial.includes('بسرعة') || financial.includes('منح');
  const highBac = bacScore.includes('17') || bacScore.includes('15');

  if (roleModel.includes('طبيب')) {
    paths.push({
      emoji: '👨‍⚕️',
      title: 'الطب والعلوم الصحية',
      desc: 'كلية الطب بتونس، المنستير، سوسة، صفاقس أو قابس',
      tags: [{t: 'طب', c: 'red'}, {t: 'صيدلة', c: 'red'}, {t: 'طب أسنان', c: 'red'}, {t: 'مناظرة', c: 'red'}],
      note: wantsFast
        ? '⚠️ تنبيه: الطب يستغرق 7-10 سنوات. إذا أردت مساراً أقصر، فكّر في التمريض أو التقنيات الطبية.'
        : 'يتطلب معدل باك فوق 15/20 والاجتياز الجيد للمناظرة الوطنية للمواد الصحية.',
    });
    if (!wantsFast) {
      paths.push({
        emoji: '🏥',
        title: 'التقنيات الطبية وشبه الطبية',
        desc: 'مسار أقصر (3 سنوات) في تقنيات المختبر، الأشعة، التمريض...',
        tags: [{t: 'ISAMM', c: 'blue'}, {t: 'تقنيات طبية', c: 'blue'}],
        note: 'مسار عملي سريع ومطلوب جداً في سوق العمل الصحي.',
      });
    }
  }

  if (roleModel.includes('مهندس') || roleModel.includes('مطور')) {
    const isLogic = thinking.includes('أرقام') || thinking.includes('أحلل');
    paths.push({
      emoji: '⚙️',
      title: 'الهندسة والتكنولوجيا',
      desc: isLogic
        ? 'ENIT أو ENIM أو مدرسة عليا للمهندسين — مسار مناظرة + تحضيري أو مباشر'
        : 'ESPRIT أو مدارس هندسة خاصة — مسار مباشر بعد الباك',
      tags: [{t: 'ENIT', c: 'blue'}, {t: 'ENIM', c: 'blue'}, {t: 'ESPRIT', c: 'blue'}, {t: 'INSAT', c: 'blue'}],
      note: highBac
        ? '✅ معدلك يفتح الباب للمدارس العليا العمومية (أقل تكلفة وأعلى قيمة).'
        : 'المدارس الخاصة (ESPRIT, MSB) متاحة بمعدلات أقل لكن بتكاليف أعلى.',
    });
    paths.push({
      emoji: '💻',
      title: 'الإعلامية وهندسة البرمجيات',
      desc: 'ISI، INSAT، ISET أو مدارس تكنولوجيا المعلومات',
      tags: [{t: 'ISI', c: 'blue'}, {t: 'INSAT', c: 'blue'}, {t: 'ISET', c: 'blue'}],
      note: needsMoney
        ? 'ISET متاح ومجاني (عمومي) مع معدلات قبول أقل — خيار ممتاز للانطلاق.'
        : 'قطاع في نمو مستمر مع فرص عمل محلية ودولية ممتازة.',
    });
  }

  if (roleModel.includes('أستاذ') || roleModel.includes('مدرّب')) {
    paths.push({
      emoji: '🏫',
      title: 'التعليم والتكوين',
      desc: 'ISEFC، المدرسة العليا للأساتذة، أو إجازة + ماستر تخصصي',
      tags: [{t: 'ISEFC', c: 'green'}, {t: 'أستاذية', c: 'green'}, {t: 'مناظرة CAPES', c: 'green'}],
      note: 'مسار مستقر مع وظيفة مضمونة في القطاع العمومي بعد اجتياز مناظرة التوظيف.',
    });
  }

  if (roleModel.includes('محامٍ') || roleModel.includes('قاضٍ')) {
    paths.push({
      emoji: '⚖️',
      title: 'الحقوق والعلوم السياسية',
      desc: 'كلية الحقوق والعلوم السياسية والاقتصادية (تونس، سوسة، صفاقس...)',
      tags: [{t: 'محاماة', c: 'blue'}, {t: 'قضاء', c: 'blue'}, {t: 'دبلوماسية', c: 'blue'}],
      note: 'بعد الإجازة: إما ماستر قانون + حضور مجلس الهيئة الوطنية للمحامين، أو مناظرة المعهد الأعلى للقضاء.',
    });
  }

  if (roleModel.includes('مدير') || roleModel.includes('رجل أعمال')) {
    paths.push({
      emoji: '💼',
      title: 'الأعمال والتصرف',
      desc: 'IHEC، ISG، FSEG — مدارس عليا للتصرف',
      tags: [{t: 'IHEC', c: 'gold'}, {t: 'ISG', c: 'gold'}, {t: 'FSEG', c: 'gold'}],
      note: highBac
        ? '✅ معدل الباكالوريا يؤهلك لمناظرة IHEC — أفضل مدرسة تصرف في تونس.'
        : 'مناظرة IHEC تنافسية جداً، لكن FSEG وISG متاحان بمعدلات أقل.',
    });
  }

  if (roleModel.includes('فنان') || roleModel.includes('صحفي')) {
    paths.push({
      emoji: '🎤',
      title: 'الإعلام والاتصال',
      desc: 'IPSI — معهد الصحافة وعلوم الإخبار',
      tags: [{t: 'IPSI', c: 'gold'}, {t: 'صحافة', c: 'gold'}, {t: 'إعلام رقمي', c: 'gold'}],
      note: 'يتطلب اجتياز مناظرة دخول. القطاع الإعلامي يتطور نحو الرقمي.',
    });
  }

  if (roleModel.includes('باحث') || roleModel.includes('أستاذ جامعي')) {
    paths.push({
      emoji: '🔬',
      title: 'الدراسات العليا والبحث العلمي',
      desc: 'إجازة بحثية + ماستر + دكتوراه في تخصصك',
      tags: [{t: 'ماستر بحثي', c: 'green'}, {t: 'دكتوراه', c: 'green'}, {t: 'مختبرات الجامعة', c: 'green'}],
      note: 'تستغرق 8-12 سنة لكنها تفتح أبواب التدريس الجامعي والبحث الدولي.',
    });
  }

  if (roleModel.includes('فلاحي') || roleModel.includes('بيئي')) {
    paths.push({
      emoji: '🌿',
      title: 'الهندسة الفلاحية والبيئية',
      desc: 'INAT أو ESAK — مدارس الهندسة الفلاحية',
      tags: [{t: 'INAT', c: 'green'}, {t: 'ESAK', c: 'green'}, {t: 'بيئة', c: 'green'}],
      note: 'قطاع في نمو مع اهتمام متزايد بالأمن الغذائي والطاقة الخضراء.',
    });
  }

  if (paths.length === 0) {
    if (section === 'علوم تجريبية' || section === 'رياضيات') {
      paths.push({ emoji: '💻', title: 'الإعلامية والرقمنة', desc: 'ISET أو ISI — مسار تقني في تنامٍ مستمر', tags: [{t:'ISET',c:'blue'},{t:'ISI',c:'blue'}], note: 'فرص توظيف ممتازة في تونس والخارج.' });
    } else {
      paths.push({ emoji: '🎓', title: 'استكشف خياراتك', desc: 'تواصل مع مستشار التوجيه في مؤسستك', tags: [], note: 'التوجيه الشخصي مع متخصص سيساعدك أكثر في حالتك.' });
    }
  }

  let financialTip = null;
  if (financial.includes('بسرعة')) {
    financialTip = { icon: '⏳', type: 'gold', text: 'بما أنك تحتاج للعمل بسرعة: ISET (3 سنوات) وBTS (2 سنوات) يعطيانك شهادة معترفاً بها في وقت قصير مع إمكانية المتابعة لاحقاً.' };
  } else if (financial.includes('منح')) {
    financialTip = { icon: '🔍', type: 'blue', text: 'ابحث عن: منح وزارة التعليم العالي التونسية، منح DAAD الألمانية، منح Campus France، برنامج Erasmus+، ومنح البنك الدولي.' };
  }

  let abroadTip = null;
  if (abroad === 'نعم، هذا هدفي الأساسي') {
    abroadTip = { icon: '✈️', type: 'blue', text: 'للدراسة بالخارج: فرنسا (Campus France)، ألمانيا (DAAD — مجاني!)، كندا (Études en France)، تركيا (Burslari)، وكوريا الجنوبية.' };
  }

  let steps = buildSteps(level, section, avg, duration, bacScore);

  const topPath = paths[0];
  const mainRec = {
    title: 'مسارك المُوصى به: ' + topPath.title,
    desc: buildSummary(a, avg, topPath),
  };

  return { paths: paths, steps: steps, mainRec: mainRec, abroadTip: abroadTip, financialTip: financialTip, avg: avg };
}

function buildSummary(a, avg, topPath) {
  const level = a.level || '';
  const section = a.section || '';
  const thinking = a.thinking_style || '';
  const duration = a.study_duration || '';

  let txt = '';

  if (level === 'السنة الأولى ثانوي' || level === 'السنة الثانية ثانوي') {
    txt = 'أنت لا تزال في بداية المرحلة الثانوية، وهذا وقت ممتاز للاستكشاف. ';
  } else if (section) {
    txt = 'بناءً على قسمك في ' + section + (avg ? ' ومعدلك ' + avg + '/20' : '') + '، ';
  }

  txt += 'تشير إجاباتك إلى أن مجال ' + topPath.title + ' يناسب شخصيتك وطموحاتك.';

  if (thinking.includes('أرقام')) txt += ' طريقة تفكيرك التحليلية ميزة كبيرة في هذا المسار.';
  else if (thinking.includes('إبداعياً')) txt += ' قدرتك على الإبداع ستكون أصلاً قيّماً.';

  if (duration.includes('1-2')) txt += ' اخترت مساراً قصيراً — ISET وBTS خيارات جيدة لبداية سريعة في سوق العمل.';

  return txt;
}

function buildSteps(level, section, avg, duration, bacScore) {
  const steps = [];
  const wantsFast = duration && duration.includes('1-2');
  const highBac = bacScore && (bacScore.includes('17') || bacScore.includes('15'));

  if (level === 'السنة الأولى ثانوي' || level === 'السنة الثانية ثانوي') {
    steps.push({ n: '1', t: 'ركّز على معدلاتك الآن', d: 'معدل السنة الأولى والثانية يؤثر مباشرة على الشعبة التي ستُوجَّه إليها.' });
    steps.push({ n: '2', t: 'جرّب وتعلم خارج المدرسة', d: 'برمجة، رسم، كتابة — الهوايات تكشف ما تحبه فعلاً.' });
    steps.push({ n: '3', t: 'اسأل مستشار التوجيه في ثانويتك', d: 'خدمة مجانية في كل ثانوية تونسية.' });
  } else if (level === 'السنة الثالثة ثانوي') {
    steps.push({ n: '1', t: 'اختر شعبتك بعقل لا بعاطفة فقط', d: 'الشعبة لا تُحدد مهنتك نهائياً، لكنها تفتح أو تُضيّق خياراتك.' });
    steps.push({ n: '2', t: 'قيّم نقاط قوتك وضعفك بصدق', d: 'لا تختر الرياضيات لأنها "مرموقة" إذا كنت تعاني فيها.' });
    steps.push({ n: '3', t: 'ابحث مسبقاً عن مؤسسات ما بعد الباك', d: 'راجع orientation.tn لترى الشروط المطلوبة.' });
  } else if (level === 'السنة الرابعة ثانوي (بكالوريا)') {
    steps.push({ n: '1', t: 'المعدل في الباك هو مفتاحك', d: highBac ? 'معدل مرتفع يفتح باب المدارس العليا المرموقة.' : 'ركّز على المواد المعاملها كبير.' });
    steps.push({ n: '2', t: 'حضّر ملفك الإداري مسبقاً', d: 'بطاقة الهوية، الكشوف، شهادات الميلاد.' });
    steps.push({ n: '3', t: wantsFast ? 'ISET وBTS: أسرع طريق للعمل' : 'قرر مسبقاً هل ستتقدم لمناظرات', d: wantsFast ? 'التسجيل في ISET بعد الباك ممكن بدون مناظرة.' : 'بعض المؤسسات تتطلب مناظرة إضافية.' });
  } else if (level === 'حصلت على البكالوريا') {
    steps.push({ n: '1', t: 'سجّل في orientation.tn فور ظهور النتائج', d: 'الموقع الرسمي للتوجيه الجامعي.' });
    steps.push({ n: '2', t: 'ضع قائمة بـ 3 خيارات واقعية', d: 'خيار أول طموح، خيار ثانٍ واقعي، خيار ثالث مضمون.' });
    steps.push({ n: '3', t: 'لا تيأس إذا لم تحصل على خيارك الأول', d: 'كثير من المسارات الأقل "بريقاً" تفتح أبواباً ممتازة.' });
  }

  steps.push({ n: '📌', t: 'الموقع الرسمي للتوجيه', d: 'orientation.tn — الموقع الحكومي الرسمي للتوجيه الجامعي في تونس.' });
  return steps;
}

function renderResults(profile, answers, avg) {
  const header = document.getElementById('resultHeader');
  header.innerHTML = '<div class="result-badge">🎯 نتيجة تقييمك الدراسي</div><div class="result-title">' + profile.mainRec.title + '</div><div class="result-desc">' + profile.mainRec.desc + '</div>' + (avg ? '<div style="margin-top:14px;font-size:0.82rem;opacity:0.7">📊 معدلك التقريبي: <strong>' + avg + '/20</strong></div>' : '');

  let html = '';

  if (Object.keys(state.grades).length > 0) {
    html += '<div class="path-section"><div class="section-title">📊 ملفك الدراسي</div>';
    for (const [sub, val] of Object.entries(state.grades)) {
      const pct = Math.round((val / 20) * 100);
      const color = val >= 14 ? '#2ECC71' : val >= 10 ? '#3498DB' : '#E74C3C';
      html += '<div class="score-row"><div class="score-icon">📝</div><div class="score-details"><div class="score-label">' + sub + ' — <strong>' + val + '/20</strong></div><div class="score-bar-wrap"><div class="score-bar-fill" style="width:' + pct + '%;background:' + color + '"></div></div></div></div>';
    }
    html += '</div>';
  }

  if (profile.paths.length > 0) {
    html += '<div class="path-section"><div class="section-title">🗺️ المسارات المقترحة لك</div>';
    profile.paths.forEach(function(p) {
      const tagsHtml = p.tags.map(function(t) { return '<span class="tag ' + t.c + '">' + t.t + '</span>'; }).join('');
      html += '<div class="path-card"><div class="path-card-top"><div class="path-emoji">' + p.emoji + '</div><div class="path-info"><h3>' + p.title + '</h3><p>' + p.desc + '</p></div></div><div class="path-tags">' + tagsHtml + '</div>' + (p.note ? '<div class="info-box gold" style="margin-top:12px;margin-bottom:0"><div class="info-box-icon">💡</div><div class="info-box-text" style="font-size:0.82rem">' + p.note + '</div></div>' : '') + '</div>';
    });
    html += '</div>';
  }

  if (profile.financialTip) {
    html += '<div class="info-box ' + profile.financialTip.type + '"><div class="info-box-icon">' + profile.financialTip.icon + '</div><div class="info-box-text">' + profile.financialTip.text + '</div></div>';
  }

  if (profile.abroadTip) {
    html += '<div class="info-box blue"><div class="info-box-icon">' + profile.abroadTip.icon + '</div><div class="info-box-text">' + profile.abroadTip.text + '</div></div>';
  }

  if (profile.steps.length > 0) {
    html += '<div class="path-section"><div class="section-title">🚀 خطواتك القادمة</div><div class="steps-list">';
    profile.steps.forEach(function(s) {
      html += '<div class="step-item"><div class="step-num">' + s.n + '</div><div class="step-content"><h4>' + s.t + '</h4><p>' + s.d + '</p></div></div>';
    });
    html += '</div></div>';
  }

  html += '<div class="info-box red"><div class="info-box-icon">⚠️</div><div class="info-box-text">هذا التوجيه استشاري وليس رسمياً. للمعلومات الرسمية والمحيّنة، تفضل بالتواصل مع مستشار التوجيه في ثانويتك أو زيارة orientation.tn</div></div>';

  document.getElementById('resultContent').innerHTML = html;

  setTimeout(function() {
    document.querySelectorAll('.score-bar-fill').forEach(function(b) {
      const w = b.style.width;
      b.style.width = '0';
      requestAnimationFrame(function() { b.style.width = w; });
    });
  }, 100);
}



/* ═══════════════════════════════════════════════════════════
   FOOTER JAVASCRIPT
   ═══════════════════════════════════════════════════════════ */
(function() {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();

  const EVENTS = {};

  function track(name, props) {
    if (!props) props = {};
    EVENTS[name] = (EVENTS[name] || 0) + 1;
    console.log('[Analytics] ' + name, { count: EVENTS[name] });
    updateOverlay(name);
  }

  function updateOverlay(name) {
    const map = {
      'cta_primary_click':   'ev-cta-primary',
      'cta_secondary_click': 'ev-cta-secondary',
      'nl_submit':           'ev-nl-submit',
    };
    if (map[name]) {
      const el = document.getElementById(map[name]);
      if (el) el.textContent = EVENTS[name];
    }
  }

  const DEPTH_MILESTONES = [25, 50, 75, 90, 100];
  const reached = new Set();
  let footerReached = false;

  function getScrollDepth() {
    const doc = document.documentElement;
    const scrolled = window.scrollY + window.innerHeight;
    const total = doc.scrollHeight;
    return Math.round((scrolled / total) * 100);
  }

  function onScroll() {
    const depth = getScrollDepth();

    const scrollDepthEl = document.getElementById('ev-scroll-depth');
    if (scrollDepthEl) scrollDepthEl.textContent = depth + '%';

    DEPTH_MILESTONES.forEach(function(m) {
      if (depth >= m && !reached.has(m)) {
        reached.add(m);
        track('scroll_depth', { percent: m });
      }
    });

    const footer = document.getElementById('site-footer');
    if (!footerReached && footer) {
      const rect = footer.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        footerReached = true;
        track('footer_reached', { scroll_depth: depth });
        const footerReachEl = document.getElementById('ev-footer-reach');
        if (footerReachEl) footerReachEl.textContent = '✓';
        const scrollBadge = document.getElementById('scroll-badge');
        if (scrollBadge) scrollBadge.classList.add('visible');
      }
    }

    const backToTop = document.getElementById('backToTop');
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 300);
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  function detectContext() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('contact')) return 'contact';
    if (path.includes('blog') || path.includes('post') || path.includes('article')) return 'blog';
    return 'landing';
  }

  const ctx = document.body.dataset.page || detectContext();
  const band = document.getElementById('cta-band');
  if (band) band.dataset.context = ctx;

  let abVariant = sessionStorage.getItem('footer_ab');
  if (!abVariant) {
    abVariant = Math.random() < 0.5 ? 'A' : 'B';
    sessionStorage.setItem('footer_ab', abVariant);
  }

  const variantEl = document.getElementById('variant-' + abVariant.toLowerCase());
  if (variantEl) variantEl.classList.add('active');

  const abVariantEl = document.getElementById('ev-ab-variant');
  if (abVariantEl) abVariantEl.textContent = 'Variant ' + abVariant;
  track('ab_variant_assigned', { variant: abVariant });

  function personalizeAvailability() {
    const h = new Date().getHours();
    const day = new Date().getDay();
    const isWeekend = day === 0 || day === 6;
    const isMorning = h >= 7 && h < 12;
    const isAfternoon = h >= 12 && h < 17;
    const isEvening = h >= 17 && h < 21;

    let ctaMsg, responseMsg;

    if (isWeekend) {
      ctaMsg = 'Leave a message — I\'ll review Monday morning';
      responseMsg = 'Replies on business days — usually within 24h';
    } else if (isMorning) {
      ctaMsg = 'Available now — get a response within a few hours';
      responseMsg = 'Online now · replies within a few hours';
    } else if (isAfternoon) {
      ctaMsg = 'Available today — usually respond before end of day';
      responseMsg = 'Replies by end of day · no commitment required';
    } else if (isEvening) {
      ctaMsg = 'Leave a message — I\'ll reply first thing tomorrow';
      responseMsg = 'Replies next morning · no commitment required';
    } else {
      ctaMsg = 'Night owl? I\'ll see it tomorrow morning';
      responseMsg = 'Replies within 24h on business days';
    }

    const ctaEl = document.getElementById('cta-avail-text');
    const respEl = document.getElementById('response-time-msg');
    if (ctaEl) ctaEl.textContent = ctaMsg;
    if (respEl) respEl.textContent = responseMsg;
  }

  personalizeAvailability();

  document.addEventListener('click', function(e) {
    const el = e.target.closest('[data-track]');
    if (!el) return;

    const name = el.dataset.track;
    const variant = el.dataset.variant || null;

    if (name === 'cta-primary') track('cta_primary_click', { variant: variant });
    if (name === 'cta-secondary') track('cta_secondary_click', { variant: variant });
    if (name.startsWith('nav-')) track('footer_nav_click', { page: name.replace('nav-', '') });
    if (name.startsWith('social-')) track('social_click', { platform: name.replace('social-', '') });
    if (name.startsWith('contact-')) track('contact_click', { method: name.replace('contact-', '') });
    if (name.startsWith('legal-')) track('legal_click', { page: name.replace('legal-', '') });
  });

  const nlBtn = document.getElementById('nl-btn');
  const nlInput = document.getElementById('nl-email');
  const nlError = document.getElementById('nl-error');
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let nlImpressions = 0;

  if (nlInput) {
    nlInput.addEventListener('focus', function() {
      nlImpressions++;
      track('nl_input_focus');
    });
  }

  function resetNL() {
    if (nlBtn) {
      nlBtn.innerHTML = '<span class="nl-btn-text">Get PDF →</span><span class="nl-spinner" aria-hidden="true"></span>';
      nlBtn.className = 'nl-btn';
      nlBtn.disabled = false;
    }
    if (nlInput) nlInput.disabled = false;
  }

  if (nlBtn) {
    nlBtn.addEventListener('click', function() {
      if (!nlInput) return;
      
      nlInput.classList.remove('is-error');
      nlError.classList.remove('show');

      if (!EMAIL_REGEX.test(nlInput.value.trim())) {
        nlInput.classList.add('is-error');
        nlError.classList.add('show');
        nlInput.focus();
        track('nl_validation_error');
        return;
      }

      nlBtn.classList.add('is-loading');
      nlBtn.disabled = true;
      nlInput.disabled = true;

      setTimeout(function() {
        nlBtn.classList.remove('is-loading');
        nlBtn.classList.add('is-success');
        nlBtn.querySelector('.nl-btn-text').textContent = 'Sent ✓ Check inbox';
        nlInput.value = '';

        track('nl_submit', { source: 'footer', lead_magnet: true });

        const ctr = nlImpressions > 0
          ? Math.round((EVENTS['nl_submit'] / nlImpressions) * 100) + '%'
          : '—';
        const ctrEl = document.getElementById('ev-nl-ctr');
        if (ctrEl) ctrEl.textContent = ctr;

        setTimeout(resetNL, 5000);
      }, 1400);
    });
  }

  if (nlInput) {
    nlInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && nlBtn) nlBtn.click();
    });
  }

  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      track('back_to_top_click');
    });
  }

})();

