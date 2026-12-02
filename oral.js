// 두근두근 AI 구술평가 덱 · 녹음 판: 재생하면 지금 말하는 줄이 켜지고, 그 사람(캐릭터)이 통통 뛴다.
(function () {
  function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + ("0" + t % 60).slice(-2); }
  function stopOthers(a) { document.querySelectorAll("audio").forEach(function (o) { if (o !== a) o.pause(); }); }

  document.querySelectorAll(".player").forEach(function (pl) {
    var a = pl.querySelector("audio"), btn = pl.querySelector(".pbtn"), bar = pl.querySelector(".pbar"),
        fill = pl.querySelector(".pfill"), tm = pl.querySelector(".ptime");
    var root = pl.closest(".pane") || pl.parentNode;
    var box = root.querySelector(".dlg"), rows = box ? [].slice.call(box.querySelectorAll(".dl[data-t]")) : [];
    var avs = [].slice.call(root.querySelectorAll(".av[data-who]"));
    var last = -2, total = +pl.dataset.d || 0;

    function mark(k) {
      if (k === last) return; last = k;
      rows.forEach(function (r, i) { r.classList.toggle("now", i === k); });
      var who = k >= 0 ? rows[k].dataset.who : "";
      avs.forEach(function (v) { v.classList.toggle("talk", !!who && v.dataset.who === who); });
      if (k >= 0 && box) {
        var r = rows[k], top = r.offsetTop - box.clientHeight / 2 + r.offsetHeight / 2;
        try { box.scrollTo({ top: Math.max(0, top), behavior: "smooth" }); } catch (e) { box.scrollTop = top; }
      }
    }
    function tick() {
      var d = a.duration || total;
      fill.style.width = (d ? a.currentTime / d * 100 : 0) + "%";
      tm.textContent = fmt(a.currentTime) + " / " + fmt(d);
      var k = -1, t = a.currentTime;
      rows.forEach(function (r, i) { if (t >= +r.dataset.t) k = i; });
      mark(a.paused && t === 0 ? -1 : k);
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (a.paused) { stopOthers(a); var p = a.play(); if (p && p.catch) p.catch(function () {}); } else a.pause();
    });
    bar.addEventListener("click", function (e) {
      e.stopPropagation();
      var r = bar.getBoundingClientRect(), d = a.duration || total;
      if (d) { a.currentTime = Math.max(0, Math.min(d, (e.clientX - r.left) / r.width * d)); tick(); }
    });
    rows.forEach(function (r) {   // 줄을 누르면 그 줄부터 듣기
      r.addEventListener("click", function (e) { e.stopPropagation(); a.currentTime = +r.dataset.t; stopOthers(a); var p = a.play(); if (p && p.catch) p.catch(function () {}); });
    });
    a.addEventListener("play", function () { pl.classList.add("on"); if (box) box.classList.add("playing"); });
    a.addEventListener("pause", function () { pl.classList.remove("on"); if (box) box.classList.remove("playing"); });
    a.addEventListener("ended", function () { pl.classList.remove("on"); if (box) box.classList.remove("playing"); a.currentTime = 0; mark(-1); tick(); });
    a.addEventListener("timeupdate", tick);
    a.addEventListener("loadedmetadata", tick);
    tm.textContent = "0:00 / " + fmt(total);
  });

  // 장을 넘기거나 메뉴를 바꾸면 녹음을 멈춘다
  var obs = new MutationObserver(function () {
    document.querySelectorAll("audio").forEach(function (a) {
      var p = a.closest(".pane"), s = a.closest(".slide");
      if ((p && !p.classList.contains("on")) || (s && !s.classList.contains("active"))) a.pause();
    });
  });
  document.querySelectorAll(".pane, .slide").forEach(function (el) { obs.observe(el, { attributes: true, attributeFilter: ["class"] }); });
})();
