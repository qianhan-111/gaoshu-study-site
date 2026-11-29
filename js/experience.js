(function () {
  'use strict';

  var DATA = window.EXPERIENCE_DATA || [];

  var els = {
    app: document.getElementById('experience-app'),
    tagBar: document.getElementById('experience-tags'),
    list: document.getElementById('experience-list'),
    navTag: document.getElementById('experience-nav-tag'),
    modal: document.getElementById('experience-modal'),
    modalTitle: document.getElementById('experience-modal-title'),
    modalBody: document.getElementById('experience-modal-body'),
    modalClose: document.getElementById('experience-modal-close')
  };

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
    root.querySelectorAll('*').forEach(function (node) {
      if (node.nodeType === 3 && node.nodeValue && node.nodeValue.indexOf('$') !== -1) {
        var span = document.createElement('span');
        span.textContent = node.nodeValue;
        node.parentNode.replaceChild(span, node);
      }
    });
    window.renderMathInElement(root, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }

  function allTags() {
    var set = {};
    DATA.forEach(function (item) {
      (item.tags || []).forEach(function (tag) { set[tag] = true; });
    });
    return Object.keys(set).sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });
  }

  function cardHtml(item) {
    var tags = (item.tags || []).map(function (tag) {
      return '<span class="tag tag-blue">' + escapeHtml(tag) + '</span>';
    }).join('');

    return '' +
      '<article class="card exp-card" data-id="' + escapeHtml(item.id) + '">' +
        '<div class="card-meta">' +
          '<span class="tag">' + escapeHtml(item.author) + '</span>' +
          (item.highlight ? '<span class="tag tag-orange">' + escapeHtml(item.highlight) + '</span>' : '') +
          (item.readMinutes ? '<span class="tag tag-gray">约 ' + escapeHtml(item.readMinutes) + ' 分钟</span>' : '') +
        '</div>' +
        '<h3>' + escapeHtml(item.title) + '</h3>' +
        '<p>' + escapeHtml(item.summary) + '</p>' +
        '<div class="card-meta">' + tags + '</div>' +
        '<button class="btn btn-ghost exp-open" type="button" data-id="' + escapeHtml(item.id) + '">读全文</button>' +
      '</article>';
  }

  function renderList(filterTag) {
    if (!els.list) return;
    var items = DATA.filter(function (item) {
      return !filterTag || (item.tags || []).indexOf(filterTag) !== -1;
    });
    if (!items.length) {
      els.list.innerHTML = '<div class="empty-state"><div class="empty-icon">🍃</div><p>这个标签下还没有经验。</p></div>';
      return;
    }
    els.list.innerHTML = items.map(cardHtml).join('');
  }

  function renderTags() {
    if (!els.tagBar) return;
    var tags = allTags();
    if (!tags.length) {
      els.tagBar.hidden = true;
      return;
    }
    els.tagBar.hidden = false;
    var html = '<button class="mode-btn active" type="button" data-tag="">全部</button>';
    tags.forEach(function (tag) {
      html += '<button class="mode-btn" type="button" data-tag="' + escapeHtml(tag) + '">' + escapeHtml(tag) + '</button>';
    });
    els.tagBar.innerHTML = html;
  }

  function openDetail(id) {
    var item = DATA.filter(function (x) { return x.id === id; })[0];
    if (!item || !els.modal) return;
    els.modalTitle.textContent = item.title;
    var keyPoints = (item.keyPoints || []).map(function (p) {
      return '<li>' + escapeHtml(p) + '</li>';
    }).join('');
    els.modalBody.innerHTML =
      '<div class="exp-detail-meta">' +
        '<span class="tag">' + escapeHtml(item.author) + '</span>' +
        (item.highlight ? '<span class="tag tag-orange">' + escapeHtml(item.highlight) + '</span>' : '') +
      '</div>' +
      '<div class="exp-detail-body">' + mdToHtml(item.bodyMd) + '</div>' +
      (keyPoints ? '<div class="exp-keypoints"><h4>划重点</h4><ul>' + keyPoints + '</ul></div>' : '');
    renderMath(els.modalBody);
    els.modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDetail() {
    if (!els.modal) return;
    els.modal.hidden = true;
    document.body.style.overflow = '';
  }

  function bindEvents() {
    if (els.tagBar) {
      els.tagBar.addEventListener('click', function (event) {
        var btn = event.target.closest('.mode-btn');
        if (!btn) return;
        els.tagBar.querySelectorAll('.mode-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderList(btn.getAttribute('data-tag'));
      });
    }
    if (els.list) {
      els.list.addEventListener('click', function (event) {
        var btn = event.target.closest('.exp-open');
        if (btn) openDetail(btn.getAttribute('data-id'));
      });
    }
    if (els.modalClose) els.modalClose.addEventListener('click', closeDetail);
    if (els.modal) {
      els.modal.addEventListener('click', function (event) {
        if (event.target.closest('[data-close-experience]')) closeDetail();
      });
    }
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeDetail();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!els.app) return;
    if (window.marked) window.marked.setOptions({ gfm: true, breaks: true });

    if (!DATA.length) {
      els.app.innerHTML = '' +
        '<div class="card placeholder-card">' +
          '<div style="font-size:42px;margin-bottom:14px;">🌱</div>' +
          '<h2>经验征集中</h2>' +
          '<p>班级同学的高数经验还没收进来。等大家写下自己的笔记方法、错题本怎么整理、考前怎么安排，再填进来。</p>' +
          '<p style="color:var(--ink-soft);font-size:13px;">想分享的同学填个表发给宇涵，整理后就出现在这里。</p>' +
          '<a class="btn btn-primary" href="https://docs.qq.com/sheet/DRmtpeE5TUFhjdHRq" target="_blank" rel="noopener noreferrer">填写经验征集表</a>' +
          '<a class="btn btn-ghost" href="index.html">回到首页</a>' +
        '</div>';
      return;
    }

    if (els.navTag) els.navTag.hidden = true;
    els.app.innerHTML = '' +
      '<div class="section-head" style="margin-top:8px;">' +
        '<div><h2>班级同学经验</h2><p>都是班里同学自己写的方法。共 ' + DATA.length + ' 篇。</p></div>' +
        '<a class="btn btn-ghost" href="https://docs.qq.com/sheet/DRmtpeE5TUFhjdHRq" target="_blank" rel="noopener noreferrer">我也要分享 →</a>' +
      '</div>' +
      '<div class="mode-switch" id="experience-tags" style="margin-bottom:20px;display:inline-flex;"></div>' +
      '<div class="card-grid" id="experience-list"></div>' +
      '<div class="source-note">以上内容来自班级同学在「高数经验征集表」的投稿，按填写的昵称展示，没填名字的记为匿名同学。</div>';

    els.tagBar = document.getElementById('experience-tags');
    els.list = document.getElementById('experience-list');
    renderTags();
    renderList('');
    bindEvents();
  });
})();
