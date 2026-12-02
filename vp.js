// 학생 VPython 작품 바로 실행: 스크린샷을 누르면 학생이 저장한 glowscript.org 프로그램(또는 VPyLab 실행 파일)이 화면 가득 열린다.
// 메뉴에서 작품을 고르면 미리 불러 두어, 누르는 순간 바로 보이게 한다. 닫기: ✕ 단추 · 바깥 누르기 · Esc.
(function () {
  var D = {
    hoppang: { kind: "gs", title: "호빵 고르기! · 10808 김준희 · 10819 송서연", keys: '<span class="kbd">Space</span> 호빵맨이 멈춘 호빵 = 오늘의 운세',
      url: "https://www.glowscript.org/#/user/dg2026819/folder/MyPrograms/program/%ED%98%B8%EB%B9%B5%EA%B3%A0%EB%A5%B4%EA%B8%B0%21", crop: [8, 54, 640, 400] },
    dino: { kind: "local", title: "공룡 게임 · 10206 김원호 · 10228 최지호", keys: '<span class="kbd">Space</span> 꾹 누르면 점프, 떼면 제자리 (화면을 한 번 눌러 시작)',
      url: "demos/dino.html", ext: "https://github.com/dg2026228-collab/2026-vpython-project" },
    space: { kind: "gs", title: "우주 낙하 시뮬레이터 · 10208 김태찬 · 10214 심정은", keys: '<span class="kbd">Space</span> 낙하 시작 · <span class="kbd">←</span><span class="kbd">→</span><span class="kbd">↑</span><span class="kbd">↓</span> 이동',
      url: "https://www.glowscript.org/#/user/dg2026214/folder/MyPrograms/program/%25EC%2588%2598%25ED%2596%2589", crop: [8, 51, 640, 400] },
    cell: { kind: "gs", title: "체세포 분열 · 10818 서민국 · 10822 이서준", keys: '<span class="kbd">1</span> 중기 → <span class="kbd">2</span> 방추사 → <span class="kbd">3</span> 후기 (키를 잠깐 누르고 있기)',
      url: "https://www.glowscript.org/#/user/dg2026818/folder/MyPrograms/program/ddfdfd", crop: [8, 51, 640, 400] },
    buffon: { kind: "gs", title: "뷔퐁의 바늘로 π 구하기 · 10624 최우빈 · 10625 최원영", keys: '<span class="kbd">Space</span> 꾹 누르면 바늘을 계속 던짐 · 아래에 π 추정값',
      url: "https://www.glowscript.org/#/user/dg2026625/folder/MyPrograms/program/Buffon%27sneedle%28simulation%29", crop: [8, 51, 640, 560] }
  };
  window.VPDEMOS = D;

  // 이 컴퓨터에서 연 덱(파일 · localhost)과 GitHub 페이지에서는 덱 안에 바로 띄운다.
  // 그 밖의 곳(claude.ai 아티팩트 등)은 다른 사이트를 덱 안에 넣을 수 없어, 스크린샷을 새 탭 링크로 바꾼다.
  var EMBED = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || /\.github\.io$/.test(location.hostname);

  // 제목 장의 노트북 화면: 그 장이 열려 있는 동안만 학생 작품을 실행한다(누르거나 키를 받지는 않음).
  if (EMBED) document.querySelectorAll(".lapemb[data-src]").forEach(function (el) {
    var d = D[el.dataset.src], sec = el.closest(".slide"), lf = null; if (!d || !sec) return;
    function on() {
      if (lf) return;
      var W = el.clientWidth, H = el.clientHeight, c = d.crop, s = Math.max(W / c[2], H / c[3]);
      lf = document.createElement("iframe"); lf.tabIndex = -1; lf.setAttribute("aria-hidden", "true"); lf.title = d.title;
      lf.style.left = ((W - c[2] * s) / 2 - c[0] * s) + "px"; lf.style.top = ((H - c[3] * s) / 2 - c[1] * s) + "px"; lf.style.transform = "scale(" + s + ")";
      lf.onload = function () { var f = lf; setTimeout(function () { if (f) f.classList.add("on"); }, 1800); };
      lf.src = d.url; el.appendChild(lf);
    }
    function off() { if (lf) { lf.remove(); lf = null; } }
    new MutationObserver(function () { if (sec.classList.contains("active")) on(); else off(); }).observe(sec, { attributes: true, attributeFilter: ["class"] });
    if (sec.classList.contains("active")) on();
  });

  if (!EMBED) {
    document.querySelectorAll("[data-demo]").forEach(function (b) {
      var d = D[b.dataset.demo]; if (!d) return;
      var a = document.createElement("a"); a.className = b.className; a.href = d.kind === "gs" ? d.url : d.ext;
      a.target = "_blank"; a.rel = "noopener"; a.innerHTML = b.innerHTML;
      var run = a.querySelector(".run"); if (run) run.innerHTML = d.kind === "gs" ? "<i>▶</i>새 탭에서 실행 ↗" : "<i>↗</i>깃허브 코드 · 로그 보기";
      b.parentNode.replaceChild(a, b);
    });
    return;
  }

  var box = document.createElement("div"); box.id = "vpLive";
  box.innerHTML = '<div class="vlh"><b></b><span class="keys"></span><a class="ext" target="_blank" rel="noopener">새 창에서 열기 ↗</a><button type="button" class="x">닫기 ✕</button></div>' +
    '<div class="clip"><iframe title="학생 작품 실행" allow="autoplay; fullscreen"></iframe><div class="wait">학생 작품을 불러오는 중…</div></div>' +
    '<div class="tip">화면을 한 번 누른 뒤 키보드로 조작 · 닫기: ✕ 또는 바깥 누르기</div>';
  document.body.appendChild(box);
  var fr = box.querySelector("iframe"), clip = box.querySelector(".clip"), cur = null, loaded = null;

  function layout(k) {
    var d = D[k], W = innerWidth * 0.94, H = innerHeight * 0.80;
    if (d.kind === "gs") {
      var c = d.crop, s = Math.min(W / c[2], H / c[3], 2.6);
      clip.style.width = Math.round(c[2] * s) + "px"; clip.style.height = Math.round(c[3] * s) + "px";
      fr.style.width = "1280px"; fr.style.height = "900px";
      fr.style.transform = "translate(" + (-c[0] * s) + "px," + (-c[1] * s) + "px) scale(" + s + ")";
    } else {
      var w = Math.min(W, H * 16 / 9), h = w * 9 / 16;
      clip.style.width = Math.round(w) + "px"; clip.style.height = Math.round(h) + "px";
      fr.style.width = "100%"; fr.style.height = "100%"; fr.style.transform = "none";
    }
  }
  function load(k) {
    if (loaded === k) return;
    loaded = k; clip.classList.remove("ready"); layout(k);
    fr.onload = function () { setTimeout(function () { clip.classList.add("ready"); }, 1200); };
    fr.src = D[k].url;
  }
  function unload() { loaded = null; fr.removeAttribute("src"); try { fr.src = "about:blank"; } catch (e) {} clip.classList.remove("ready"); }
  function open(k) {
    var d = D[k]; if (!d) return; cur = k; load(k); layout(k);
    box.querySelector(".vlh b").textContent = d.title;
    box.querySelector(".keys").innerHTML = d.keys;
    var a = box.querySelector(".ext"); a.href = d.ext || d.url;
    box.classList.add("open");
    setTimeout(function () { try { fr.focus(); } catch (e) {} }, 80);
  }
  function close() { box.classList.remove("open"); cur = null; try { window.focus(); } catch (e) {} }

  box.querySelector(".x").addEventListener("click", function (e) { e.stopPropagation(); close(); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  box.querySelector(".ext").addEventListener("click", function (e) { e.stopPropagation(); });
  addEventListener("resize", function () { if (loaded) layout(loaded); });
  // 실행 창이 열려 있는 동안은 장을 넘기지 않는다
  addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    e.stopImmediatePropagation();
  }, true);

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-demo]"); if (!b) return;
    e.stopPropagation(); e.preventDefault(); open(b.dataset.demo);
  });

  // 메뉴에서 보이는 작품을 미리 불러 두기, 시연 장을 떠나면 내려놓기
  function sync() {
    var sec = document.getElementById("vDemo"); if (!sec) return;
    if (!sec.classList.contains("active")) { if (loaded && !box.classList.contains("open")) unload(); return; }
    var pane = sec.querySelector(".pane.on [data-demo]");
    if (pane && !box.classList.contains("open")) load(pane.dataset.demo);
  }
  var obs = new MutationObserver(function () { setTimeout(sync, 50); });
  document.querySelectorAll("#vDemo, #vDemo .pane").forEach(function (el) { obs.observe(el, { attributes: true, attributeFilter: ["class"] }); });
})();

