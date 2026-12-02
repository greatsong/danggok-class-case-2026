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
