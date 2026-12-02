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

// 2학년 제목 장 · 학생 노트북 화면: 작은 신경망(2→28→28→3)이 세 갈래 나선 자료를 실시간으로 학습하며
// 분류 경계 · 정확도 · 손실 곡선을 그린다. 그 장이 열려 있는 동안만 돈다. 정확도가 높아지면 잠시 뒤 새 자료로 다시 시작.
(function () {
  var cv = document.querySelector("canvas.mlviz"); if (!cv) return;
  var sec = cv.closest(".slide"), g = cv.getContext("2d"), W = cv.width, H = cv.height;
  var K = 3, N = 110, HD = 28, X, Y, P, M, V, G, step, epoch, losses, hold, running = false;
  var COL = [[255, 72, 140], [64, 170, 255], [255, 205, 60]], BG = [8, 12, 28];
  var VX = 1.12 * W / H, VY = 1.12;
  function randn() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function makeData() { X = []; Y = []; var rot = Math.random() * 6.28; for (var k = 0; k < K; k++) for (var i = 0; i < N; i++) { var r = i / N * 0.95 + 0.05, t = rot + k * 4.19 + r * 4.4 + randn() * 0.2; X.push(r * Math.sin(t), r * Math.cos(t)); Y.push(k); } }
  function w(n, fan) { var a = new Float32Array(n); for (var i = 0; i < n; i++) a[i] = randn() * Math.sqrt(2 / fan); return a; }
  function init() {
    makeData();
    P = { W1: w(2 * HD, 2), b1: new Float32Array(HD), W2: w(HD * HD, HD), b2: new Float32Array(HD), W3: w(HD * K, HD), b3: new Float32Array(K) };
    M = {}; V = {}; G = {}; for (var k in P) { M[k] = new Float32Array(P[k].length); V[k] = new Float32Array(P[k].length); G[k] = new Float32Array(P[k].length); }
    step = 0; epoch = 0; losses = []; hold = 0;
  }
  var h1 = new Float32Array(HD), h2 = new Float32Array(HD), o = new Float32Array(K), d3 = new Float32Array(K), d2 = new Float32Array(HD), d1 = new Float32Array(HD);
  function forward(x0, x1) {
    var j, i, c, s;
    for (j = 0; j < HD; j++) { s = P.b1[j] + x0 * P.W1[j] + x1 * P.W1[HD + j]; h1[j] = s > 0 ? s : 0; }
    for (j = 0; j < HD; j++) { s = P.b2[j]; for (i = 0; i < HD; i++) s += h1[i] * P.W2[i * HD + j]; h2[j] = s > 0 ? s : 0; }
    var mx = -1e9; for (c = 0; c < K; c++) { s = P.b3[c]; for (i = 0; i < HD; i++) s += h2[i] * P.W3[i * K + c]; o[c] = s; if (s > mx) mx = s; }
    var z = 0; for (c = 0; c < K; c++) { o[c] = Math.exp(o[c] - mx); z += o[c]; } for (c = 0; c < K; c++) o[c] /= z;
  }
  function train() {
    var k, i, j, c, n = Y.length, L = 0, ok = 0;
    for (k in G) G[k].fill(0);
    for (var s = 0; s < n; s++) {
      var x0 = X[2 * s], x1 = X[2 * s + 1], y = Y[s]; forward(x0, x1); L -= Math.log(o[y] + 1e-9);
      var b = 0; for (c = 1; c < K; c++) if (o[c] > o[b]) b = c; if (b === y) ok++;
      for (c = 0; c < K; c++) d3[c] = (o[c] - (c === y ? 1 : 0)) / n;
      for (i = 0; i < HD; i++) { var sum = 0; for (c = 0; c < K; c++) { G.W3[i * K + c] += h2[i] * d3[c]; sum += P.W3[i * K + c] * d3[c]; } d2[i] = h2[i] > 0 ? sum : 0; }
      for (c = 0; c < K; c++) G.b3[c] += d3[c];
      for (i = 0; i < HD; i++) { var sm = 0; for (j = 0; j < HD; j++) { G.W2[i * HD + j] += h1[i] * d2[j]; sm += P.W2[i * HD + j] * d2[j]; } d1[i] = h1[i] > 0 ? sm : 0; }
      for (j = 0; j < HD; j++) { G.b2[j] += d2[j]; G.b1[j] += d1[j]; G.W1[j] += x0 * d1[j]; G.W1[HD + j] += x1 * d1[j]; }
    }
    step++; var lr = 0.008, c1 = 1 - Math.pow(0.9, step), c2 = 1 - Math.pow(0.999, step);
    for (k in P) { var p = P[k], gg = G[k], m = M[k], v = V[k]; for (i = 0; i < p.length; i++) { var gi = gg[i]; m[i] = 0.9 * m[i] + 0.1 * gi; v[i] = 0.999 * v[i] + 0.001 * gi * gi; p[i] -= lr * (m[i] / c1) / (Math.sqrt(v[i] / c2) + 1e-8); } }
    epoch++; return [L / n, ok / n];
  }
  var GW = 160, GH = 100, off = document.createElement("canvas"); off.width = GW; off.height = GH;
  var og = off.getContext("2d"), img = og.createImageData(GW, GH);
  function field() {
    for (var yy = 0; yy < GH; yy++) for (var xx = 0; xx < GW; xx++) {
      forward((xx / (GW - 1) * 2 - 1) * VX, (1 - yy / (GH - 1) * 2) * VY);
      var mx = Math.max(o[0], o[1], o[2]), br = 0.16 + 0.62 * mx * mx, q = (yy * GW + xx) * 4;
      for (var ch = 0; ch < 3; ch++) { var col = o[0] * COL[0][ch] + o[1] * COL[1][ch] + o[2] * COL[2][ch]; img.data[q + ch] = BG[ch] * (1 - br) + col * br; }
      img.data[q + 3] = 255;
    }
    og.putImageData(img, 0, 0);
  }
  function px(x) { return (x / VX * 0.5 + 0.5) * W; } function py(y) { return (0.5 - y / VY * 0.5) * H; }
  var acc = 0, loss = 0;
  function draw() {
    g.imageSmoothingEnabled = true; g.drawImage(off, 0, 0, W, H);
    g.save(); g.globalAlpha = 0.12; g.strokeStyle = "#ffffff"; g.lineWidth = 1;
    for (var gx = 1; gx < 8; gx++) { g.beginPath(); g.moveTo(gx * W / 8, 0); g.lineTo(gx * W / 8, H); g.stroke(); }
    for (var gy = 1; gy < 5; gy++) { g.beginPath(); g.moveTo(0, gy * H / 5); g.lineTo(W, gy * H / 5); g.stroke(); }
    g.restore();
    for (var s = 0; s < Y.length; s++) {
      var c = COL[Y[s]], x = px(X[2 * s]), y = py(X[2 * s + 1]);
      g.shadowColor = "rgb(" + c + ")"; g.shadowBlur = 14; g.fillStyle = "rgb(" + c + ")";
      g.beginPath(); g.arc(x, y, 7.5, 0, 6.2832); g.fill(); g.shadowBlur = 0; g.lineWidth = 2.2; g.strokeStyle = "rgba(255,255,255,.9)"; g.stroke();
    }
    g.fillStyle = "rgba(8,12,28,.62)"; g.fillRect(0, 0, W, 92);
    g.fillStyle = "#fff"; g.font = "800 34px Pretendard, sans-serif"; g.fillText("신경망 분류 · 실시간 학습", 28, 50);
    g.fillStyle = "rgba(226,232,240,.75)"; g.font = "600 21px Pretendard, sans-serif"; g.fillText("입력 2 → 은닉 28 → 28 → 출력 3 · ReLU · Adam", 30, 80);
    g.textAlign = "right"; g.fillStyle = "#86efac"; g.font = "800 46px Pretendard, sans-serif"; g.fillText("정확도 " + Math.round(acc * 100) + "%", W - 28, 56);
    g.fillStyle = "rgba(226,232,240,.8)"; g.font = "700 22px Pretendard, sans-serif"; g.fillText("epoch " + epoch, W - 30, 84); g.textAlign = "left";
    var bx = W - 330, by = H - 150, bw = 300, bh = 120;
    g.fillStyle = "rgba(8,12,28,.7)"; g.fillRect(bx, by, bw, bh); g.strokeStyle = "rgba(255,255,255,.25)"; g.strokeRect(bx, by, bw, bh);
    g.fillStyle = "rgba(226,232,240,.85)"; g.font = "700 19px Pretendard, sans-serif"; g.fillText("loss " + loss.toFixed(3), bx + 12, by + 26);
    if (losses.length > 1) { var mxl = Math.max.apply(null, losses), n = losses.length; g.beginPath();
      for (var i = 0; i < n; i++) { var lx = bx + 12 + (bw - 24) * i / (n - 1), ly = by + bh - 12 - (bh - 46) * losses[i] / mxl; i ? g.lineTo(lx, ly) : g.moveTo(lx, ly); }
      g.strokeStyle = "#f472b6"; g.lineWidth = 3; g.shadowColor = "#f472b6"; g.shadowBlur = 8; g.stroke(); g.shadowBlur = 0; }
  }
  var frame = 0;
  function tick() {
    if (!running) return;
    if (hold > 0) { if (--hold === 0) init(); }
    else {
      var r = train(); loss = r[0]; acc = r[1];
      if (epoch % 3 === 0) { losses.push(loss); if (losses.length > 160) losses.shift(); }
      if ((acc > 0.985 && epoch > 300) || epoch > 1500) hold = 200;
    }
    if (frame++ % 2 === 0) field();
    draw(); requestAnimationFrame(tick);
  }
  function start() { if (running) return; running = true; if (!P || hold) init(); field(); requestAnimationFrame(tick); }
  function stop() { running = false; }
  init(); for (var k = 0; k < 3; k++) train(); field(); draw();
  if (sec) { new MutationObserver(function () { sec.classList.contains("active") ? start() : stop(); }).observe(sec, { attributes: true, attributeFilter: ["class"] }); if (sec.classList.contains("active")) start(); }
})();

// 마지막 장(2학년 제목)에서 다음으로 넘기면 2학년 데이터 과학 발표 자료(마루 이야기)로 간다.
(function () {
  var NEXT = "https://greatsong.github.io/ai-ta-project-assessment/#/2", last = document.getElementById("vS2"); if (!last) return;
  function here() { return last.classList.contains("active"); }
  function go() { location.href = NEXT; }
  addEventListener("keydown", function (e) {
    if (!here()) return; var lv = document.getElementById("vpLive"); if (lv && lv.classList.contains("open")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); go(); }
  }, true);
  var nr = document.querySelector('#nav [data-go="1"]'); if (nr) nr.addEventListener("click", function (e) { if (here()) { e.stopImmediatePropagation(); go(); } }, true);
})();