// 2학년 제목 장 · 학생 노트북 화면: k-평균 군집이 실시간으로 돌고(중심이 평균으로 옮겨 가며 영역이 바뀜),
// 오른쪽 아래에는 실습실에서 학생이 그린 랜덤 포레스트 깊이별 F1(실제 값)을 네온 선으로 그린다. 그 장이 열려 있는 동안만 돈다.
(function () {
  var cv = document.querySelector("canvas.mlviz"); if (!cv) return;
  var sec = cv.closest(".slide"), g = cv.getContext("2d"), W = cv.width, H = cv.height;
  var PAL = [[255, 72, 140], [56, 170, 255], [255, 205, 60], [52, 211, 153], [167, 139, 250]], BG = [7, 10, 24], GRAY = [150, 160, 185];
  var K = 5, pts, cent, from, assign, iter, changed, hold, stage, st, trails, running = false, frame = 0;
  // 랜덤 포레스트 깊이별 F1 · 데이터 과학 실습실 학생 질문에서 나온 결과(깊이 15 · 20의 시험용 값은 그래프에서 읽음)
  var RF = { d: [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20], tr: [.183, .193, .197, .217, .231, .268, .308, .364, .554, .801, .959, .99], te: [.155, .17, .177, .198, .201, .232, .239, .256, .297, .252, .128, .135] };
  function randn() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function gen() {
    pts = []; var cs = [];
    while (cs.length < K) { var c = [90 + Math.random() * (W - 520), 150 + Math.random() * (H - 260)], ok = cs.every(function (q) { return Math.hypot(q[0] - c[0], q[1] - c[1]) > 210; }); if (ok) cs.push(c); }
    cs.forEach(function (c) { var n = 55 + Math.floor(Math.random() * 30), s = 45 + Math.random() * 30; for (var i = 0; i < n; i++) pts.push({ x: c[0] + randn() * s, y: c[1] + randn() * s, a: -1, col: GRAY.slice(), c0: GRAY.slice() }); });
    for (var i = 0; i < 40; i++) pts.push({ x: 60 + Math.random() * (W - 120), y: 120 + Math.random() * (H - 180), a: -1, col: GRAY.slice(), c0: GRAY.slice() });
    var pick = pts.slice().sort(function () { return Math.random() - .5; }).slice(0, K);
    cent = pick.map(function (p) { return { x: p.x, y: p.y }; }); from = cent.map(function (c) { return { x: c.x, y: c.y }; });
    trails = cent.map(function (c) { return [[c.x, c.y]]; }); iter = 0; changed = pts.length; hold = 0; stage = "assign"; st = performance.now();
  }
  function assignStep() {
    changed = 0;
    pts.forEach(function (p) { var b = 0, bd = 1e18; cent.forEach(function (c, k) { var d = (p.x - c.x) * (p.x - c.x) + (p.y - c.y) * (p.y - c.y); if (d < bd) { bd = d; b = k; } }); if (b !== p.a) { changed++; p.a = b; } p.c0 = p.col.slice(); });
    iter++;
  }
  function updateStep() {
    from = cent.map(function (c) { return { x: c.x, y: c.y }; });
    cent = cent.map(function (c, k) { var sx = 0, sy = 0, n = 0; pts.forEach(function (p) { if (p.a === k) { sx += p.x; sy += p.y; n++; } }); return n ? { x: sx / n, y: sy / n } : c; });
    cent.forEach(function (c, k) { trails[k].push([c.x, c.y]); });
  }
  function curCent(t) { return cent.map(function (c, k) { return { x: lerp(from[k].x, c.x, t), y: lerp(from[k].y, c.y, t) }; }); }
  var GW = 150, GH = 94, off = document.createElement("canvas"); off.width = GW; off.height = GH;
  var og = off.getContext("2d"), img = og.createImageData(GW, GH);
  function field(cc) {
    for (var yy = 0; yy < GH; yy++) for (var xx = 0; xx < GW; xx++) {
      var X = (xx + .5) / GW * W, Y = (yy + .5) / GH * H, b = 0, d1 = 1e9, d2 = 1e9;
      for (var k = 0; k < K; k++) { var d = Math.hypot(X - cc[k].x, Y - cc[k].y); if (d < d1) { d2 = d1; d1 = d; b = k; } else if (d < d2) d2 = d; }
      var br = .13 + .32 * Math.exp(-d1 / 230), edge = Math.min(1, (d2 - d1) / 14), q = (yy * GW + xx) * 4;
      for (var ch = 0; ch < 3; ch++) img.data[q + ch] = (BG[ch] * (1 - br) + PAL[b][ch] * br) * (.55 + .45 * edge);
      img.data[q + 3] = 255;
    }
    og.putImageData(img, 0, 0);
  }
  function rfInset(prog) {
    var x0 = W - 420, y0 = H - 262, w = 396, h = 240, px = function (d) { return x0 + 46 + (w - 66) * (d - 1) / 19; }, py = function (v) { return y0 + h - 34 - (h - 84) * v; };
    g.fillStyle = "rgba(5,8,20,.82)"; g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 1.5; g.beginPath(); g.roundRect ? g.roundRect(x0, y0, w, h, 14) : g.rect(x0, y0, w, h); g.fill(); g.stroke();
    g.fillStyle = "#e2e8f0"; g.font = "800 20px Pretendard, sans-serif"; g.fillText("랜덤 포레스트 · 나무 깊이별 F1", x0 + 16, y0 + 30);
    g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 1; [0, .5, 1].forEach(function (v) { g.beginPath(); g.moveTo(px(1), py(v)); g.lineTo(px(20), py(v)); g.stroke(); });
    g.fillStyle = "rgba(203,213,225,.7)"; g.font = "600 14px Pretendard, sans-serif"; g.fillText("깊이 1", px(1) - 10, y0 + h - 12); g.fillText("10", px(10) - 8, y0 + h - 12); g.fillText("20", px(20) - 8, y0 + h - 12);
    var n = RF.d.length, upto = prog * (n - 1);
    [["tr", "#38bdf8", "학습용"], ["te", "#f472b6", "시험용"]].forEach(function (L, li) {
      g.beginPath(); for (var i = 0; i <= Math.min(n - 1, Math.ceil(upto)); i++) { var f = Math.min(1, upto - i + 1), x = px(RF.d[i]), y = py(RF[L[0]][i]);
        if (i && f < 1) { x = lerp(px(RF.d[i - 1]), x, f); y = lerp(py(RF[L[0]][i - 1]), y, f); } i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.strokeStyle = L[1]; g.lineWidth = 4; g.shadowColor = L[1]; g.shadowBlur = 14; g.stroke(); g.shadowBlur = 0;
      g.fillStyle = L[1]; g.font = "800 16px Pretendard, sans-serif"; g.fillText("● " + L[2], x0 + w - 150 + li * 72, y0 + 30);
    });
    if (upto >= 8) { var x10 = px(10), y10 = py(.297); g.fillStyle = "#fde68a"; g.shadowColor = "#fde68a"; g.shadowBlur = 16; g.beginPath(); g.arc(x10, y10, 7, 0, 6.2832); g.fill(); g.shadowBlur = 0;
      g.font = "800 15px Pretendard, sans-serif"; g.fillText("시험용 최고", x10 - 36, y10 - 14); }
    if (upto >= 10) { g.fillStyle = "rgba(244,114,182,.95)"; g.font = "800 17px Pretendard, sans-serif"; g.fillText("과대적합!", px(15) - 30, py(.6)); }
  }
  function draw(now) {
    var dt = now - st, t = 1, cc;
    if (stage === "move") t = ease(Math.min(1, dt / 650));
    cc = curCent(t);
    if (frame++ % 2 === 0 || stage === "move") field(cc);
    g.imageSmoothingEnabled = true; g.drawImage(off, 0, 0, W, H);
    var ct = stage === "assign" ? Math.min(1, dt / 420) : 1;
    pts.forEach(function (p) {
      var tg = p.a < 0 ? GRAY : PAL[p.a]; for (var ch = 0; ch < 3; ch++) p.col[ch] = lerp(p.c0[ch], tg[ch], ct);
      var c = "rgb(" + (p.col[0] | 0) + "," + (p.col[1] | 0) + "," + (p.col[2] | 0) + ")";
      g.shadowColor = c; g.shadowBlur = 10; g.fillStyle = c; g.beginPath(); g.arc(p.x, p.y, 6.5, 0, 6.2832); g.fill();
    });
    g.shadowBlur = 0;
    trails.forEach(function (tr, k) { g.setLineDash([6, 8]); g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2.5; g.beginPath(); tr.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.lineTo(cc[k].x, cc[k].y); g.stroke(); g.setLineDash([]); });
    cc.forEach(function (c, k) {
      var pulse = 1 + .18 * Math.sin(now / 260 + k), col = "rgb(" + PAL[k] + ")";
      g.shadowColor = col; g.shadowBlur = 26; g.fillStyle = col; g.beginPath(); g.arc(c.x, c.y, 15 * pulse, 0, 6.2832); g.fill(); g.shadowBlur = 0;
      g.lineWidth = 4; g.strokeStyle = "#fff"; g.stroke();
      g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2; g.beginPath(); g.arc(c.x, c.y, 28 * pulse, 0, 6.2832); g.stroke();
    });
    g.fillStyle = "rgba(5,8,20,.66)"; g.fillRect(0, 0, W, 92);
    g.fillStyle = "#fff"; g.font = "800 34px Pretendard, sans-serif"; g.fillText("k-평균 군집 · 실시간", 28, 50);
    g.fillStyle = "rgba(226,232,240,.75)"; g.font = "600 21px Pretendard, sans-serif"; g.fillText("가까운 중심에 배정 → 중심을 평균으로 이동 → 반복", 30, 80);
    g.textAlign = "right"; g.fillStyle = changed ? "#fde68a" : "#86efac"; g.font = "800 42px Pretendard, sans-serif";
    g.fillText(changed ? "반복 " + iter + " · 바뀐 점 " + changed : "수렴! 군집 " + K + "개", W - 28, 56);
    g.fillStyle = "rgba(226,232,240,.8)"; g.font = "700 21px Pretendard, sans-serif"; g.fillText("점 " + pts.length + "개", W - 30, 84); g.textAlign = "left";
    rfInset(Math.min(1, (now - rfStart) / 4200));
  }
  var rfStart = 0;
  function tick(now) {
    if (!running) return;
    var dt = now - st;
    if (hold) { if (now > hold) { gen(); rfStart = now; } }
    else if (stage === "assign" && dt > 700) { stage = "move"; st = now; updateStep(); }
    else if (stage === "move" && dt > 1000) { if (changed === 0) hold = now + 3200; else { stage = "assign"; st = now; assignStep(); } }
    draw(now); requestAnimationFrame(tick);
  }
  function start() { if (running) return; running = true; gen(); st = performance.now(); rfStart = st; assignStep(); requestAnimationFrame(tick); }
  function stop() { running = false; }
  gen(); assignStep(); draw(performance.now() + 5000);
  if (sec) { new MutationObserver(function () { sec.classList.contains("active") ? start() : stop(); }).observe(sec, { attributes: true, attributeFilter: ["class"] }); if (sec.classList.contains("active")) start(); }
})();

// 한 링크로 이어서 발표: 마지막 장(2학년 제목)에서 → 를 누르면 같은 화면 위에 2학년 데이터 과학 수면 팀 사례 덱(짧은 판)이 열리고,
// 그 덱의 첫 장 첫 단계에서 ← 를 누르면 이 덱의 마지막 장으로 돌아온다(2026-12-03 사용자 지시 "한 링크에서 앞뒤로 붙여주세요").
// 두 덱이 같은 출처(greatsong.github.io)라 iframe 안의 덱(window.DECK)을 직접 읽고 키를 넘긴다. 출처가 다르면(파일로 열기 등) 예전처럼 그 주소로 이동.
(function () {
  var FULL = "https://greatsong.github.io/ai-ta-project-assessment/?case=yeppi&short#/1";
  var last = document.getElementById("vS2"); if (!last) return;
  var same = /\.github\.io$/.test(location.hostname) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var SRC = "/ai-ta-project-assessment/?case=yeppi&short#/1";
  var root = document.documentElement, fr = null, ready = false, on = false, startX = null;
  function here() { return last.classList.contains("active"); }
  function W() { try { return fr && fr.contentWindow; } catch (e) { return null; } }
  function D() { try { return W().DECK || null; } catch (e) { return null; } }
  function atStart() { var d = D(); if (!d) return false; var c = d.cur(); return c.pos === 0 && c.step === 0; }
  function overlay(doc) { return !!doc.querySelector("#zoom.on, #overview.on"); }
  function make() {
    if (fr || !same) return;
    fr = document.createElement("iframe"); fr.id = "part2"; fr.title = "2학년 데이터 과학 · 수면 팀 사례";
    fr.allow = "autoplay; fullscreen"; fr.setAttribute("allowfullscreen", ""); fr.src = SRC;
    fr.addEventListener("load", function () {
      var doc; try { doc = fr.contentDocument; } catch (e) { doc = null; }
      if (!doc || !D()) { same = false; fr.remove(); fr = null; if (on) location.href = FULL; return; }
      ready = true;
      // 둘째 덱 첫 장 첫 단계에서 ← · PageUp · Backspace → 이 덱으로 돌아옴. F는 바깥(이 페이지)을 전체 화면으로 해 두 덱 모두 그대로 유지
      doc.addEventListener("keydown", function (e) {
        if (!on) return; var k = e.key;
        if ((k === "ArrowLeft" || k === "PageUp" || k === "Backspace") && atStart() && !overlay(doc)) { e.preventDefault(); e.stopImmediatePropagation(); leave(); }
        else if (k === "f" || k === "F" || k === "ㄹ") { e.preventDefault(); e.stopImmediatePropagation(); fs(); }
      }, true);
      doc.addEventListener("touchstart", function (e) { startX = atStart() ? e.touches[0].clientX : null; }, { passive: true, capture: true });
      doc.addEventListener("touchend", function (e) { if (on && startX !== null && e.changedTouches[0].clientX - startX > 50) leave(); startX = null; }, { passive: true, capture: true });
      if (on) begin();
    });
    document.body.appendChild(fr);
  }
  function fs() { if (!document.fullscreenElement) root.requestFullscreen().catch(function () {}); else document.exitFullscreen(); }
  function begin() { var d = D(); if (d) d.goPos(0, 0); try { W().focus(); } catch (e) {} }
  function enter() {
    if (!same) { location.href = FULL; return; }
    on = true; root.classList.add("p2"); make(); if (ready) begin();
  }
  function leave() { on = false; root.classList.remove("p2"); try { var a = W().OUTRO; if (a) a.audio.pause(); } catch (e) {} window.focus(); }
  // 마지막 장에 오면 둘째 덱을 미리 불러 둔다(넘길 때 바로 뜨게)
  new MutationObserver(function () { if (here()) make(); }).observe(last, { attributes: true, attributeFilter: ["class"] });
  if (here()) make();
  addEventListener("keydown", function (e) {
    if (on) {   // 둘째 덱이 떠 있는데 키가 이 페이지로 왔으면(포커스를 놓친 경우) 그 덱으로 넘긴다
      e.preventDefault(); e.stopImmediatePropagation();
      try { W().focus(); fr.contentDocument.dispatchEvent(new KeyboardEvent("keydown", { key: e.key, bubbles: true, cancelable: true })); } catch (x) {}
      return;
    }
    if (!here()) return; var lv = document.getElementById("vpLive"); if (lv && lv.classList.contains("open")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); enter(); }
  }, true);
  var nr = document.querySelector('#nav [data-go="1"]'); if (nr) nr.addEventListener("click", function (e) { if (here()) { e.stopImmediatePropagation(); enter(); } }, true);
  var nd = last.querySelector(".nextdeck"); if (nd) nd.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); enter(); });
  // 휴대폰: 마지막 장에서 왼쪽으로 밀면 둘째 덱으로
  var sx0 = null;
  addEventListener("touchstart", function (e) { sx0 = here() && !on ? e.touches[0].clientX : null; }, { passive: true });
  addEventListener("touchend", function (e) { if (sx0 !== null && here() && !on && e.changedTouches[0].clientX - sx0 < -50) enter(); sx0 = null; }, { passive: true });
})();
