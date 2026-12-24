/* ---------- 방문 예약 즉시 모달 (#bookModal — 모든 '방문 예약' 버튼에서 그 자리에서 열림, 2026-12-24g) ---------- */
(function(){
  "use strict";
  if (document.getElementById('bookModal')) return;
  var PHONE = '+821048257879';
  var PHONE_TEXT = '010-4825-7879';
  var WEEK = ['일','월','화','수','목','금','토'];
  var isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);

  var ICON = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-4.1-1L3 20.5l1.6-4a8.4 8.4 0 0 1-1-4.1 8.4 8.4 0 0 1 8.5-8.4 8.5 8.5 0 0 1 8.9 7.5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>'
  };

  var pop = document.createElement('div');
  pop.className = 'bm-pop';
  pop.id = 'bookModal';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-modal', 'true');
  pop.setAttribute('aria-labelledby', 'bookModalTitle');
  pop.setAttribute('aria-describedby', 'bookModalDesc');
  pop.innerHTML = [
    '<div class="bm-card" id="bookModalCard" tabindex="-1">',
    '  <button class="bm-x" id="bookModalX" type="button" aria-label="방문 예약 닫기">' + ICON.close + '</button>',
    '  <span class="bm-badge">' + ICON.pin + '파주 황소바위마을 · 100% 사전예약제</span>',
    '  <h2 class="bm-title" id="bookModalTitle">방문 예약 — <em>문자 한 통이면 끝</em></h2>',
    '  <p class="bm-desc" id="bookModalDesc"><b>파주시 월롱면 황소바위길 406-1.</b> 24평 3억 원대~ · 36평 전세 3.5억 / 매매 4.9억 · 54평 6.9억. <b>방문 전 꼭 연락해 주세요.</b></p>',
    '  <div class="bm-form">',
    '    <div class="bm-row2">',
    '      <div class="field"><label for="bmName">성함 <span class="req">*</span></label><input id="bmName" type="text" autocomplete="name" placeholder="홍길동"></div>',
    '      <div class="field"><label for="bmPhone">연락처 <span class="req">*</span></label><input id="bmPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000"></div>',
    '    </div>',
    '    <div class="field"><label for="bmDate">방문 희망일 <span class="opt">선택 · 오늘 이후</span></label><input id="bmDate" type="date"></div>',
    '  </div>',
    '  <p class="bm-err" id="bmErr" role="alert"></p>',
    '  <a class="bm-btn bm-sms" id="bmSms" href="sms:' + PHONE + '">' + ICON.sms + '문자로 예약하기 · ' + PHONE_TEXT + '</a>',
    '  <p class="bm-toast" id="bmToast" role="status" aria-live="polite">문자 앱을 여는 중… 안 열리면 아래 문구 복사 후 전송해 주세요</p>',
    '  <div class="bm-tels">',
    '    <a class="bm-btn bm-tel" href="tel:' + PHONE + '">' + ICON.phone + '전화 직통 ' + PHONE_TEXT + '</a>',
    '  </div>',
    '  <div class="bm-copy-row">',
    '    <button class="bm-copy" id="bmCopy" type="button">예약 문구 복사</button>',
    '    <span class="bm-copy-ok" id="bmCopyOk">복사되었습니다.</span>',
    '  </div>',
    '  <pre class="bm-preview" id="bmPreview" aria-label="문자로 보낼 예약 문구"></pre>',
    '  <p class="bm-note">사이트에는 저장되지 않습니다. 확정은 담당자 확인 후 문자·전화로 안내드립니다.</p>',
    '  <a class="bm-more" id="bmMore" href="/contact/#booking">달력으로 시간까지 자세히 예약하기 →</a>',
    '</div>'
  ].join('');
  document.body.appendChild(pop);

  var card = document.getElementById('bookModalCard');
  var xBtn = document.getElementById('bookModalX');
  var nameEl = document.getElementById('bmName');
  var phoneEl = document.getElementById('bmPhone');
  var dateEl = document.getElementById('bmDate');
  var errEl = document.getElementById('bmErr');
  var smsBtn = document.getElementById('bmSms');
  var toastEl = document.getElementById('bmToast');
  var copyBtn = document.getElementById('bmCopy');
  var copyOk = document.getElementById('bmCopyOk');
  var previewEl = document.getElementById('bmPreview');
  var moreLink = document.getElementById('bmMore');

  var isContactPage = /\/contact\/?$/.test(location.pathname);
  if (isContactPage && moreLink) moreLink.setAttribute('href', '#booking');

  function pad(n){ return n < 10 ? '0' + n : '' + n; }
  function ymd(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  if (dateEl){
    try { dateEl.min = ymd(today); } catch(e){}
  }
  function dateLabel(v){
    if (!v) return '미정 (상담 후 조율)';
    var p = String(v).split('-');
    if (p.length !== 3) return v;
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    if (isNaN(d.getTime())) return v;
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WEEK[d.getDay()] + ')';
  }
  function buildText(){
    var name = (nameEl.value || '').trim();
    var phone = (phoneEl.value || '').trim();
    return [
      '[황소바위마을 방문 예약]',
      '현장: 파주시 월롱면 황소바위길 406-1 (황소바위마을)',
      '성함: ' + (name || '(미입력)'),
      '연락처: ' + (phone || '(미입력)'),
      '방문 희망일: ' + dateLabel(dateEl ? dateEl.value : ''),
      '100% 사전예약제 · 방문 전 꼭 연락 부탁드립니다.'
    ].join('\n');
  }
  function sync(){
    var text = buildText();
    smsBtn.setAttribute('href', 'sms:' + PHONE + (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(text));
    if (previewEl) previewEl.textContent = text;
  }
  function mark(el, on){ if (el) el.style.borderColor = on ? '#E08A63' : ''; }
  function validate(){
    var name = (nameEl.value || '').trim();
    var phone = (phoneEl.value || '').trim();
    var noName = !name;
    var badPhone = !/^[0-9+\-\s()]{8,}$/.test(phone);
    var badDate = false;
    if (dateEl && dateEl.value){
      var dv = new Date(dateEl.value + 'T00:00:00');
      if (!isNaN(dv.getTime()) && dv.getTime() < today.getTime()) badDate = true;
    }
    mark(nameEl, noName);
    mark(phoneEl, badPhone);
    mark(dateEl, badDate);
    if (errEl){
      if (noName){ errEl.textContent = '성함을 입력해 주세요.'; errEl.classList.add('on'); }
      else if (badPhone){ errEl.textContent = '연락처를 010-0000-0000 형식으로 확인해 주세요.'; errEl.classList.add('on'); }
      else if (badDate){ errEl.textContent = '방문 희망일은 오늘 이후로 골라 주세요.'; errEl.classList.add('on'); }
      else { errEl.classList.remove('on'); errEl.textContent = ''; }
    }
    return { ok: !(noName || badPhone || badDate), focus: noName ? nameEl : (badPhone ? phoneEl : dateEl) };
  }

  var lastFocus = null;
  function openModal(){
    var rp = document.getElementById('rsvPop');
    if (rp && rp.classList.contains('open')){
      var rpx = document.getElementById('rsvPopX');
      if (rpx) { try { rpx.click(); } catch(e){ rp.classList.remove('open'); } }
      else rp.classList.remove('open');
    }
    var dr = document.getElementById('chDrawer');
    if (dr && dr.classList.contains('open')) dr.classList.remove('open');
    var sc = document.getElementById('chScrim');
    if (sc) sc.classList.remove('open');
    var bg = document.getElementById('chBurger');
    if (bg) bg.setAttribute('aria-expanded', 'false');
    lastFocus = document.activeElement;
    pop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (toastEl) toastEl.classList.remove('on');
    sync();
    try { card.focus({preventScroll:true}); } catch(e){ card.focus(); }
  }
  function closeModal(){
    if (!pop.classList.contains('open')) return;
    pop.classList.remove('open');
    document.body.style.overflow = '';
    if (toastEl) toastEl.classList.remove('on');
    if (lastFocus && lastFocus.focus){ try { lastFocus.focus({preventScroll:true}); } catch(e){} }
    lastFocus = null;
  }

  xBtn.addEventListener('click', closeModal);
  pop.addEventListener('click', function(e){ if (e.target === pop) closeModal(); });
  window.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && pop.classList.contains('open')) closeModal();
  });
  pop.addEventListener('keydown', function(e){
    if (e.key !== 'Tab' || !card) return;
    var f = card.querySelectorAll('button, a[href], input, select, textarea');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  });

  [nameEl, phoneEl, dateEl].forEach(function(el){
    if (!el) return;
    el.addEventListener('input', function(){ sync(); if (errEl && errEl.classList.contains('on')) validate(); });
    el.addEventListener('change', sync);
  });

  smsBtn.addEventListener('click', function(e){
    var v = validate();
    if (!v.ok){
      e.preventDefault();
      if (v.focus && v.focus.focus) v.focus.focus();
      return;
    }
    sync();
    if (toastEl) toastEl.classList.add('on');
  });

  copyBtn.addEventListener('click', function(){
    var text = buildText();
    function done(){
      if (!copyOk) return;
      copyOk.classList.add('on');
      setTimeout(function(){ copyOk.classList.remove('on'); }, 2200);
    }
    function fallback(){
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); }
      catch(err){ alert('복사가 지원되지 않는 환경입니다. 아래 문구를 길게 눌러 복사해 주세요.'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  });

  moreLink.addEventListener('click', function(e){
    if (!isContactPage) return;
    e.preventDefault();
    closeModal();
    var t = document.getElementById('booking');
    if (t){
      try { t.scrollIntoView({ behavior:'smooth', block:'start' }); } catch(err){ location.hash = '#booking'; }
    }
  });

  /* 모든 '방문 예약' 링크(/contact/ · /#visit · #booking) → 페이지 이동/스크롤 대신 이 자리에서 모달 */
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!/^\/contact\/?(#.*)?$/.test(href) && !/^\/?#visit$/.test(href) && href !== '#booking') return;
    var t = (a.textContent || '').replace(/\s+/g, '');
    if (t.indexOf('방문예약') === -1) return;
    e.preventDefault();
    openModal();
  });

  sync();
})();
