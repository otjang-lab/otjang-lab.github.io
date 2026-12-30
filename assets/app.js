/* ==========================================================================
   입기전 — 공통 스크립트
   1) 사이즈 변환기 (size.html)
   2) 홈 빠른 확인 위젯 (index.html)
   3) 세탁기호 해석기 (care.html)
   외부 라이브러리 없음 · 의존성 0
   ========================================================================== */
(function () {
  'use strict';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ======================================================================
     1. 사이즈 데이터
     ※ 의류 호칭은 EU/US/UK/IT 표준 호칭을 참고한 일반적인 대조표.
       신발은 나이키 공식 사이즈표(US·UK·EU·CM) 기준.
       브랜드·모델·제조 시점에 따라 차이가 있으므로 실측이 우선입니다.
     ====================================================================== */
  var CATS = {
    'women-tops': {
      label: '여성 상의·아우터', short: '여성 상의',
      def: 1,
      systems: [
        { k: 'kr', l: '한국 (KR)', s: 'KR' },
        { k: 'intl', l: '국제 (XS–XL)', s: '국제' },
        { k: 'us', l: '미국 (US)', s: 'US' },
        { k: 'eu', l: '유럽 (EU)', s: 'EU' },
        { k: 'uk', l: '영국 (UK)', s: 'UK' },
        { k: 'it', l: '이탈리아 (IT)', s: 'IT' },
        { k: 'jp', l: '일본 (JP)', s: 'JP' }
      ],
      rows: [
        { kr: '44', intl: 'XS', us: '0–2', eu: '34', uk: '6', it: '38', jp: '5', note: '가슴둘레 약 80–84cm' },
        { kr: '55', intl: 'S', us: '4', eu: '36', uk: '8', it: '40', jp: '7', note: '가슴둘레 약 84–88cm' },
        { kr: '66', intl: 'M', us: '6–8', eu: '38', uk: '10', it: '42', jp: '9', note: '가슴둘레 약 88–92cm' },
        { kr: '77', intl: 'L', us: '10', eu: '40', uk: '12', it: '44', jp: '11', note: '가슴둘레 약 92–97cm' },
        { kr: '88', intl: 'XL', us: '12', eu: '42', uk: '14', it: '46', jp: '13', note: '가슴둘레 약 97–102cm' }
      ]
    },
    'women-bottoms': {
      label: '여성 하의·데님', short: '여성 하의',
      def: 4,
      systems: [
        { k: 'in', l: '데님 인치 (in)', s: '인치' },
        { k: 'cm', l: '허리둘레 (cm)', s: 'cm' },
        { k: 'kr', l: '한국 (KR)', s: 'KR' },
        { k: 'us', l: '미국 (US)', s: 'US' },
        { k: 'eu', l: '유럽 (EU)', s: 'EU' },
        { k: 'uk', l: '영국 (UK)', s: 'UK' }
      ],
      rows: [
        { 'in': '24', cm: '61', kr: '44', us: '00', eu: '32', uk: '4', note: '허리둘레 약 61cm' },
        { 'in': '25', cm: '64', kr: '44–55', us: '0', eu: '34', uk: '4–6', note: '허리둘레 약 63.5cm' },
        { 'in': '26', cm: '66', kr: '55', us: '2', eu: '34–36', uk: '6', note: '허리둘레 약 66cm' },
        { 'in': '27', cm: '69', kr: '55–66', us: '4', eu: '36', uk: '8', note: '허리둘레 약 68.5cm' },
        { 'in': '28', cm: '71', kr: '66', us: '6', eu: '38', uk: '10', note: '허리둘레 약 71cm' },
        { 'in': '29', cm: '74', kr: '66–77', us: '8', eu: '40', uk: '12', note: '허리둘레 약 73.5cm' },
        { 'in': '30', cm: '76', kr: '77', us: '10', eu: '40–42', uk: '14', note: '허리둘레 약 76cm' },
        { 'in': '31', cm: '79', kr: '77–88', us: '12', eu: '42', uk: '16', note: '허리둘레 약 78.5cm' },
        { 'in': '32', cm: '81', kr: '88', us: '14', eu: '44', uk: '18', note: '허리둘레 약 81cm' },
        { 'in': '33', cm: '84', kr: '88–99', us: '16', eu: '44–46', uk: '20', note: '허리둘레 약 84cm' },
        { 'in': '34', cm: '86', kr: '99', us: '18', eu: '46', uk: '22', note: '허리둘레 약 86cm' }
      ]
    },
    'women-shoes': {
      label: '여성 신발', short: '여성 신발',
      def: 6,
      systems: [
        { k: 'kr', l: '한국 (mm)', s: 'KR mm' },
        { k: 'jp', l: '일본 (cm)', s: 'JP cm' },
        { k: 'eu', l: '유럽 (EU)', s: 'EU' },
        { k: 'us', l: '미국 (US)', s: 'US' },
        { k: 'uk', l: '영국 (UK)', s: 'UK' }
      ],
      rows: [
        { kr: '220', jp: '22', eu: '35.5', us: '5', uk: '2.5' },
        { kr: '225', jp: '22.5', eu: '36', us: '5.5', uk: '3' },
        { kr: '230', jp: '23', eu: '36.5', us: '6', uk: '3.5' },
        { kr: '235', jp: '23.5', eu: '37.5', us: '6.5', uk: '4' },
        { kr: '240', jp: '24', eu: '38', us: '7', uk: '4.5' },
        { kr: '245', jp: '24.5', eu: '38.5', us: '7.5', uk: '5' },
        { kr: '250', jp: '25', eu: '39', us: '8', uk: '5.5' },
        { kr: '255', jp: '25.5', eu: '40', us: '8.5', uk: '6' },
        { kr: '260', jp: '26', eu: '40.5', us: '9', uk: '6.5' },
        { kr: '265', jp: '26.5', eu: '41', us: '9.5', uk: '7' },
        { kr: '270', jp: '27', eu: '42', us: '10', uk: '7.5' },
        { kr: '275', jp: '27.5', eu: '42.5', us: '10.5', uk: '8' },
        { kr: '280', jp: '28', eu: '43', us: '11', uk: '8.5' },
        { kr: '285', jp: '28.5', eu: '44', us: '11.5', uk: '9' },
        { kr: '290', jp: '29', eu: '44.5', us: '12', uk: '9.5' }
      ]
    },
    'men-tops': {
      label: '남성 상의·아우터', short: '남성 상의',
      def: 1,
      systems: [
        { k: 'kr', l: '한국 (KR)', s: 'KR' },
        { k: 'intl', l: '국제 (XS–XXL)', s: '국제' },
        { k: 'us', l: '미국 (US)', s: 'US' },
        { k: 'eu', l: '유럽 (EU)', s: 'EU' },
        { k: 'uk', l: '영국 (UK)', s: 'UK' },
        { k: 'jp', l: '일본 (JP)', s: 'JP' }
      ],
      rows: [
        { kr: '90', intl: 'XS', us: '34', eu: '44', uk: '34', jp: 'S', note: '가슴둘레 약 86–91cm' },
        { kr: '95', intl: 'S', us: '36', eu: '46', uk: '36', jp: 'M', note: '가슴둘레 약 91–96cm' },
        { kr: '100', intl: 'M', us: '38–40', eu: '48', uk: '38–40', jp: 'L', note: '가슴둘레 약 96–101cm' },
        { kr: '105', intl: 'L', us: '42', eu: '50', uk: '42', jp: 'XL', note: '가슴둘레 약 101–106cm' },
        { kr: '110', intl: 'XL', us: '44', eu: '52', uk: '44', jp: 'XXL', note: '가슴둘레 약 106–111cm' },
        { kr: '115', intl: 'XXL', us: '46', eu: '54', uk: '46', jp: '3XL', note: '가슴둘레 약 111–116cm' }
      ]
    },
    'men-bottoms': {
      label: '남성 하의·데님', short: '남성 하의',
      def: 2,
      systems: [
        { k: 'in', l: '데님 인치 (in)', s: '인치' },
        { k: 'cm', l: '허리둘레 (cm)', s: 'cm' },
        { k: 'kr', l: '한국 (KR)', s: 'KR' },
        { k: 'us', l: '미국 (US)', s: 'US' },
        { k: 'eu', l: '유럽 (EU)', s: 'EU' },
        { k: 'uk', l: '영국 (UK)', s: 'UK' }
      ],
      rows: [
        { 'in': '28', cm: '71', kr: '44', us: '28', eu: '44', uk: '28', note: '허리둘레 약 71cm' },
        { 'in': '29', cm: '74', kr: '—', us: '29', eu: '—', uk: '29', note: '홀수 인치는 인치·cm 실측으로 확인' },
        { 'in': '30', cm: '76', kr: '46', us: '30', eu: '46', uk: '30', note: '허리둘레 약 76cm' },
        { 'in': '31', cm: '79', kr: '—', us: '31', eu: '—', uk: '31', note: '홀수 인치는 인치·cm 실측으로 확인' },
        { 'in': '32', cm: '81', kr: '48', us: '32', eu: '48', uk: '32', note: '허리둘레 약 81cm' },
        { 'in': '33', cm: '84', kr: '—', us: '33', eu: '—', uk: '33', note: '홀수 인치는 인치·cm 실측으로 확인' },
        { 'in': '34', cm: '86', kr: '50', us: '34', eu: '50', uk: '34', note: '허리둘레 약 86cm' },
        { 'in': '36', cm: '91', kr: '52', us: '36', eu: '52', uk: '36', note: '허리둘레 약 91cm' },
        { 'in': '38', cm: '97', kr: '54', us: '38', eu: '54', uk: '38', note: '허리둘레 약 97cm' },
        { 'in': '40', cm: '102', kr: '56', us: '40', eu: '56', uk: '40', note: '허리둘레 약 102cm' }
      ]
    },
    'men-shoes': {
      label: '남성 신발', short: '남성 신발',
      def: 2,
      systems: [
        { k: 'kr', l: '한국 (mm)', s: 'KR mm' },
        { k: 'jp', l: '일본 (cm)', s: 'JP cm' },
        { k: 'eu', l: '유럽 (EU)', s: 'EU' },
        { k: 'us', l: '미국 (US)', s: 'US' },
        { k: 'uk', l: '영국 (UK)', s: 'UK' }
      ],
      rows: [
        { kr: '240', jp: '24', eu: '38.5', us: '6', uk: '5.5' },
        { kr: '245', jp: '24.5', eu: '39', us: '6.5', uk: '6' },
        { kr: '250', jp: '25', eu: '40', us: '7', uk: '6' },
        { kr: '255', jp: '25.5', eu: '40.5', us: '7.5', uk: '6.5' },
        { kr: '260', jp: '26', eu: '41', us: '8', uk: '7' },
        { kr: '265', jp: '26.5', eu: '42', us: '8.5', uk: '7.5' },
        { kr: '270', jp: '27', eu: '42.5', us: '9', uk: '8' },
        { kr: '275', jp: '27.5', eu: '43', us: '9.5', uk: '8.5' },
        { kr: '280', jp: '28', eu: '44', us: '10', uk: '9' },
        { kr: '285', jp: '28.5', eu: '44.5', us: '10.5', uk: '9.5' },
        { kr: '290', jp: '29', eu: '45', us: '11', uk: '10' },
        { kr: '295', jp: '29.5', eu: '45.5', us: '11.5', uk: '10.5' },
        { kr: '300', jp: '30', eu: '46', us: '12', uk: '11' },
        { kr: '305', jp: '30.5', eu: '47', us: '12.5', uk: '11.5' },
        { kr: '310', jp: '31', eu: '47.5', us: '13', uk: '12' }
      ]
    }
  };

  function catKey(gender, type) { return gender + '-' + type; }
  function catById(id) { return CATS[id] || null; }
  function sysOf(cat, k) {
    for (var i = 0; i < cat.systems.length; i++) if (cat.systems[i].k === k) return cat.systems[i];
    return null;
  }
  function rowIndexOf(cat, systemKey, value) {
    for (var i = 0; i < cat.rows.length; i++) {
      if (String(cat.rows[i][systemKey]) === String(value) && cat.rows[i][systemKey] !== '—') return i;
    }
    return -1;
  }

  /* ======================================================================
     2. size.html 변환기
     ====================================================================== */
  function initSizePage() {
    var root = $('#sizeApp');
    if (!root) return;

    var state = { gender: 'women', type: 'tops', from: 'kr', value: '55' };

    var genderBtns = $all('[data-gender]', root);
    var typeBtns = $all('[data-type]', root);
    var fromSel = $('#sizeFrom', root);
    var valueSel = $('#sizeValue', root);
    var resultGrid = $('#sizeResults', root);
    var resultNote = $('#sizeNote', root);
    var tableWrap = document.getElementById('sizeTableWrap');
    var catTitle = document.getElementById('sizeCatLabel');
    var lastIdx = -1;

    function currentCat() { return CATS[catKey(state.gender, state.type)]; }

    function syncSeg() {
      genderBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.gender === state.gender)); });
      typeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.type === state.type)); });
    }

    function resetToDefault(cat) {
      state.from = cat.systems[0].k;
      state.value = cat.rows[cat.def][cat.systems[0].k];
    }

    function render() {
      var cat = currentCat();
      var sysList = cat.systems;

      if (!sysOf(cat, state.from)) state.from = cat.systems[0].k;
      var idx = rowIndexOf(cat, state.from, state.value);
      if (idx < 0) idx = cat.def;
      var row = cat.rows[idx];
      state.value = row[state.from];

      syncSeg();
      if (catTitle) catTitle.textContent = cat.label;

      // 기준 표기 select
      fromSel.innerHTML = '';
      sysList.forEach(function (s) {
        var o = document.createElement('option');
        o.value = s.k; o.textContent = s.l;
        if (s.k === state.from) o.selected = true;
        fromSel.appendChild(o);
      });

      // 기준 값 select (중복·미표기 값 제외)
      valueSel.innerHTML = '';
      var seen = {};
      cat.rows.forEach(function (r) {
        var v = r[state.from];
        if (v === '—' || seen[v]) return;
        seen[v] = true;
        var o = document.createElement('option');
        o.value = v; o.textContent = v;
        if (v === state.value) o.selected = true;
        valueSel.appendChild(o);
      });

      // 결과 카드
      resultGrid.innerHTML = '';
      sysList.forEach(function (s) {
        var v = row[s.k];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'result-card' + (s.k === state.from ? ' is-source' : '');
        btn.dataset.sys = s.k;
        btn.disabled = (v === '—');
        if (v === '—') btn.style.opacity = '.45';

        var lab = document.createElement('span');
        lab.className = 'result-card__label';
        lab.textContent = s.l;
        var val = document.createElement('span');
        val.className = 'result-card__value';
        val.textContent = v;
        btn.appendChild(lab); btn.appendChild(val);

        if (v !== '—' && s.k !== state.from) {
          btn.setAttribute('aria-label', s.l + ' ' + v + ' — 이 표기로 다시 변환');
          btn.addEventListener('click', function () {
            state.from = s.k;
            state.value = v;
            render();
            if (window.matchMedia('(max-width: 640px)').matches) {
              root.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        } else {
          btn.disabled = true;
          btn.style.cursor = 'default';
        }
        resultGrid.appendChild(btn);
      });

      // 참고 문구
      resultNote.innerHTML = '';
      var tag = document.createElement('strong');
      tag.textContent = '참고';
      resultNote.appendChild(tag);
      var span = document.createElement('span');
      span.textContent = row.note || (cat.label + ' ' + row[state.from]);
      resultNote.appendChild(span);
      if (state.type === 'shoes') {
        var s2 = document.createElement('span');
        s2.textContent = 'KR mm = 신발 상자·라벨의 mm 표기(JP cm × 10). 상자의 cm 표기는 발 길이와 다를 수 있어요';
        resultNote.appendChild(s2);
      }

      // 대조표
      renderTable(cat, idx);
      lastIdx = idx;
    }

    function renderTable(cat, currentIdx) {
      var hasNote = cat.rows.some(function (r) { return !!r.note; });
      var html = '<div class="table-scroll"><table class="size-table"><caption>' + cat.label + ' 사이즈 대조표 · 행을 누르면 그 사이즈로 변환됩니다</caption><thead><tr>';
      cat.systems.forEach(function (s) { html += '<th scope="col">' + s.l + '</th>'; });
      if (hasNote) html += '<th scope="col" class="col-note">참고</th>';
      html += '</tr></thead><tbody>';
      cat.rows.forEach(function (r, i) {
        html += '<tr data-row="' + i + '"' + (i === currentIdx ? ' class="is-current" aria-current="true"' : '') + '>';
        cat.systems.forEach(function (s) { html += '<td>' + r[s.k] + '</td>'; });
        if (hasNote) html += '<td class="col-note">' + (r.note || '') + '</td>';
        html += '</tr>';
      });
      html += '</tbody></table></div>';
      tableWrap.innerHTML = html;

      $all('tbody tr', tableWrap).forEach(function (tr) {
        tr.addEventListener('click', function () {
          var i = parseInt(tr.dataset.row, 10);
          var r = cat.rows[i];
          var v = r[state.from];
          if (v === '—') {
            // 기준 표기에 값이 없으면 대표 표기(첫 번째 시스템)로 전환
            state.from = cat.systems[0].k;
            v = r[state.from];
            if (v === '—') { state.from = 'in'; v = r['in']; }
          }
          state.value = v;
          render();
        });
      });
    }

    genderBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.gender === b.dataset.gender) return;
        state.gender = b.dataset.gender;
        resetToDefault(currentCat());
        render();
      });
    });
    typeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.type === b.dataset.type) return;
        state.type = b.dataset.type;
        resetToDefault(currentCat());
        render();
      });
    });
    fromSel.addEventListener('change', function () {
      var cat = currentCat();
      state.from = fromSel.value;
      // 기준 표기만 바꾸고 같은 행(같은 사이즈)을 유지한다
      if (lastIdx >= 0 && cat.rows[lastIdx] && cat.rows[lastIdx][state.from] !== '—') {
        state.value = cat.rows[lastIdx][state.from];
      } else {
        state.value = cat.rows[cat.def][state.from];
        if (state.value === '—') state.value = cat.rows[cat.def].in;
      }
      render();
    });
    valueSel.addEventListener('change', function () {
      state.value = valueSel.value;
      render();
    });

    render();
  }

  /* ======================================================================
     3. 홈 빠른 확인 위젯
     ====================================================================== */
  function initQuickCheck() {
    var box = $('#quickCheck');
    if (!box) return;
    var typeSel = $('#qcType', box);
    var valSel = $('#qcValue', box);
    var out = $('#qcOut', box);

    var order = ['women-tops', 'women-bottoms', 'women-shoes', 'men-tops', 'men-bottoms', 'men-shoes'];
    order.forEach(function (id) {
      var o = document.createElement('option');
      o.value = id; o.textContent = CATS[id].short;
      typeSel.appendChild(o);
    });

    function fillValues(cat) {
      valSel.innerHTML = '';
      var primary = cat.systems[0].k;
      var seen = {};
      cat.rows.forEach(function (r) {
        var v = r[primary];
        if (v === '—' || seen[v]) return;
        seen[v] = true;
        var o = document.createElement('option');
        o.value = v; o.textContent = v + (primary === 'kr' && /^\d{3}$/.test(v) ? ' mm' : '');
        valSel.appendChild(o);
      });
      valSel.value = cat.rows[cat.def][primary];
    }

    function renderOut() {
      var cat = CATS[typeSel.value];
      var primary = cat.systems[0].k;
      var idx = rowIndexOf(cat, primary, valSel.value);
      if (idx < 0) idx = cat.def;
      var row = cat.rows[idx];

      var html = '<b>' + row[primary] + '</b>';
      cat.systems.forEach(function (s) {
        if (s.k === primary) return;
        var v = row[s.k];
        if (v === '—') return;
        html += '<span><i>' + s.s + '</i>' + v + '</span>';
      });
      out.innerHTML = html;
    }

    typeSel.addEventListener('change', function () {
      fillValues(CATS[typeSel.value]);
      renderOut();
    });
    valSel.addEventListener('change', renderOut);

    fillValues(CATS['women-tops']);
    renderOut();
  }

  /* ======================================================================
     4. care.html 세탁기호 해석기
     ====================================================================== */
  var CARE_CATS = {
    wash: '세탁',
    bleach: '표백',
    tumble: '건조기',
    dry: '자연건조',
    iron: '다림질',
    clean: '드라이·웻클리닝',
    etc: '짜기·기타'
  };

  var CARE = {
    wash30: {
      cat: 'wash', name: '30°C 물세탁',
      desc: '세탁기로 물세탁할 수 있어요. 물 온도는 최고 30°C(찬물~미지근한 물)를 넘기지 마세요.',
      cautions: [
        '울·캐시미어·실크는 30°C 이하의 미지근한 물과 중성(울 전용) 세제로 세탁하세요.',
        '피·땀 같은 단백질 오염은 뜨거운 물에서 굳어 잘 지워지지 않으니 30°C 이하가 안전합니다.',
        '헹굼은 2~3회, 탈수는 약하게(짧게) 돌리세요.'
      ],
      keys: '30 30도 30c 찬물 미지근 물세탁 세탁기 울 중성세제'
    },
    wash40: {
      cat: 'wash', name: '40°C 물세탁',
      desc: '세탁기로 물세탁할 수 있어요. 물 온도는 최고 40°C까지 괜찮아요.',
      cautions: [
        '면·폴리에스터·면 혼방 등 일반 소재에 무난한 온도입니다.',
        '색깔 옷은 첫 세탁 때 다른 옷과 분리해 물 빠짐을 확인하세요.',
        '울·실크·단백질 섬유에는 40°C도 뜨거워요. 소재를 먼저 확인하세요.'
      ],
      keys: '40 40도 40c 미온수 물세탁 세탁기 면'
    },
    handwash: {
      cat: 'wash', name: '손세탁',
      desc: '세탁기 대신 손으로 조물조물 빨아야 해요. 물 온도는 30°C 이하, 5~10분 안에 빨고 충분히 헹궈 주세요.',
      cautions: [
        '울 니트는 누르듯이 주물러 빼고, 비틀어 짜지 마세요. 수건에 눌러 물기를 뺍니다.',
        '미온수에 중성세제를 완전히 녹인 뒤 옷을 넣으세요.',
        '세탁기 “울 코스”가 있어도 라벨이 손세탁이면 손세탁이 가장 안전합니다.'
      ],
      keys: '손세탁 손빨래 울 니트 실크 미지근 중성세제 30'
    },
    gentlewash: {
      cat: 'wash', name: '약하게 세탁',
      desc: '세탁기 약한 코스(울·섬세 코스)로 세탁하세요. 물 온도는 라벨의 숫자(30·40 등)를 따르고, 탈수는 약하게 하세요.',
      cautions: [
        '세탁망에 넣고, 지퍼·단추는 잠그거나 뒤집어서 세탁하세요.',
        '강한 탈수는 니트의 늘어짐과 보풀을 부릅니다.'
      ],
      keys: '약하게 세탁 약회전 섬세 코스 울 코스 세탁망'
    },
    nowash: {
      cat: 'wash', name: '물세탁 불가',
      desc: '물에 담그거나 세탁기로 빨면 안 돼요. 가죽·스웨이드·코팅 소재, 안쪽에 구조물이 들어간 옷, 금속·가죽 장식이 있는 옷에 자주 붙습니다.',
      cautions: [
        '겉감이 천이어도 안감·패딩·장식 때문에 물이 들어가면 망가질 수 있습니다.',
        '가죽·스웨이드는 전용 크림·브러시로 관리하고, 큰 얼룩은 전문점에 맡기세요.',
        '드라이클리닝 기호가 함께 있으면 그 표기를 따르세요.'
      ],
      keys: '물세탁 불가 손세탁 금지 가죽 스웨이드 코팅 드라이'
    },

    bleach_chlorine: {
      cat: 'bleach', name: '염소계 표백 가능',
      desc: '흰 옷에 한해 염소계 표백제(락스)를 쓸 수 있어요.',
      cautions: [
        '색깔 있는 옷, 울·실크·캐시미어에는 절대 쓰지 마세요. 탈색과 손상이 생깁니다.',
        '표백제는 찬물에 희석해 5~10분 이상 담가 두지 마세요.',
        '염소 표백한 옷은 햇볕에 말리면 누렇게 될 수 있어 그늘에서 말리세요.'
      ],
      keys: '염소 표백 락스 흰옷 표백제 Cl'
    },
    bleach_oxygen: {
      cat: 'bleach', name: '산소계 표백 가능',
      desc: '산소계 표백제(과탄산소다 등)를 쓸 수 있어요. 색깔 옷에도 비교적 안전한 표백 방법입니다.',
      cautions: [
        '미온수(30~40°C)에 녹이면 효과가 좋고, 찬물에서는 잘 녹지 않을 수 있어요.',
        '울·실크는 산소계 표백도 피하는 편이 안전합니다.'
      ],
      keys: '산소계 표백 과탄산소다 색깔 옷 O2'
    },
    bleach_no: {
      cat: 'bleach', name: '표백 불가',
      desc: '표백제를 쓰지 마세요. 색이 빠지거나 섬유가 상할 수 있어요.',
      cautions: [
        '얼룩은 미지근한 물과 중성세제로 먼저 지워 보세요.',
        '흰옷의 누런 때는 산소계라도 라벨을 먼저 확인하세요.'
      ],
      keys: '표백 불가 락스 금지 산소계 금지'
    },

    tumble_ok: {
      cat: 'tumble', name: '건조기 사용 가능',
      desc: '의류 건조기(회전식)로 말려도 돼요.',
      cautions: [
        '수축이 걱정되는 면·울·레이온은 자연건조가 안전합니다.',
        '건조기 사용 후 바로 꺼내지 않으면 구김이 생깁니다.'
      ],
      keys: '건조기 사용 가능 텀블러 회전 건조'
    },
    tumble_low: {
      cat: 'tumble', name: '건조기 저온',
      desc: '의류 건조기는 저온(낮은 열)으로만 사용하세요.',
      cautions: [
        '합성섬유·캐시미어·확장된 니트는 고온에서 수축하거나 변형될 수 있습니다.',
        '가능하면 자연건조(뉘어서·그늘)가 옷을 더 오래 유지시킵니다.'
      ],
      keys: '건조기 저온 약한 열 텀블러 텀블저온'
    },
    tumble_no: {
      cat: 'tumble', name: '건조기 사용 불가',
      desc: '의류 건조기에 넣지 마세요. 열로 줄어들거나 변형될 수 있어요.',
      cautions: [
        '자연건조 기호(옷걸이·뉘어서·그늘)를 함께 확인하세요.',
        '울·캐시미어·레이온·스판 소재는 열과 회전에 특히 약합니다.'
      ],
      keys: '건조기 불가 텀블러 금지 자연건조'
    },

    dry_hang: {
      cat: 'dry', name: '옷걸이에 걸어서 건조',
      desc: '옷걸이에 걸어 통풍이 잘 되는 곳에서 말리세요.',
      cautions: [
        '니트·울·캐시미어는 옷걸이에 걸면 어깨가 늘어나니 눕혀서 말리세요.',
        '직사광선은 피하고 그늘에서 말리면 색 빠짐과 변색을 줄일 수 있습니다.'
      ],
      keys: '옷걸이 건조 걸어서 자연건조 그늘'
    },
    dry_flat: {
      cat: 'dry', name: '뉘어서(눕혀서) 건조',
      desc: '마른 수건 위에 펼쳐 눕혀서 말리세요. 니트·울·캐시미어·실크에 자주 붙는 기호예요.',
      cautions: [
        '물기를 비틀어 짜지 말고 수건으로 눌러 빼세요.',
        '옷 모양을 반듯하게 잡아 두고, 뒤집어 말리면 색 빠짐을 줄일 수 있습니다.'
      ],
      keys: '뉘어서 눕혀서 평건조 평평 건조 니트 울'
    },
    dry_shade: {
      cat: 'dry', name: '그늘에서 건조',
      desc: '직사광선을 피해 그늘에서 말리세요. 색 빠짐과 누렇게 되는 변색을 막아 줍니다.',
      cautions: [
        '검은 옷·진한 색·염소 표백한 흰 옷은 특히 햇볕을 피하세요.',
        '바람이 통하는 그늘진 곳이 가장 좋습니다.'
      ],
      keys: '그늘 건조 그늘지고 햇빛 금지 색빠짐'
    },

    iron_low: {
      cat: 'iron', name: '다림질 저온 (80~120°C)',
      desc: '낮은 온도로 다림질하세요. 나일론·폴리에스터·아세테이트 등 열에 약한 소재에 주로 붙습니다.',
      cautions: [
        '천을 한 겹 대고 다리면 광택·눌림을 막을 수 있습니다.',
        '스팀은 섬유에 따라 자국이 남을 수 있어 피하세요.'
      ],
      keys: '다림질 저온 80 120 나일론 폴리 아세테이트'
    },
    iron_mid: {
      cat: 'iron', name: '다림질 중온 (140~160°C)',
      desc: '중간 온도로 다림질하세요. 면 혼방·울에 무난한 온도입니다.',
      cautions: [
        '울은 천을 대고 스팀 없이 살짝 다리세요. 직접 문지르면 광택이 생깁니다.',
        '모양을 잡을 때는 옷이 완전히 마르기 전이 좋습니다.'
      ],
      keys: '다림질 중온 140 160 면 혼방 울'
    },
    iron_high: {
      cat: 'iron', name: '다림질 고온 (180~210°C)',
      desc: '높은 온도로 다림질하세요. 면·린넨처럼 열에 강한 천연섬유에 붙습니다.',
      cautions: [
        '면·린넨은 약간 축축할 때 다리면 주름이 잘 펴집니다.',
        '단추·지퍼·장식 위에는 천을 대고 지나가세요.'
      ],
      keys: '다림질 고온 180 210 면 린넨'
    },
    iron_no: {
      cat: 'iron', name: '다림질 불가',
      desc: '다리미를 대지 마세요. 열에 눌리거나 녹아서 되돌릴 수 없어요.',
      cautions: [
        '코팅·가죽·스웨이드·아세테이트·스팽글·비닐 소재에 주로 붙습니다.',
        '주름이 신경 쓰이면 스팀을 멀리서 짧게 쐬는 정도만 하세요.'
      ],
      keys: '다림질 불가 다리미 금지 코팅 가죽 스웨이드'
    },

    dry_p: {
      cat: 'clean', name: '드라이클리닝 가능 (P)',
      desc: '전문 드라이클리닝으로 세탁하세요. 테트라클로로에틸렌 등 일반적인 드라이 용제를 쓸 수 있다는 뜻입니다.',
      cautions: [
        '가정용 “드라이 전용 시트”는 이 기호의 대체가 아닙니다.',
        '얼룩은 미리 말리지 말고 세탁점에 알려 주세요.'
      ],
      keys: '드라이클리닝 P 테트라클로로에틸렌 전문 세탁'
    },
    dry_f: {
      cat: 'clean', name: '드라이 – 석유계 용제 (F)',
      desc: '석유계(탄화수소) 용제로만 드라이클리닝하세요. 세탁점에 이 표기를 꼭 보여 주세요.',
      cautions: [
        '용제 종류가 정해져 있는 기호라 일반 드라이클리닝으로 맡기면 안 될 수 있습니다.',
        'P·F 표기가 헷갈리면 라벨 사진을 세탁점에 보여 주세요.'
      ],
      keys: '드라이 F 석유계 용제 탄화수소 드라이클리닝'
    },
    dry_w: {
      cat: 'clean', name: '웻클리닝 가능 (W)',
      desc: '전문점에서 물을 사용하는 웻클리닝(물세탁)으로 세탁할 수 있어요. 집에서 세탁기로 빨라는 뜻은 아닙니다.',
      cautions: [
        '전문 세탁점에 “웻클리닝 가능” 표기임을 알려 주세요.',
        '가정 세탁은 라벨의 물세탁 기호가 있을 때만 하세요.'
      ],
      keys: '웻클리닝 W 물세탁 전문 물'
    },
    dry_no: {
      cat: 'clean', name: '드라이클리닝 불가',
      desc: '드라이클리닝(용제 세탁)을 하지 마세요. 물세탁만 가능하다는 뜻입니다.',
      cautions: [
        '코팅·우레탄·천연모피·비즈 장식 등 용제에 손상되는 소재에 붙습니다.',
        '세탁 전 라벨의 물세탁 기호(온도·손세탁·약하게)를 확인하세요.'
      ],
      keys: '드라이클리닝 불가 드라이 금지'
    },

    wring_gentle: {
      cat: 'etc', name: '약하게 짜기',
      desc: '물기를 뺄 때는 약하게만 짜세요. 세게 비틀면 옷이 늘어나거나 모양이 틀어집니다.',
      cautions: [
        '니트·울은 비틀지 말고 수건에 눌러 물기를 빼는 편이 가장 안전합니다.'
      ],
      keys: '약하게 짜기 비틀기 약하게 짜기'
    },
    wring_no: {
      cat: 'etc', name: '짜지 마시오',
      desc: '비틀어 짜지 마세요. 물기는 수건으로 눌러 빼고 눕혀서 말리세요.',
      cautions: [
        '니트·실크·레이온·울에 자주 붙습니다.',
        '세탁기에 탈수 기능을 쓰는 것도 피하세요.'
      ],
      keys: '짜지 마시오 짜지마 비틀기 금지 탈수 금지'
    }
  };

  function initCarePage() {
    var root = $('#careApp');
    if (!root) return;

    var tiles = $all('.care-tile', root);
    var chips = $all('.chip', root);
    var search = $('#careSearch', root);
    var countEl = $('#careCount', root);
    var emptyEl = $('#careEmpty', root);
    var gridEl = $('#careGrid', root);

    var panel = $('#careDetail');
    var backdrop = $('#careBackdrop');
    var closeBtn = $('#careClose');

    var activeCat = 'all';
    var activeId = null;

    function applyFilters() {
      var q = (search.value || '').trim().toLowerCase();
      var tokens = q.split(/\s+/).filter(Boolean);
      var shown = 0;

      tiles.forEach(function (tile) {
        var id = tile.dataset.id;
        var item = CARE[id];
        var catOk = (activeCat === 'all' || item.cat === activeCat);
        var hay = (item.name + ' ' + item.desc + ' ' + item.cautions.join(' ') + ' ' + item.keys + ' ' + CARE_CATS[item.cat]).toLowerCase();
        var qOk = tokens.every(function (tk) { return hay.indexOf(tk) !== -1; });
        var ok = catOk && qOk;
        tile.hidden = !ok;
        if (ok) shown++;
      });

      countEl.textContent = shown ? (shown + '개 기호') : '';
      emptyEl.hidden = shown !== 0;
    }

    function renderDetail(id) {
      var item = CARE[id];
      var tile = null;
      tiles.forEach(function (t) { if (t.dataset.id === id) tile = t; });
      if (!item || !tile) return;
      var svg = tile.querySelector('svg');

      panel.innerHTML = '';
      var close = document.createElement('button');
      close.type = 'button'; close.className = 'care-detail__close'; close.id = 'careClose';
      close.textContent = '닫기 ✕';
      close.addEventListener('click', closeSheet);
      panel.appendChild(close);

      var top = document.createElement('div'); top.className = 'care-detail__top';
      var icon = document.createElement('div'); icon.className = 'care-detail__icon';
      if (svg) icon.appendChild(svg.cloneNode(true));
      var head = document.createElement('div');
      var cat = document.createElement('p'); cat.className = 'care-detail__cat'; cat.textContent = CARE_CATS[item.cat];
      var name = document.createElement('h2'); name.className = 'care-detail__name'; name.textContent = item.name;
      head.appendChild(cat); head.appendChild(name);
      top.appendChild(icon); top.appendChild(head);
      panel.appendChild(top);

      var desc = document.createElement('p'); desc.className = 'care-detail__desc'; desc.textContent = item.desc;
      panel.appendChild(desc);

      var sub = document.createElement('p'); sub.className = 'care-detail__sub'; sub.textContent = '소재·주의사항';
      panel.appendChild(sub);

      var ul = document.createElement('ul'); ul.className = 'care-detail__list';
      item.cautions.forEach(function (c) {
        var li = document.createElement('li'); li.textContent = c; ul.appendChild(li);
      });
      panel.appendChild(ul);

      panel.setAttribute('aria-label', item.name + ' 설명');
    }

    function openSheet() {
      if (window.matchMedia('(max-width: 960px)').matches) {
        panel.classList.add('is-open');
        backdrop.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    }
    function closeSheet() {
      panel.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    function select(id) {
      activeId = id;
      tiles.forEach(function (t) { t.setAttribute('aria-pressed', String(t.dataset.id === id)); });
      renderDetail(id);
      openSheet();
    }

    tiles.forEach(function (tile) {
      tile.addEventListener('click', function () { select(tile.dataset.id); });
    });

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeCat = chip.dataset.cat;
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        applyFilters();
      });
    });

    search.addEventListener('input', applyFilters);
    if (backdrop) backdrop.addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSheet();
    });
    window.addEventListener('resize', function () {
      if (!window.matchMedia('(max-width: 960px)').matches) closeSheet();
    });

    applyFilters();
  }

  /* ======================================================================
     bootstrap
     ====================================================================== */
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    initSizePage();
    initQuickCheck();
    initCarePage();
    // footer year
    $all('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  });
})();
