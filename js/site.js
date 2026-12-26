window.EVLUCE={"far":[[34.2,39.5],[65.8,39.5]],"tel":"0364 235 02 12","wa":"905462242411","z":{"evluce":["#0C2A63","#FFFFFF"],"gece":["#081A3D","#FFFFFF"],"ford":["#0B2FC0","#FFFFFF"],"chery":["#A00D20","#FFFFFF"],"omoda-jaecoo":["#0A4441","#F5F8F2"],"renault":["#F4D900","#0D0D0D"],"dacia":["#525A40","#FFFFFF"]},"araba":{"evluce":{"id":"ranger","w":1224,"h":620},"ford":{"id":"ranger","w":1224,"h":620},"chery":{"id":"tiggo-7","w":1200,"h":563},"omoda-jaecoo":{"id":"jaecoo-7","w":1052,"h":536},"renault":{"id":"renault5","w":1053,"h":453},"dacia":{"id":"stepway","w":1200,"h":532}},"sayfa":{"ford.html":["ford"],"chery.html":["chery"],"omoda-jaecoo.html":["omoda-jaecoo"],"renault.html":["renault"],"dacia.html":["dacia"],"ford-ranger.html":["ford","ranger",1224,620],"ford-ranger-raptor.html":["ford","ranger-raptor",1224,620],"ford-puma.html":["ford","puma",1200,468],"ford-puma-gen-e.html":["ford","puma-gen-e",1200,468],"ford-kuga.html":["ford","kuga",1200,509],"ford-focus.html":["ford","focus",1200,460],"ford-explorer.html":["ford","explorer",1200,489],"ford-capri.html":["ford","capri",1200,486],"ford-tourneo-custom.html":["ford","tourneo-custom",1200,527],"ford-tourneo-connect.html":["ford","tourneo-connect",1200,545],"ford-tourneo-courier.html":["ford","tourneo-courier",1200,589],"ford-transit-courier.html":["ford","transit-courier",1200,584],"chery-tiggo-7.html":["chery","tiggo-7",1200,563],"chery-tiggo-8.html":["chery","tiggo-8",1200,571],"jaecoo-7.html":["omoda-jaecoo","jaecoo-7",1052,536],"omoda-7.html":["omoda-jaecoo","omoda-7",1200,550],"omoda-5.html":["omoda-jaecoo","omoda-5",1200,566],"renault-clio.html":["renault","clio",1111,441],"renault-renault-5-e-tech.html":["renault","renault5",1053,453],"renault-megane-sedan.html":["renault","megane-sedan",1200,440],"renault-captur.html":["renault","captur",1180,475],"renault-duster.html":["renault","duster",1200,546],"renault-austral.html":["renault","austral",1200,472],"renault-boreal.html":["renault","boreal",1200,481],"renault-rafale.html":["renault","rafale",1200,445],"renault-scenic-e-tech.html":["renault","scenic",1200,486],"dacia-sandero-stepway.html":["dacia","stepway",1200,532],"dacia-jogger.html":["dacia","jogger",1200,532],"dacia-sandero.html":["dacia","sandero",1120,495],"dacia-logan.html":["dacia","logan",1200,507]},"ad":{"index.html":["Ana sayfa","evluce"],"araclar.html":["Araçlar","evluce"],"kampanyalar.html":["Kampanyalar","gece"],"hizmetler.html":["Servis","evluce"],"kurucumuz.html":["Kurucumuz","evluce"],"30-yil.html":["30. yıl","evluce"],"iletisim.html":["İletişim","evluce"],"ford.html":["Ford","ford"],"chery.html":["Chery","chery"],"omoda-jaecoo.html":["Omoda & Jaecoo","omoda-jaecoo"],"renault.html":["Renault","renault"],"dacia.html":["Dacia","dacia"],"ford-ranger.html":["Ranger","ford"],"ford-ranger-raptor.html":["Ranger Raptor","ford"],"ford-puma.html":["Puma","ford"],"ford-puma-gen-e.html":["Puma Gen-E","ford"],"ford-kuga.html":["Kuga","ford"],"ford-focus.html":["Focus","ford"],"ford-explorer.html":["Explorer","ford"],"ford-capri.html":["Capri","ford"],"ford-tourneo-custom.html":["Tourneo Custom","ford"],"ford-tourneo-connect.html":["Tourneo Connect","ford"],"ford-tourneo-courier.html":["Tourneo Courier","ford"],"ford-transit-courier.html":["Transit Courier","ford"],"chery-tiggo-7.html":["Tiggo 7","chery"],"chery-tiggo-8.html":["Tiggo 8","chery"],"jaecoo-7.html":["Jaecoo 7","omoda-jaecoo"],"omoda-7.html":["Omoda 7","omoda-jaecoo"],"omoda-5.html":["Omoda 5","omoda-jaecoo"],"renault-clio.html":["Clio","renault"],"renault-renault-5-e-tech.html":["Renault 5 E-Tech","renault"],"renault-megane-sedan.html":["Megane Sedan","renault"],"renault-captur.html":["Captur","renault"],"renault-duster.html":["Duster","renault"],"renault-austral.html":["Austral","renault"],"renault-boreal.html":["Boreal","renault"],"renault-rafale.html":["Rafale","renault"],"renault-scenic-e-tech.html":["Scenic E-Tech","renault"],"dacia-sandero-stepway.html":["Sandero Stepway","dacia"],"dacia-jogger.html":["Jogger","dacia"],"dacia-sandero.html":["Sandero","dacia"],"dacia-logan.html":["Logan","dacia"]}};
/* Evlüce. window.EVLUCE derlemede başa eklenir. */
(function () {
  "use strict";
  var V = window.EVLUCE, D = document, H = D.documentElement;
  var $ = function (s, k) { return (k || D).querySelector(s); }, $$ = function (s, k) { return Array.from((k || D).querySelectorAll(s)); };
  gsap.registerPlugin(ScrollTrigger, SplitText);
  var az = H.classList.contains("az"), sayfa = H.dataset.gorunum, lenis = null;
  if (!az && window.Lenis) {
    lenis = new Lenis({ lerp: 0.12, anchors: { offset: -100 } }); lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
  }
  var git = function (y) { if (lenis) lenis.scrollTo(y, { offset: -96 }); else (y.scrollIntoView ? y.scrollIntoView() : scrollTo(0, y)); };
  var bas = function (l, b) { l.forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); };
  var wa = function (m) { return "https://wa.me/" + V.wa + "?text=" + encodeURIComponent(m); };
  var iki = function (n) { return (n < 10 ? "0" : "") + n; }, mod24 = function (x) { return ((Math.round(x) % 24) + 24) % 24; };
  var kaynak = function (id, f) { return "img/360/" + id + "/" + f + ".webp"; };
  var kaydi = function () { H.classList.toggle("kaydi", scrollY > 60); }; addEventListener("scroll", kaydi, { passive: true }); kaydi();
  function palet(id) { if (!az) { H.classList.add("boyali"); clearTimeout(palet.t); palet.t = setTimeout(function () { H.classList.remove("boyali"); }, 800); } H.dataset.palet = id; }

  /* ── menü */
  var ac = $(".ust__ac");
  function menu(d) { H.classList.toggle("menuacik", d); ac.setAttribute("aria-expanded", d); ac.textContent = d ? "Kapat" : "Menü"; }
  ac.addEventListener("click", function () { menu(!H.classList.contains("menuacik")); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && H.classList.contains("menuacik")) { menu(false); ac.focus(); } });
  D.addEventListener("click", function (e) { if (H.classList.contains("menuacik") && !e.target.closest(".ust")) menu(false); });

  /* ── marka perdesi: araba yeni rengi arkasından çekerek geçer, öbür sayfada perde aynı yöne açılır */
  var perde = $(".perde"), pi = $("i", perde), po = $(".perde__oto", perde), pl = $(".perde__logo", perde), gidiyor = false;
  function perdeSifir() { gidiyor = false; H.classList.remove("perdeli"); gsap.set([perde, pi, po, pl], { clearProps: "all" }); }
  var dosya = function (yol) { return yol.split("/").pop() || "index.html"; }, neresi = function (yol) { return V.sayfa[dosya(yol)] || ["evluce"]; };
  var burasi = neresi(location.pathname)[0], sakla = function (k, v) { try { sessionStorage.setItem(k, v); } catch (x) { /* özel pencere */ } };
  function perdeKapa(marka, url) {
    if (gidiyor) return; gidiyor = true;
    var r = V.z[marka], a = V.araba[marka], W = innerWidth, en = Math.min(W * 0.76, 1080);
    perde.style.setProperty("--r", r[0]); perde.style.setProperty("--ry", r[1]);
    $$(".mlogo", pl).forEach(function (l) { l.classList.toggle("var", l.classList.contains("perde__" + marka)); });
    sakla("perde", marka);
    if (az) { // hareketi azalt: araba geçmez, renk ve logo yumuşakça belirir
      gsap.set(pi, { translate: "none", x: 0 }); gsap.set(pl, { opacity: 1 });
      gsap.fromTo(perde, { visibility: "visible", opacity: 0 }, { opacity: 1, duration: 0.28, ease: "none", onComplete: function () { location.href = url; } }); return;
    }
    var koy = function (o) { po.src = kaynak(o.id, "d03"); po.width = o.w; po.height = o.h; }; koy(a);
    var bekle = po.decode ? Promise.race([po.decode().catch(function () {}), new Promise(function (t) { setTimeout(t, 260); })]) : Promise.resolve();
    bekle.then(function () {
      gsap.set(perde, { visibility: "visible" }); gsap.set(po, { visibility: "visible", x: W });
      gsap.timeline({ onComplete: function () { location.href = url; } })
        .fromTo(po, { x: W }, { x: -en * 1.06, duration: 1.05, ease: "power2.inOut" }, 0)
        .set(pi, { translate: "none", x: W }, 0)
        .to(pi, { x: 0, duration: 1.05, ease: "power2.inOut", modifiers: { x: function () { return Math.max(0, gsap.getProperty(po, "x") + en * 0.86) + "px"; } } }, 0)
        .fromTo(pl, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, 0.7);
      setTimeout(function () { if (gidiyor) location.href = url; }, 1800);
    });
  }
  function perdeAc(son) {
    gsap.set(pi, { translate: "none", x: 0 });
    if (az) { gsap.to(perde, { opacity: 0, duration: 0.32, delay: 0.25, ease: "none", onComplete: perdeSifir }); son(); return; }
    gsap.timeline({ delay: 0.24, onComplete: perdeSifir })
      .to(pl, { opacity: 0, x: -90, duration: 0.3, ease: "power2.in" }, 0)
      .to(pi, { x: -innerWidth * 1.02, duration: 0.62, ease: "expo.inOut" }, 0.04).add(son, 0.2);
  }
  /* ── bölüm geçişi: logodaki iki şerit karşılıklı kapanır, yol çizgisinin üstünde bölümün adı belirir */
  var serit = $(".serit"), sr = $$("i", serit), sc = $("s", serit), sb = $("b", serit), sy = $("span", sb);
  function seritSifir() { gidiyor = false; H.classList.remove("seritli"); gsap.set([serit, sr, sc, sy], { clearProps: "all" }); gsap.set(sb, { clearProps: "opacity" }); }
  function seritKapa(url) {
    if (gidiyor) return; gidiyor = true;
    var n = V.ad[dosya(new URL(url).pathname)] || ["Evlüce", "evluce"], r = V.z[n[1]], git_ = function () { location.href = url; };
    serit.style.setProperty("--r", r[0]); serit.style.setProperty("--ry", r[1]); sy.textContent = n[0]; sb.style.setProperty("--n", Math.max(n[0].length, 6)); sakla("perde", "@");
    gsap.set(serit, { visibility: "visible" });
    if (az) { gsap.fromTo(serit, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", onComplete: git_ }); return; }
    gsap.set(sy, { yPercent: 110 }); gsap.set(sb, { opacity: 0 }); // adın zemini şeritler kapanınca görünür
    gsap.timeline({ onComplete: git_ })
      .fromTo(sr[0], { xPercent: 101 }, { xPercent: 0, duration: 0.46, ease: "power2.inOut" }, 0).fromTo(sr[1], { xPercent: -101 }, { xPercent: 0, duration: 0.46, ease: "power2.inOut" }, 0.05).set(sb, { opacity: 1 }, 0.52)
      .fromTo(sc, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power3.out" }, 0.48).to(sy, { yPercent: 0, duration: 0.36, ease: "power4.out" }, 0.52).to({}, { duration: 0.08 });
    setTimeout(function () { if (gidiyor) git_(); }, 1400);
  }
  function seritAc(son) {
    if (az) { gsap.to(serit, { opacity: 0, duration: 0.3, delay: 0.2, ease: "none", onComplete: seritSifir }); son(); return; }
    gsap.timeline({ delay: 0.2, onComplete: seritSifir })
      .to(sy, { yPercent: -110, duration: 0.3, ease: "power3.in" }, 0).to(sc, { opacity: 0, duration: 0.16 }, 0.14).set(sb, { opacity: 0 }, 0.3)
      .to(sr[0], { xPercent: -101, duration: 0.58, ease: "power3.inOut" }, 0.3).to(sr[1], { xPercent: 101, duration: 0.58, ease: "power3.inOut" }, 0.35).add(son, 0.46);
  }
  D.addEventListener("click", function (e) {
    var a = e.target.closest("a[href]"); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (a.target || a.origin !== location.origin || !/(\.html|\/)$/.test(a.pathname) || dosya(a.pathname) === dosya(location.pathname)) return;
    if (neresi(a.pathname)[1]) return; // araba sayfası perdesiz, doğrudan açılır
    var marka = neresi(a.pathname)[0]; e.preventDefault();
    if (marka === burasi) seritKapa(a.href); else perdeKapa(marka, a.href); // marka değişiyorsa araba, aynı evin içindeyse şeritler
  });
  addEventListener("pageshow", function (e) { // geri tuşuyla hazır sayfaya dönüş
    if (!e.persisted) return;
    var once = null, oto = !!neresi(location.pathname)[1]; try { once = oto || sessionStorage.getItem("arac") ? null : sessionStorage.getItem("marka"); sessionStorage.removeItem("perde"); } catch (x) { /* özel pencere */ }
    perdeSifir(); seritSifir(); sakla("marka", burasi); sakla("yer", dosya(location.pathname)); sakla("arac", oto ? "1" : ""); if (!once) return;
    if (once === burasi) { var n = V.ad[dosya(location.pathname)] || ["Evlüce", "evluce"], c = V.z[n[1]]; serit.style.setProperty("--r", c[0]); serit.style.setProperty("--ry", c[1]); sy.textContent = n[0]; sb.style.setProperty("--n", Math.max(n[0].length, 6)); H.classList.add("seritli"); seritAc(function () {}); return; }
    var r = V.z[burasi]; perde.style.setProperty("--r", r[0]); perde.style.setProperty("--ry", r[1]);
    $$(".mlogo", pl).forEach(function (l) { l.classList.toggle("var", l.classList.contains("perde__" + burasi)); });
    H.classList.add("perdeli"); perdeAc(function () {});
  });
  if (!az) addEventListener("load", function () { (window.requestIdleCallback || setTimeout)(function () { Object.keys(V.araba).forEach(function (k) { new Image().src = kaynak(V.araba[k].id, "d03"); }); }); });
  var acikSekme = $(".sekme[aria-current]"); if (acikSekme) V.sekme = acikSekme.dataset.perde;

  /* ── araba dizisi: sabit durur, dönme yalnız 360 incelemede */
  // görsellerin saydam kenarları üst üste biner: imlecin altındaki gerçek araba alfa kanalından bulunur
  function diziBas(k) {
    var L = $$("[data-oto]", k).map(function (a) { return { a: a, im: $("img", a), z: +getComputedStyle(a).zIndex || 0 }; }).sort(function (p, q) { return q.z - p.z; });
    var alfa = function (o) {
      if (o.d || !o.im.complete || !o.im.naturalWidth) return o.d; var c = D.createElement("canvas"), x; c.width = o.w = 240; c.height = o.h = Math.round(240 * o.im.naturalHeight / o.im.naturalWidth);
      x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(o.im, 0, 0, o.w, o.h); return (o.d = x.getImageData(0, 0, o.w, o.h).data);
    };
    var bul = function (e) {
      return L.find(function (o) { var r = o.im.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height, d; if (u < 0 || v < 0 || u >= 1 || v >= 1) return false; d = alfa(o); return d ? d[(Math.floor(v * o.h) * o.w + Math.floor(u * o.w)) * 4 + 3] > 150 : false; });
    };
    var isaret = function (o) { L.forEach(function (x) { x.a.classList.toggle("ustte", x === o); }); k.classList.toggle("basilir", !!o); };
    if (matchMedia("(hover:hover)").matches) { k.addEventListener("pointermove", function (e) { isaret(bul(e)); }, { passive: true }); k.addEventListener("pointerleave", function () { isaret(null); }); }
    k.addEventListener("click", function (e) { // klavyeyle basınca koordinat gelmez, bağlantı olduğu gibi çalışır
      if (!e.detail || !e.isTrusted || !L.every(alfa)) return; var o = bul(e); if (o && o.a.contains(e.target)) return;
      e.preventDefault(); e.stopPropagation(); if (o) o.a.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey }));
    }, true);
  }
  function diziGir(k, gec) {
    var l = $$("[data-oto]", k), g = innerWidth; if (az) return;
    gsap.from(l, { x: function (i, x) { var c = parseFloat(x.style.getPropertyValue("--mer")); return Math.abs(c - 50) < 4 ? 0 : (c < 50 ? -1 : 1) * g * 0.42; }, y: function (i) { return i ? 0 : 60; }, opacity: 0, duration: 1.25, ease: "expo.out", stagger: 0.07, delay: gec || 0, clearProps: "transform,opacity" });
  }

  /* ── gece yolu: far izleri ufuktan öne akar */
  function isiklar(c) {
    var x = c.getContext("2d"), L = [], renk, W, Y, acik = true, say = 0, p = H.dataset.palet;
    renk = { evluce: ["#FFFFFF", "#F26A1B"], ford: ["#FFFFFF", "#8FB0FF"], chery: ["#FFFFFF", "#FFB3AE"], "omoda-jaecoo": ["#F5F8F2", "#F2B866"], renault: ["#FFFFFF", "#FFFFFF"], dacia: ["#FFFFFF", "#F3C79A"] }[p] || ["#FFFFFF", "#F26A1B"];
    var boy = function () { var r = Math.min(devicePixelRatio || 1, 1.5); W = c.clientWidth; Y = c.clientHeight; c.width = W * r; c.height = Y * r; x.setTransform(r, 0, 0, r, 0, 0); };
    for (var i = 0; i < 46; i++) L.push({ s: i % 2 ? 1 : -1, d: 0.04 + Math.pow(Math.random(), 0.8) * 1.25, t: Math.random(), h: 0.1 + Math.random() * 0.16, u: 0.2 + Math.random() * 0.3, al: 0.25 + Math.random() * 0.5 });
    new ResizeObserver(boy).observe(c); boy();
    new IntersectionObserver(function (g) { acik = g[0].isIntersecting; }).observe(c);
    var nokta = function (l, t) { var q = Math.pow(Math.max(0, Math.min(1, t)), 2.3); return [W * 0.5 + l.s * W * (0.015 + l.d * q * 0.95), Y * (0.6 + q * 0.44)]; };
    var ciz = function (t, dt) {
      if (!acik || D.hidden) return; if (say++ % 2) return; x.clearRect(0, 0, W, Y); x.lineCap = "round"; x.globalCompositeOperation = p === "renault" ? "source-over" : "lighter";
      L.forEach(function (l) {
        l.t += (l.s > 0 ? 1 : -1) * (dt || 0) * 2 / 1000 * l.h; if (l.t - l.u > 1) l.t = 0; if (l.t < 0) l.t = 1 + l.u;
        var a = nokta(l, l.t - l.u), b = nokta(l, l.t), k = Math.max(0, Math.min(1, l.t)), g = x.createLinearGradient(a[0], a[1], b[0], b[1]), r = renk[l.s > 0 ? 0 : 1];
        if (l.s > 0) { g.addColorStop(0, "transparent"); g.addColorStop(1, r); } else { g.addColorStop(0, r); g.addColorStop(1, "transparent"); }
        x.strokeStyle = g; x.beginPath(); for (var n = 0; n <= 8; n++) { var o = nokta(l, l.t - l.u * (1 - n / 8)); if (n) x.lineTo(o[0], o[1]); else x.moveTo(o[0], o[1]); }
        x.globalAlpha = l.al * 0.13; x.lineWidth = 3 + k * k * 16; x.stroke(); x.globalAlpha = l.al; x.lineWidth = 0.8 + k * k * 4.6; x.stroke();
      });
    };
    if (az) ciz(0, 0); else gsap.ticker.add(ciz);
  }

  /* ── kareler: önce seyrek, sonra araları */
  function Kareler(id, ilerle, once, N, on) {
    N = N || 24; on = on || "d"; this.N = N;
    var self = this, sira = [once || 0]; [6, 3, 1].forEach(function (a) { for (var i = 0; i < N; i += a) { var y = (sira[0] + i) % N; if (sira.indexOf(y) < 0) sira.push(y); } });
    this.k = []; this.n = 0; this.bitti = false;
    var al = function () { if (self.bitti || !sira.length) return; var i = sira.shift(), g = new Image(), bit = function () { if (g.naturalWidth) { self.k[i] = g; g.decode().catch(function () {}); } self.n++; if (!self.bitti) ilerle(self.n); al(); }; g.onload = g.onerror = bit; g.src = kaynak(id, on + iki(i)); };
    for (var j = 0; j < 6; j++) al();
  }
  Kareler.prototype.bul = function (i) { for (var N = this.N, d = 0; d <= N / 2; d++) { var a = this.k[(i + d) % N] || this.k[(i - d + N) % N]; if (a) return a; } };

  /* ── 360 inceleme: dış kareler · iç küre · iç fotoğraflar arasında gezinti */
  function Bakis(kok) {
    var v = JSON.parse(kok.dataset.bak), sh = $(".bak__alan", kok), cv = $("canvas", kok), cx = cv.getContext("2d"), kup = $(".kup", kok), kic = $(".kup__ic", kok), yuz = $$("img", kic), yuk = $(".bak__yuk", kok), ipu = $(".bak__ipucu", kok), gor = $$("[data-gor]", kok), aci = $(".acilar", kok), arac = !!kok.closest(".sahne--arac");
    var K = null, me = this, a = 0, hed = null, hiz = 0, z = 1, zh = 1, yaw = 0, yh = null, pit = 0, ph = 0, hy = 0, hp = 0, mod = "dis", tut = null, kirli = true, jeton = 0, gorundu = false, renk = null, onceki = null, boya = 1;
    var F = [], fi = 0, fx = 0, fh = 0, eski = null, gecis = 1, on_ = "i1", T = null, ta = 0, th = null, tv = 0;
    var sonG = null, eskG = null, dg = 1;
    /* açı birimi hep 24'lük; gerçek çekimli araçlarda 36 kare, durak listesi (v.dur) olanlarda yalnız resmî fotoğrafların açıları var */
    var uz = function (x, y) { return Math.abs(((x - y + 12) % 24 + 24) % 24 - 12); }, durak = function (x) { var e = 0; v.dur.forEach(function (d, i) { if (uz(x, d) < uz(x, v.dur[e])) e = i; }); return e; };
    var sayi = function () { return v.dur ? v.dur.length : v.kare36 ? 36 : 24; }, sira_ = function (x) { return v.dur ? durak(x) : v.kare36 ? ((Math.round(x * 1.5 + 0.05) % 36) + 36) % 36 : mod24(x); }, kareler = function (id, f, o) { return new Kareler(id, f, o, sayi(), v.dur ? "r" : v.kare36 ? "e" : "d"); };
    var boy = function () { var r = Math.min(devicePixelRatio || 1, 2); cv.width = sh.clientWidth * r; cv.height = sh.clientHeight * r; kirli = true; };
    new ResizeObserver(boy).observe(sh);
    var yukle = function (t) { yuk.textContent = t || ""; };
    function foto(g, x, al) { var o = Math.max(cv.width / g.width, cv.height / g.height) * 1.12 * z, w = g.width * o, h = g.height * o; cx.globalAlpha = al; cx.drawImage(g, (cv.width - w) / 2 - x * (w - cv.width) / 2, (cv.height - h) / 2, w, h); cx.globalAlpha = 1; }
    function ciz() {
      if (mod === "kup") { var f = Math.max(sh.clientWidth * 0.46, sh.clientHeight * 0.62) * z; kup.style.perspective = f + "px"; kic.style.transform = "translateZ(" + f + "px) rotateX(" + pit + "deg) rotateY(" + yaw + "deg)"; return; }
      cx.clearRect(0, 0, cv.width, cv.height); cx.imageSmoothingQuality = "high";
      if (mod === "foto") { if (gecis < 1 && eski) foto(eski.g, eski.x, 1); if (F[fi]) foto(F[fi], fx, gecis); return; }
      if (mod === "tur") { var t = T && T.bul(((Math.round(ta) % 36) + 36) % 36); if (t) { var q = Math.max(cv.width / t.width, cv.height / t.height) * z; cx.drawImage(t, (cv.width - t.width * q) / 2, (cv.height - t.height * q) / 2, t.width * q, t.height * q); } return; }
      var n = sira_(a), g = K && K.bul(n), e = null;
      if (onceki) { e = onceki.bul(n); if (K.k[n] && e) { boya = az ? 1 : Math.min(1, boya + 0.07); kirli = true; } else if (e) { g = e; e = null; } if (boya === 1) onceki = e = null; }
      if (!g) return;
      /* duraklı araçta açı değişince iki fotoğraf birbirine erir */
      if (v.dur && !e) { if (g !== sonG) { eskG = sonG; dg = eskG && !az && !onceki ? 0 : 1; sonG = g; } if (dg < 1) { dg = Math.min(1, dg + 0.13); kirli = true; } } else { sonG = g; dg = 1; }
      var ust = arac ? 0.2 : 0.03, alt = 0.05, dar = sh.clientWidth < 700, pay = arac ? (dar ? 150 : 84) / sh.clientHeight : 0, bos = 1 - ust - alt - pay;
      var o = Math.min(cv.width * (dar ? 0.97 : 0.8) / g.width, cv.height * bos / g.height) * z, w = g.width * o, h = g.height * o, or = 0.5;
      var sol = (cv.width - w) * or, yer = cv.height * (ust + bos / 2 + (arac ? 0.02 : 0)) - h / 2;
      if (e) { cx.drawImage(e, sol, yer, w, h); cx.globalAlpha = boya; }
      if (dg < 1) { cx.globalAlpha = 1 - dg; cx.drawImage(eskG, sol, yer, w, h); cx.globalAlpha = dg; cx.globalCompositeOperation = "lighter"; }
      cx.drawImage(g, sol, yer, w, h); cx.globalAlpha = 1; cx.globalCompositeOperation = "source-over";
    }
    gsap.ticker.add(function () {
      if (!gorundu) return;
      if (mod === "dis") {
        if (hed !== null && !tut) { a += (hed - a) * 0.11; if (Math.abs(hed - a) < 0.02) { a = hed; hed = null; } kirli = true; }
        else if (!tut && Math.abs(hiz) > 0.004) { a += hiz; hiz *= 0.94; kirli = true; }
      } else if (mod === "tur" && !tut) {
        if (th !== null) { ta += (th - ta) * 0.1; if (Math.abs(th - ta) < 0.05) { ta = th; th = null; } kirli = true; }
        else if (Math.abs(tv) > 0.01) { ta += tv; tv *= 0.92; kirli = true; }
      } else if (mod === "kup" && !tut) {
        if (yh !== null) { yaw += (yh - yaw) * 0.09; pit += (ph - pit) * 0.09; if (Math.abs(yh - yaw) < 0.1) yh = null; kirli = true; }
        else if (Math.abs(hy) > 0.01 || Math.abs(hp) > 0.01) { yaw += hy; pit = Math.max(-80, Math.min(80, pit + hp)); hy *= 0.93; hp *= 0.93; kirli = true; }
      } else if (mod === "foto" && !tut && Math.abs(fh) > 0.0006) { fx = Math.max(-1, Math.min(1, fx + fh)); fh *= 0.92; kirli = true; }
      if (Math.abs(zh - z) > 0.002) { z += (zh - z) * 0.18; kirli = true; }
      if (kirli) { kirli = false; ciz(); }
    });
    function fotoGec(yon, i, x) { if (!F.length) return; eski = { g: F[fi], x: fx }; fi = i === undefined ? (fi + yon + F.length) % F.length : i; fx = x === undefined ? -yon : x; fh = 0; gecis = az ? 1 : 0; if (!az) gsap.to({ t: 0 }, { t: 1, duration: 0.45, ease: "power2.out", onUpdate: function () { gecis = this.targets()[0].t; kirli = true; } }); acBas(); kirli = true; }
    function acBas() { if (mod === "foto") $$("button", aci).forEach(function (b, i) { b.setAttribute("aria-pressed", i === fi); }); }
    sh.addEventListener("pointerdown", function (e) { if (e.button) return; tut = { x: e.clientX, y: e.clientY, tas: 0 }; hed = yh = th = null; hiz = hy = hp = fh = tv = 0; sh.setPointerCapture(e.pointerId); ipu.classList.add("git"); });
    sh.addEventListener("pointermove", function (e) {
      if (!tut) return; var dx = e.clientX - tut.x, dy = e.clientY - tut.y; tut.x = e.clientX; tut.y = e.clientY;
      if (mod === "kup") { var k = 0.11 / z * (1000 / Math.max(sh.clientWidth, 600)); hy = -dx * k; hp = dy * k; yaw += hy; pit = Math.max(-80, Math.min(80, pit + hp)); hy = Math.max(-2.5, Math.min(2.5, hy)); hp = Math.max(-1.5, Math.min(1.5, hp)); }
      else if (mod === "tur") { tv = -dx / Math.max(sh.clientWidth, 600) * 22 / z; ta += tv; tv = Math.max(-0.8, Math.min(0.8, tv)); }
      else if (mod === "foto") {
        var g = F[fi]; if (!g) return; var r = cv.width / sh.clientWidth, yol = (g.width * Math.max(cv.width / g.width, cv.height / g.height) * 1.12 * z - cv.width) / 2 / r; fh = -dx / Math.max(yol, 60); fx += fh;
        if (Math.abs(fx) > 1) { tut.tas += Math.abs(dx); fx = Math.sign(fx); if (tut.tas > 70) { tut.tas = 0; fotoGec(Math.sign(fx)); } }
        fh = Math.max(-0.05, Math.min(0.05, fh));
      } else { hiz = -dx / sh.clientWidth * 26 / Math.sqrt(z); /* kare arttıkça yakın yüz sola gider; araç parmağı izlesin */ a += hiz; hiz = Math.max(-0.7, Math.min(0.7, hiz)); }
      kirli = true;
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (t) { sh.addEventListener(t, function () { tut = null; if (az) hiz = hy = hp = fh = tv = 0; }); });
    sh.addEventListener("keydown", function (e) {
      var y = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (y) { var he = hed; e.preventDefault(); ipu.classList.add("git"); hed = yh = th = null; if (mod === "tur") ta += y[0]; else if (mod === "kup") { yaw += y[0] * 9; pit = Math.max(-80, Math.min(80, pit + y[1] * 7)); } else if (mod === "foto") { if (y[0]) { if (Math.abs(fx + y[0] * 0.25) > 1.01) fotoGec(y[0]); else fx += y[0] * 0.25; } } else if (v.dur) don(v.dur[(durak(he === null ? a : he) - y[0] + v.dur.length) % v.dur.length]); else a -= y[0]; kirli = true; }
      if (e.key === "+" || e.key === "=") yak(1); if (e.key === "-") yak(-1);
    });
    var yak = function (d) { zh = Math.max(mod === "kup" ? 0.8 : 1, Math.min(2, zh + d * 0.25)); };
    $$("[data-yakin]", kok).forEach(function (b) { b.addEventListener("click", function () { yak(+b.dataset.yakin); }); });
    var tam = $("[data-tam]", kok); if (!kok.requestFullscreen) tam.hidden = true; tam.addEventListener("click", function () { if (D.fullscreenElement) D.exitFullscreen(); else kok.requestFullscreen().catch(function () {}); });
    function aciYaz(l, f) { aci.textContent = ""; l.forEach(function (x, i) { var b = D.createElement("button"); b.type = "button"; b.textContent = x[0]; b.addEventListener("click", function () { ipu.classList.add("git"); f(x[1], i); }); aci.appendChild(b); }); }
    function don(f) { var d = ((f - a) % 24 + 24) % 24; if (d > 12) d -= 24; hiz = 0; hed = a + d; if (az) { a = hed; hed = null; } kirli = true; }
    function bak_(y, p) { var d = ((y - yaw) % 360 + 360) % 360; if (d > 180) d -= 360; hy = hp = 0; yh = yaw + d; ph = p; if (az) { yaw = yh; pit = p; yh = null; } kirli = true; }
    function kupAc(g) {
      var j = ++jeton; on_ = g; yukle("Kapı açılıyor…"); kup.style.opacity = 0; yh = null; yaw = 0; pit = g === "i5" ? -8 : -15; hy = hp = 0;
      Promise.all(yuz.map(function (m, i) { m.src = kaynak(v.id, g + i); return Promise.race([m.decode().catch(function () {}), new Promise(function (r) { var t = function () { setTimeout(r, 500); }; if (m.complete) t(); else m.onload = m.onerror = t; })]); })).then(function () { if (j !== jeton) return; yukle(); kirli = true; if (az) { kup.style.opacity = 1; return; } gsap.fromTo(kup, { opacity: 0 }, { opacity: 1, duration: 0.5 }); z = 1.5; zh = 1; });
    }
    function turDon(f) { var d = ((f - ta) % 36 + 36) % 36; if (d > 18) d -= 36; tv = 0; th = ta + d; if (az) { ta = th; th = null; } kirli = true; }
    function gorunum(g, n) {
      var ic = g === "ic" && v.ic; mod = ic ? v.ic : "dis"; jeton++; bas(gor, gor.filter(function (b) { return b.dataset.gor === (ic ? "ic" : "dis"); })[0]);
      z = zh = 1; hiz = hy = hp = fh = 0; kok.classList.toggle("icerde", !!ic); kup.hidden = mod !== "kup"; cv.style.visibility = mod === "kup" ? "hidden" : ""; kirli = true; yukle();
      $("span", ipu).textContent = ic ? "Sürükleyip bakının" : "Sürükleyip çevirin";
      if (mod === "dis") { if (K && K.n < K.N) yukle("Araba geliyor…"); aciYaz([["Ön", 21], ["Çapraz", 0], ["Yan", 3], ["Arka", 9]], don); if (n !== undefined) don(n); return; }
      if (mod === "tur") {
        aciYaz([["Direksiyon", 1], ["Orta konsol", 28], ["Yolcu tarafı", 21], ["Koltuklar", 12]], turDon); ta = 1; th = null; tv = 0;
        if (!T || T.id !== v.id) { if (T) T.bitti = true; var id = v.id; T = new Kareler(id, function (n) { kirli = true; if (mod === "tur" && T && T.id === id) yukle(n < 5 ? "Kapı açılıyor…" : ""); }, 1, 36, "c"); T.id = id; yukle("Kapı açılıyor…"); }
        if (!az) z = 1.25; return;
      }
      if (mod === "kup") {
        var l = [["Ön konsol", [0, -15]], ["Yolcu tarafı", [70, -12]], ["Arka taraf", [180, -14]], ["Tavan", [0, 55]]]; if (v.yolcu) l.push(["Arka koltuktan", "i5"]);
        aciYaz(l, function (x) { if (x === "i5") kupAc("i5"); else if (on_ === "i5") kupAc("i1"); else bak_(x[0], x[1]); }); kupAc("i1"); if (n) { yaw = 90 * n; } return;
      }
      aciYaz(v.foto.map(function (f, i) { return [v.etiket[i], i]; }), function (i) { if (i !== fi) fotoGec(1, i, 0); }); fi = n || 0; fx = 0; F = []; gecis = 1; acBas(); yukle("Kapı açılıyor…"); var j = jeton;
      Promise.all(v.foto.map(function (f, i) { var m = new Image(); m.src = kaynak(v.id, "k" + f); return m.decode().then(function () { if (j !== jeton) return; F[i] = m; if (i === fi) { yukle(); kirli = true; if (!az) { z = 1.35; } } }, function () {}); }));
    }
    gor.forEach(function (b) { b.addEventListener("click", function () { gorunum(b.dataset.gor); }); });
    me.gorunum = gorunum;
    me.ac = function (yeni, kare_) {
      v = yeni; onceki = sonG = eskG = null; boya = dg = 1; if (K) K.bitti = true; a = kare_ || 0; hed = null; hiz = 0; $$('[data-gor="ic"]', kok)[0].disabled = !v.ic; sh.setAttribute("aria-label", v.ad + ", 360 derece inceleme. Sürükleyin ya da ok tuşlarını kullanın.");
      var N = sayi(); K = kareler(renk || v.id, function (n) { kirli = true; if (mod === "dis") yukle(n < N ? "Araba geliyor… %" + Math.round(n / N * 100) : ""); if (n === N && !az && !tut && mod === "dis" && hed === null) hiz = 0.36; });
    };
    /* boya değişimi: açı ve dönüş korunur; yeni rengin o açısı gelince eskisinin üstüne yumuşakça biner */
    me.renk = function (id) {
      if (id === (renk || v.id)) return; renk = id; if (mod !== "dis") gorunum("dis"); if (K) { K.bitti = true; if (!onceki) onceki = K; } boya = 0; kirli = true;
      var ben = K = kareler(id, function (n) { kirli = true; if (mod === "dis" && n > 1) yukle(); }, sira_(a));
      setTimeout(function () { if (K === ben && ben.n < 2 && mod === "dis") yukle("Boya geliyor…"); }, 450);
    };
    var goz = new IntersectionObserver(function (g) { gorundu = g[0].isIntersecting; if (gorundu && !K) me.ac(v, arac ? 0 : 23); }, { rootMargin: "400px" }); goz.observe(kok);
    if (arac) { gorundu = true; me.ac(v, 0); }
    gorunum("dis");
    var renkAd = $("[data-renk-ad]", kok), renkTavan = $("[data-renk-tavan]", kok);
    $$("[data-renk-sec]", kok).forEach(function (b, i, l) { b.addEventListener("click", function () { bas(l, b); if (renkAd) { renkAd.textContent = b.dataset.ad; renkTavan.textContent = b.dataset.tavan || ""; } me.renk(b.dataset.renkSec); }); });
  }
  var bakislar = $$("[data-bak]").map(function (k) { return new Bakis(k); });
  /* ── yakın çekim: kare mercek gibi açılır, imleç nereye giderse oraya yaklaşır */
  $$("[data-detay]").forEach(function (k) {
    var sah = $(".detay__sahne", k), im = $$("img", sah), li = $$(".detay__liste li", k), no = $(".detay__no b", k), n = 0, p = 0, elle = az, ust = false, gor = false, hazir = false;
    function gec(i, x, y) {
      if (i === n) return; var e = im[n], g = im[i]; n = i; p = 0; no.textContent = i + 1;
      li.forEach(function (l, j) { l.classList.toggle("on", j === i); l.style.setProperty("--p", elle ? 1 : 0); $("button", l).setAttribute("aria-expanded", j === i); });
      im.forEach(function (m) { gsap.killTweensOf(m); m.classList.remove("on", "eski"); m.setAttribute("aria-hidden", "true"); gsap.set(m, { clearProps: "clipPath,scale,transformOrigin,transform" }); });
      e.classList.add("eski"); g.classList.add("on"); g.removeAttribute("aria-hidden"); if (az) return;
      var m = (x === undefined ? 100 : x) + "% " + (y === undefined ? 50 : y) + "%";
      gsap.fromTo(g, { clipPath: "circle(0% at " + m + ")", scale: 1.22 }, { clipPath: "circle(150% at " + m + ")", scale: 1, duration: 1.05, ease: "power3.inOut", onComplete: function () { g.style.clipPath = ""; e.classList.remove("eski"); } });
    }
    li.forEach(function (l, i) { $("button", l).addEventListener("click", function () { elle = true; li.forEach(function (q) { q.style.setProperty("--p", 1); }); gec(i, 100, 14 + i * 24); }); });
    sah.addEventListener("click", function (e) { var r = sah.getBoundingClientRect(); elle = true; gec((n + 1) % 4, (e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); li[n].style.setProperty("--p", 1); });
    if (matchMedia("(hover:hover)").matches && !az) {
      sah.addEventListener("pointermove", function (e) { ust = true; if (gsap.isTweening(im[n]) && !im[n].dataset.z) return; var r = sah.getBoundingClientRect(); im[n].dataset.z = 1; gsap.to(im[n], { scale: 1.55, transformOrigin: (e.clientX - r.left) / r.width * 100 + "% " + (e.clientY - r.top) / r.height * 100 + "%", duration: 0.6, ease: "power2.out", overwrite: true, onComplete: function () { delete this.targets()[0].dataset.z; } }); });
      sah.addEventListener("pointerleave", function () { ust = false; delete im[n].dataset.z; gsap.to(im[n], { scale: 1, duration: 0.7, ease: "power3.out", overwrite: true }); });
    }
    k.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) elle = true; });
    new IntersectionObserver(function (g) { gor = g[0].isIntersecting; if (gor && !hazir) { hazir = true; im.forEach(function (m) { m.loading = "eager"; }); } }, { threshold: 0.35 }).observe(sah);
    if (!az) { li[0].style.setProperty("--p", 0); gsap.ticker.add(function (t, d) { if (!gor || ust || elle || D.hidden) return; p += Math.min(d, 100) / 5500; if (p >= 1) { gec((n + 1) % 4); return; } li[n].style.setProperty("--p", p); }); }
  });
  var tur = $("[data-tur]");
  if (tur) $$("[data-tur-sec]", tur).forEach(function (b, i, l) { b.addEventListener("click", function () { var v = JSON.parse(b.dataset.turSec); bas(l, b); H.classList.add("boyali"); tur.dataset.palet = b.dataset.renk; setTimeout(function () { H.classList.remove("boyali"); }, 800); $("[data-tur-git]", tur).href = v.url; bakislar[0].ac(v, 23); bakislar[0].gorunum("dis"); }); });

  /* ── süzgeçler */
  var ar = $("[data-araclar]");
  if (ar) {
    var sg = $$(".suz", ar), dg = ["", ""], q = new URLSearchParams(location.search);
    var suz = function (yaz) {
      var n = 0; $$(".kart", ar).forEach(function (x) { var o = (!dg[0] || x.dataset.marka === dg[0]) && (!dg[1] || x.dataset.icin.split(" ").indexOf(dg[1]) > -1); x.hidden = !o; if (o && n++ < 8) { var g = $("img", x); if (g) g.loading = "eager"; } });
      $("[data-say]", ar).textContent = n + " model"; $(".bos", ar).hidden = n > 0; palet(dg[0] || "evluce");
      sg.forEach(function (s, i) { $$("button", s).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === dg[i]); }); });
      if (yaz) { var p = new URLSearchParams(); if (dg[0]) p.set("marka", dg[0]); if (dg[1]) p.set("icin", dg[1]); history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : "")); }
      ScrollTrigger.refresh();
    };
    sg.forEach(function (s, i) { $$("button", s).forEach(function (b) { b.addEventListener("click", function () { dg[i] = b.dataset.v; suz(true); }); if (b.dataset.v && b.dataset.v === q.get(i ? "icin" : "marka")) dg[i] = b.dataset.v; }); });
    if (dg[0] || dg[1]) suz(false);
  }
  var bugun = new Date(); bugun.setHours(0, 0, 0, 0);
  var kalan = function (t) { return Math.round((new Date(t + "T00:00:00") - bugun) / 864e5); };
  $$("[data-kamvar]").forEach(function (k) { if (kalan(k.dataset.kamvar) < 0) k.remove(); });
  var km = $("[data-kampanyalar]");
  if (km) {
    $$("[data-kam]", km).forEach(function (k) { var g = kalan(k.dataset.bitis); if (g < 0) { k.remove(); return; } $("[data-sure]", k).textContent = g === 0 ? "Son gün bugün" : g <= 31 ? "Son " + g + " gün" : "Sürüyor"; });
    var ks = $$(".suz button", km), kuz = function (m) { var n = 0; $$("[data-kam]", km).forEach(function (k) { k.hidden = !!m && k.dataset.marka !== m; if (!k.hidden) n++; k.classList.toggle("kam--dev", !k.hidden && n === 1); }); ks.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === m); }); $(".bos", km).hidden = n > 0; ScrollTrigger.refresh(); };
    ks.forEach(function (b) { b.addEventListener("click", function () { kuz(b.dataset.v); if (!az) gsap.fromTo($$("[data-kam]:not([hidden])", km), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" }); }); });
    var mq = new URLSearchParams(location.search).get("marka") || ""; kuz(ks.some(function (b) { return b.dataset.v === mq; }) ? mq : "");
  }

  /* ── 30. yıl logosu çizilir, şeritte ışık dolaşır */
  function otuz(o) {
    var dis = $$(".y-dis", o), ic = $$(".y-ic", o), n = $(".y-nokta", o), tl = gsap.timeline();
    var ciz = function (p, z, son) { var l = p.getTotalLength(); tl.fromTo(p, { strokeDasharray: l + " " + l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", onComplete: function () { p.removeAttribute("style"); if (son) son(p, l); } }, z); };
    dis.forEach(function (p, i) { ciz(p, i * 0.4); });
    ic.forEach(function (p, i) { ciz(p, 0.5 + i * 0.4, function (q, l) { var k = q.cloneNode(false); k.setAttribute("stroke", "currentColor"); k.classList.remove("y-ic"); q.after(k); gsap.fromTo(k, { strokeDasharray: "14 " + l, strokeDashoffset: 14 }, { strokeDashoffset: -l, duration: 3.6, ease: "none", repeat: -1, repeatDelay: 0.4 }); }); });
    if (n) tl.from(n, { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(3)" }, 1.5);
    return tl;
  }
  var ky = $("[data-kiyas]"); if (ky) $("input", ky).addEventListener("input", function () { ky.style.setProperty("--k", this.value + "%"); });
  $$("[data-boya]").forEach(function (b, i, l) { b.addEventListener("click", function () { bas(l, b); palet(b.dataset.boya); }); });

  /* ── form */
  var fr = $("[data-form]");
  if (fr) {
    var fq = new URLSearchParams(location.search), sec = function (s, d) { if (d && Array.from(s.options).some(function (o) { return o.value === d; })) s.value = d; };
    sec(fr.elements.konu, fq.get("konu")); sec(fr.elements.arac, fq.get("arac"));
    fr.addEventListener("submit", function (e) {
      e.preventDefault(); var ad = fr.elements.ad, h = $("#f-ad-hata"), bos = !ad.value.trim(); h.hidden = !bos; ad.setAttribute("aria-invalid", bos); if (bos) { ad.focus(); return; }
      var m = fr.elements.mesaj.value.trim(), o = fr.elements.arac.value; open(wa("Merhaba, ben " + ad.value.trim() + ". Konu: " + fr.elements.konu.value + "." + (o ? " Araç: " + o + "." : "") + (m ? " " + m : "")), "_blank", "noopener");
    });
  }

  /* ── servis: marka seçilince garanti sahnesi o markanın rengiyle açılır */
  var gr = $("[data-garanti]");
  if (gr) $$("[data-g]", gr).forEach(function (b, i, l) { b.addEventListener("click", function () { if (b.getAttribute("aria-pressed") === "true") return; bas(l, b); $$("[data-gp]", gr).forEach(function (p) { p.hidden = p.dataset.gp !== b.dataset.g; p.classList.toggle("gel", !p.hidden); }); ScrollTrigger.refresh(); }); });

  /* ── videolar */
  $$("[data-video]").forEach(function (v) { if (az) { v.controls = true; return; } new IntersectionObserver(function (g) { if (g[0].isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }, { rootMargin: "120px" }).observe(v); });

  /* ── kurucu: yıl sayacı döner */
  var om = $("[data-omur]");
  if (om) { var hane = $$(".omur__yil i", om), yil = function (y) { String(y).split("").forEach(function (c, i) { hane[i].style.translate = "0 " + -c + "em"; }); }; yil(1997); var yl = $$("[data-yil]", om), sonYil = "1997", bakYil = function () { var y = "1997"; yl.forEach(function (x) { if (x.getBoundingClientRect().top < innerHeight * 0.55) y = x.dataset.yil; }); if (y !== sonYil) yil(sonYil = y); }; ScrollTrigger.create({ trigger: om, start: "top bottom", end: "bottom top", onUpdate: bakYil, onRefresh: bakYil, onLeave: bakYil }); }

  /* ── açılış: karanlıkta farlar yanar, logo çizilir, sahne açılır */
  function giris(son) {
    var g = D.createElement("div"), s = $(".sahne--ana") || $(".sahne"), r = s ? s.getBoundingClientRect() : { top: 0, height: innerHeight }, bitti = false;
    g.className = "giris"; g.innerHTML = '<div class="giris__oto"><img src="' + kaynak("ranger", "d21") + '" alt=""><i class="giris__far"></i><i class="giris__far"></i></div><div class="giris__logo">' + $(".alt__logo").innerHTML + '</div><button class="giris__gec" type="button">Geç</button>';
    var fl = $$(".giris__far", g), im = $("img", g), lg = $(".giris__logo", g), hr = $("svg", lg); hr.removeAttribute("role");
    fl.forEach(function (f, i) { f.style.left = V.far[i][0] + "%"; f.style.top = V.far[i][1] + "%"; f.style.width = "15%"; });
    D.body.appendChild(g); H.classList.remove("acilista"); if (lenis) lenis.stop(); scrollTo(0, 0);
    var bit = function () { if (bitti) return; bitti = true; tl.kill(); if (lenis) lenis.start(); son();
      if (az) { gsap.to(g, { opacity: 0, duration: 0.4, onComplete: function () { g.remove(); } }); return; }
      gsap.to(lg, { opacity: 0, scale: 1.06, duration: 0.35 }); gsap.fromTo(g, { clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: "inset(" + (r.top + r.height * 0.5) + "px 50% " + (innerHeight - r.top - r.height * 0.5) + "px 50% round 40px)", duration: 0.85, ease: "expo.inOut", onComplete: function () { g.remove(); } }); };
    var tl = gsap.timeline({ paused: true });
    if (az) tl.fromTo(lg, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.1).add(bit, 1.7); // azaltılmış hareket: logo yalnız belirip kaybolur
    else tl.set(lg, { opacity: 0 }, 0)
      .to(fl, { opacity: 0.7, duration: 0.05 }, 0.25).to(fl, { opacity: 0.05, duration: 0.07 }, 0.32).to(fl, { opacity: 1, duration: 0.12 }, 0.46)
      .to(im, { filter: "brightness(.34)", duration: 0.5 }, 0.46).fromTo(fl, { scale: 0.7 }, { scale: 2.6, duration: 1.1, ease: "power2.out" }, 0.46)
      .to([im].concat(fl), { opacity: 0.16, duration: 0.5 }, 1.15).set(lg, { opacity: 1 }, 1.1).add(function () { otuz(lg).timeScale(1.35); }, 1.1).fromTo(hr, { scale: 0.94 }, { scale: 1, duration: 1.4, ease: "power2.out" }, 1.1)
      .add(bit, 2.75);
    g.addEventListener("click", bit); addEventListener("keydown", function k(e) { if (e.key === "Escape" || e.key === "Enter") { bit(); removeEventListener("keydown", k); } });
    Promise.race([im.decode().catch(function () {}), new Promise(function (t) { setTimeout(t, 900); })]).then(function () { tl.play(); });
  }

  /* ── giriş ve kaydırma hareketleri */
  $$("[data-isiklar]").forEach(isiklar);
  var dz = $("[data-dizi]"); if (dz) diziBas(dz);
  function basla() {
    if (az || H.dataset.gorunum === "arac") return; // araba sayfası hazır açılır
    if (dz) diziGir(dz, 0.05);
    gsap.from("[data-gir]", { y: 34, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, clearProps: "transform,opacity" });
  }
  if (!az) {
    var kur = function () {
      $$("[data-bol]").forEach(function (x) { SplitText.create(x, { type: "lines", mask: "lines", linesClass: "satir", autoSplit: true, onSplit: function (o) { return gsap.from(o.lines, { yPercent: 105, duration: 0.85, ease: "power4.out", stagger: 0.09, scrollTrigger: { trigger: x, start: "top 90%" } }); } }); });
      $$(".kapilar__izgara,.galeri,.isler,.adresler,.kamlar,.boyalar").forEach(function (g) { if (g.closest(".bolum--ilk")) return; gsap.from(g.children, { y: 70, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, clearProps: "transform,opacity", scrollTrigger: { trigger: g, start: "top 86%" } }); });
      var gel = function (k, l, o, bas_) { if (l.length) gsap.from(l, Object.assign({ duration: 0.95, ease: "power4.out", stagger: 0.08, scrollTrigger: { trigger: k, start: bas_ || "top 86%" } }, o)); };
      $$(".tur,.pano,.yardim,.soz,.kiyas,.detay__ic,.cagri").forEach(function (p) { gel(p, [p], { y: 110, scale: 0.93, opacity: 0, transformOrigin: "50% 0%", clearProps: "transform,opacity" }); }); // paneller derinden gelir
      $$(".servis .kare,.uygulama figure,.kurucu figure").forEach(function (f) { // fotoğraflar şerit gibi soldan açılır
        gel(f, [f], { clipPath: "inset(0% 100% 0% 0%)", duration: 1.15, ease: "expo.inOut", clearProps: "clipPath" }); var g = $("img", f); if (g) gel(f, [g], { scale: 1.22, duration: 1.5, clearProps: "transform" });
      });
      $$(".servis__yazi,.yardim").forEach(function (k) { gel(k, Array.from(k.children), { y: 46, opacity: 0, delay: 0.12, clearProps: "transform,opacity" }, "top 80%"); });
      $$(".omur__liste article").forEach(function (k) { gel(k, Array.from(k.children), { x: 70, opacity: 0, clearProps: "transform,opacity" }, "top 84%"); });
      $$(".bolum:not(.bolum--ilk)>.buyuk,.tanit .buyuk,.bolum:not(.bolum--ilk)>.dip,.indir,.kiyas__etiket").forEach(function (p) { gel(p, [p], { y: 36, opacity: 0, clearProps: "transform,opacity" }, "top 92%"); });
      $$(".alt").forEach(function (k) { gel(k, $$(".alt__ic>*", k), { y: 54, opacity: 0, clearProps: "transform,opacity" }, "top 88%"); });
      $$(".kam__oto").forEach(function (o) { gsap.from(o, { xPercent: 45, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: o.closest(".kam"), start: "top 82%" } }); });
      $$("[data-surer] img").forEach(function (o, i) { gsap.from(o, { xPercent: 60, duration: 1.3, ease: "power4.out", scrollTrigger: { trigger: o.closest("a"), start: "top 80%" } }); });
      $$("[data-otuz]").forEach(function (o) { ScrollTrigger.create({ trigger: o, start: "top 85%", once: true, onEnter: function () { otuz(o); } }); });
      ScrollTrigger.refresh();
    };
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(kur); else kur();
  }
  if (H.classList.contains("perdeli")) perdeAc(basla);
  else if (H.classList.contains("seritli")) seritAc(basla);
  else if (H.classList.contains("acilista")) giris(basla);
  else basla();
})();
