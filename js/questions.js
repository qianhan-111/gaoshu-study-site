(function () {
  'use strict';

  var DATA = window.QUESTION_DATA || [];
  var META = window.QUESTION_META || { chapters: [] };
  var PAGE_SIZE = 50;
  var STORAGE_KEY = 'zy1b-math-marks-v1';

  var els = {
    chapter: document.getElementById('filter-chapter'),
    section: document.getElementById('filter-section'),
    difficulty: document.getElementById('filter-difficulty'),
    point: document.getElementById('filter-point'),
    search: document.getElementById('filter-search'),
    reset: document.getElementById('btn-reset'),
    list: document.getElementById('question-list'),
    count: document.getElementById('result-count'),
    loadMore: document.getElementById('btn-load-more'),
    modeSwitch: document.getElementById('mode-switch'),
    favCount: document.getElementById('fav-count'),
    wrongCount: document.getElementById('wrong-count'),
    random: document.getElementById('btn-random'),
    daily: document.getElementById('btn-daily'),
    modal: document.getElementById('practice-modal'),
    practiceTitle: document.getElementById('practice-title'),
    practiceCard: document.getElementById('practice-card'),
    practiceClose: document.getElementById('btn-practice-close'),
    practiceNext: document.getElementById('btn-practice-next')
  };

  var filtered = [];
  var shown = 0;
  var mode = 'all';
  var marks = loadMarks();

  function loadMarks() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveMarks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
    } catch (e) {
      // localStorage 不可用时忽略，不影响刷题
    }
  }

  function isMarked(id, key) {
    return !!(marks[id] && marks[id][key]);
  }

  function toggleMark(id, key) {
    if (!marks[id]) marks[id] = {};
    marks[id][key] = !marks[id][key];
    saveMarks();
    updateCounts();
    return marks[id][key];
  }

  function updateCounts() {
    var fav = 0;
    var wrong = 0;
    DATA.forEach(function (q) {
      if (isMarked(q.id, 'fav')) fav++;
      if (isMarked(q.id, 'wrong')) wrong++;
    });
    if (els.favCount) els.favCount.textContent = fav;
    if (els.wrongCount) els.wrongCount.textContent = wrong;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function mdToHtml(value) {
    if (!value) return '';
    if (window.marked) return window.marked.parse(value);
    return '<p>' + escapeHtml(value).replace(/\n/g, '<br>') + '</p>';
  }

  function renderMath(root) {
    if (!window.renderMathInElement) return;
    root.querySelectorAll('.q-card:not([data-math-rendered])').forEach(function (card) {
      window.renderMathInElement(card, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
      card.setAttribute('data-math-rendered', '1');
    });
  }

  function uniqueSorted(values) {
    var set = {};
    values.forEach(function (v) { if (v) set[v] = true; });
    return Object.keys(set).sort(function (a, b) {
      return a.localeCompare(b, 'zh-CN');
    });
  }

  function fillOptions(select, items, allLabel) {
    if (!select) return;
    var html = '<option value="">' + escapeHtml(allLabel) + '</option>';
    items.forEach(function (item) {
      var value = typeof item === 'string' ? item : item.value;
      var label = typeof item === 'string' ? item : item.label;
      html += '<option value="' + escapeHtml(value) + '">' + escapeHtml(label) + '</option>';
    });
    select.innerHTML = html;
  }

  function initFilters() {
    var chapters = META.chapters.map(function (c) {
      return { value: c.num, label: c.num + ' ' + c.title + '（' + c.count + '）' };
    });
    fillOptions(els.chapter, chapters, '全部章节');
    fillOptions(els.difficulty, uniqueSorted(DATA.map(function (q) { return q.difficulty; })), '全部难度');
    fillOptions(els.point, uniqueSorted(DATA.reduce(function (acc, q) {
      return acc.concat(q.knowledgePoints || []);
    }, [])), '全部知识点');
  }

  function updateSections() {
    var chapter = els.chapter ? els.chapter.value : '';
    var sections = uniqueSorted(DATA.filter(function (q) {
      return !chapter || q.chapter === chapter;
    }).map(function (q) { return q.section; }));
    fillOptions(els.section, sections, '全部小节');
  }

  function applyFilters() {
    var chapter = els.chapter ? els.chapter.value : '';
    var section = els.section ? els.section.value : '';
    var difficulty = els.difficulty ? els.difficulty.value : '';
    var point = els.point ? els.point.value : '';
    var keyword = (els.search ? els.search.value : '').trim().toLowerCase();

    filtered = DATA.filter(function (q) {
      if (mode === 'fav' && !isMarked(q.id, 'fav')) return false;
      if (mode === 'wrong' && !isMarked(q.id, 'wrong')) return false;
      if (chapter && q.chapter !== chapter) return false;
      if (section && q.section !== section) return false;
      if (difficulty && q.difficulty !== difficulty) return false;
      if (point && (q.knowledgePoints || []).indexOf(point) === -1) return false;
      if (keyword) {
        var haystack = [
          q.title, q.stemMd, q.answerMd, q.analysisMd,
          q.chapterTitle, q.section, (q.knowledgePoints || []).join(' ')
        ].join(' ').toLowerCase();
        if (haystack.indexOf(keyword) === -1) return false;
      }
      return true;
    });
    shown = 0;
    render(true);
  }

  function markButtonsHtml(q) {
    var favOn = isMarked(q.id, 'fav');
    var wrongOn = isMarked(q.id, 'wrong');
    return '' +
      '<div class="q-mark-actions">' +
        '<button class="btn btn-ghost btn-mini mark-fav' + (favOn ? ' is-on' : '') + '" type="button" data-mark="fav" data-id="' + escapeHtml(q.id) + '">' +
          (favOn ? '★ 已收藏' : '☆ 收藏') +
        '</button>' +
        '<button class="btn btn-ghost btn-mini mark-wrong' + (wrongOn ? ' is-on' : '') + '" type="button" data-mark="wrong" data-id="' + escapeHtml(q.id) + '">' +
          (wrongOn ? '⚑ 已标错' : '⚑ 标错题') +
        '</button>' +
      '</div>';
  }

  function cardHtml(q, index) {
    var tags = (q.knowledgePoints || []).map(function (p) {
      return '<span class="tag tag-blue">' + escapeHtml(p) + '</span>';
    }).join('');

    var pageText = (q.sourcePages && q.sourcePages.length)
      ? '教材 P' + q.sourcePages.slice(0, 4).join('、') + (q.sourcePages.length > 4 ? '…' : '')
      : '';

    return '' +
      '<article class="q-card question-card" data-question-id="' + escapeHtml(q.id) + '">' +
        '<div class="q-head">' +
          '<span class="q-index">#' + (index + 1) + '</span>' +
          '<span class="tag">' + escapeHtml(q.chapterTitle) + '</span>' +
          (q.section ? '<span class="tag tag-gray">' + escapeHtml(q.section) + '</span>' : '') +
          (q.difficulty ? '<span class="tag tag-orange">' + escapeHtml(q.difficulty) + '</span>' : '') +
          (q.status === 'verified' ? '<span class="tag">已核验</span>' : '') +
          tags +
        '</div>' +
        (q.title ? '<h3 class="q-title">' + escapeHtml(q.title) + '</h3>' : '') +
        '<div class="q-stem">' + mdToHtml(q.stemMd) + '</div>' +
        '<button class="btn btn-ghost answer-toggle" type="button" aria-expanded="false">查看答案</button>' +
        markButtonsHtml(q) +
        '<div class="q-answer-block" hidden>' +
          '<h4>答案</h4><div class="q-answer">' + mdToHtml(q.answerMd) + '</div>' +
          (q.analysisMd ? '<h4>解析</h4><div class="q-analysis">' + mdToHtml(q.analysisMd) + '</div>' : '') +
          '<p style="margin-top:12px;font-size:12px;color:#8a9a91;">来源：' + escapeHtml(q.source) + (pageText ? ' · ' + escapeHtml(pageText) : '') + '</p>' +
        '</div>' +
      '</article>';
  }

  function emptyMessage() {
    if (mode === 'fav') return '还没有收藏题目，点题卡上的「收藏」试试。';
    if (mode === 'wrong') return '还没有标记错题，点题卡上的「标错题」试试。';
    return '没有找到符合条件的题目，换个筛选条件试试。';
  }

  function render(reset) {
    if (!els.list) return;
    if (reset) {
      els.list.innerHTML = '';
      shown = 0;
    }
    var next = Math.min(shown + PAGE_SIZE, filtered.length);
    var html = '';
    for (var i = shown; i < next; i++) {
      html += cardHtml(filtered[i], i);
    }
    els.list.insertAdjacentHTML('beforeend', html);
    shown = next;
    renderMath(document);

    if (els.count) {
      els.count.textContent = filtered.length
        ? '显示 ' + shown + ' / ' + filtered.length + ' 题'
        : '没有找到符合条件的题目';
    }
    if (els.loadMore) els.loadMore.hidden = shown >= filtered.length;
    if (!filtered.length) {
      els.list.innerHTML = '<div class="empty-state"><div class="empty-icon">🍃</div><p>' + emptyMessage() + '</p></div>';
    }
  }

  function dateKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function dailyIndex() {
    var key = dateKey();
    var hash = 0;
    for (var i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    return hash % DATA.length;
  }

  function showPractice(kind) {
    if (!DATA.length || !els.modal) return;
    var index = kind === 'daily'
      ? dailyIndex()
      : Math.floor(Math.random() * DATA.length);
    els.practiceTitle.textContent = kind === 'daily' ? '每日一题 · ' + dateKey() : '随机刷题';
    els.practiceCard.innerHTML = cardHtml(DATA[index], index);
    renderMath(els.practiceCard);
    els.modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closePractice() {
    if (!els.modal) return;
    els.modal.hidden = true;
    document.body.style.overflow = '';
  }

  function setMode(nextMode) {
    mode = nextMode;
    if (els.modeSwitch) {
      els.modeSwitch.querySelectorAll('.mode-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-mode') === mode);
      });
    }
    applyFilters();
  }

  function bindEvents() {
    if (els.chapter) els.chapter.addEventListener('change', function () { updateSections(); applyFilters(); });
    [els.section, els.difficulty, els.point].forEach(function (el) {
      if (el) el.addEventListener('change', applyFilters);
    });
    if (els.search) els.search.addEventListener('input', applyFilters);
    if (els.reset) els.reset.addEventListener('click', function () {
      [els.chapter, els.section, els.difficulty, els.point].forEach(function (el) { if (el) el.value = ''; });
      if (els.search) els.search.value = '';
      updateSections();
      setMode('all');
    });
    if (els.loadMore) els.loadMore.addEventListener('click', function () { render(false); });

    document.addEventListener('click', function (event) {
      var target = event.target;

      var markBtn = target.closest('.mark-fav, .mark-wrong');
      if (markBtn) {
        var id = markBtn.getAttribute('data-id');
        var key = markBtn.getAttribute('data-mark');
        var on = toggleMark(id, key);
        markBtn.classList.toggle('is-on', on);
        markBtn.textContent = key === 'fav'
          ? (on ? '★ 已收藏' : '☆ 收藏')
          : (on ? '⚑ 已标错' : '⚑ 标错题');
        if (mode !== 'all') applyFilters();
        return;
      }

      var answerBtn = target.closest('.answer-toggle');
      if (answerBtn) {
        var block = answerBtn.nextElementSibling;
        while (block && !block.classList.contains('q-answer-block')) {
          block = block.nextElementSibling;
        }
        if (!block) return;
        var willShow = block.hidden;
        block.hidden = !willShow;
        answerBtn.textContent = willShow ? '收起答案' : '查看答案';
        answerBtn.setAttribute('aria-expanded', String(willShow));
        return;
      }

      var modeBtn = target.closest('.mode-btn');
      if (modeBtn) {
        setMode(modeBtn.getAttribute('data-mode'));
        return;
      }

      if (target.closest('#btn-random') || target.closest('#btn-practice-next')) {
        showPractice('random');
        return;
      }
      if (target.closest('#btn-daily')) {
        showPractice('daily');
        return;
      }
      if (target.closest('[data-close-practice]') || target.closest('#btn-practice-close')) {
        closePractice();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closePractice();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.marked) window.marked.setOptions({ gfm: true, breaks: true });
    initFilters();
    updateSections();
    updateCounts();
    bindEvents();
    applyFilters();
  });
})();
