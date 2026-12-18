// 3d soru uzayı: sorular, eksenler, ortada ülker ve soru kartı
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CSS2DRenderer, CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

// ------------------------------------------------------------------
// 1) eksenlerin 6 ucu. buradan etiket adını değiştirince uç da değişiyor
const POLES = {
  "+x": "body",      "-x": "space",
  "+y": "memory",    "-y": "daily-life",
  "+z": "ecology",   "-z": "ai"
};
// uçların renkleri. her sorunun noktası en yakın olduğu ucun rengini alıyor
const POLE_COLORS = {
  "body":       "#b4654a",
  "space":      "#1e3a5f",
  "memory":     "#7a5c8e",
  "daily-life": "#9a7420",
  "ecology":    "#5e7046",
  "ai":         "#3f6f78"
};
// 2) diğer etiketler uçların arasında. iki uç yazdıysam soruyu ikisinin ortasına çekiyor
const BETWEEN = {
  traces:     ["memory", "space"],
  decay:      ["ecology", "body"],
  materials:  ["ecology", "space"],
  time:       ["memory"],
  ritual:     ["daily-life", "body"],
  threshold:  ["space", "daily-life"],
  simulation: ["ai", "space"]
};
// 3) bu projelere bağlı soruların yazısı hep açık, diğerleri hover'da çıkıyor.
//    sitedeki selected cluster listesiyle aynı
const SELECTED_PROJECTS = ["emek-museum", "stray", "the-earthen", "bio-decay", "you-were-here"];
// 4) soruları elle yerleştirdim: sadece etiketlerine göre değil, ne sorduklarına göre.
//    [x, y, z] -1 ile 1 arası:  x  +1 BODY ... -1 SPACE
//                               y  +1 MEMORY ... -1 DAILY LIFE
//                               z  +1 ECOLOGY ... -1 AI
//    buraya yazmadığım yeni bir soru eklersem etiketlerine göre kendisi yerleşiyor
const PLACEMENT = {
    "q-2026-12-14-02": [ 0.00, -0.50, -0.45],  // bilgiye erişim bu kadar politikken zeki insanı zeki yapan ne: gündelik, bilgiye erişim dijital
    "q-2026-12-14-01": [ 0.35, -0.60,  0.00],  // her şey neden politik, isimlerimiz bile: gündelik hayat, kimlik bedene yakın
  "q-2026-12-04-01": [ 0.00, -0.60, -0.80],  // AI kullanabilmek bile politik ve sınıfsal: gündelik dijital
  "q-2026-11-23-01": [ 0.45, -0.80,  0.00],  // "standard" bir dayatma mı: default body, gündelik hayatta
  "q-2026-11-09-01": [-0.10, -0.55, -0.30],  // görülen şey metalaşıyor, katmanlaşıyor: gündelik görünürlük ekonomisi
  "q-2026-11-02-01": [ 0.00, -0.70, -0.60],  // unsocial media: ekranlardaki gündelik hayat
  "q-2026-10-24-02": [ 0.75,  0.40,  0.00],  // savaşta ölmüş soylunun mezarı: bir beden ve nasıl hatırlandığı
  "q-2026-10-24-01": [ 0.75, -0.35,  0.30],  // ölüm sınıfsal mı: beden, sonu ve sınıf
  "q-2026-10-20-02": [-0.25,  0.80, -0.10],  // fabrikanın yapısını korumak vs orada çalışanların hafızası
  "q-2026-10-20-01": [ 0.50, -0.30, -0.35],  // yangından etkilenmek politik mi: açıkta kalan bedenler, simülasyon
  "q-2026-10-19-02": [ 0.20, -0.45, -0.85],  // kadın/erkek chatbot sesleri: gündelik AI'ın içindeki toplumsal cinsiyet
  "q-2026-10-19-03": [ 0.60, -0.10, -0.75],  // robot bedenleri kadın, AI sesleri erkek: beden makineyle buluşuyor
  "q-2026-emek":     [-0.55,  0.78,  0.00],  // what light costs: önce hafıza, onu taşıyan da bina (space)
  "q-2026-fire":     [-0.60, -0.10, -0.50],  // yangından kaçabilir misin: kaçış yolları, simülasyon
  "q-2026-01":       [ 0.00,  0.95,  0.00],  // bir şey ne zaman anıya dönüşür
  "q-2026-02":       [-0.40,  0.40, -0.80],  // dijital mekanda bıraktığımız izler
  "q-2026-03":       [-0.60,  0.00,  0.60],  // güzelliği gölgelemeden öne çıkarmak: bir yer ve peyzajı
  "q-2026-04":       [ 0.10, -0.50,  0.20],  // yemek ritüeli: birlikte yemek, sosyal gündelik hayat
  "q-2026-05":       [ 0.50, -0.55,  0.50],  // ölüm olduğu için mi yaşam var: bedenin sonu gündelik bir döngüde, toprağa hâlâ yakın
  "q-2026-06":       [-0.75, -0.45,  0.00],  // pencereye hep içeriden bakmak: gündelik eşik
  "q-2025-01":       [ 0.75, -0.30,  0.55],  // yediğimiz mikroplastikler: ekolojinin içindeki beden
  "q-2025-02":       [-0.80,  0.40, -0.20],  // şehir kendini sergileyebilir mi: şehrin kendi hafızası
  "q-2025-03":       [-0.25, -0.70,  0.05],  // hiçbir şey yapmamak: avarelik, mekandaki gündelik davranış
  "q-2024-01":       [-0.85, -0.25,  0.00],  // tek mekanda hem oyun hem sessizlik
  "q-2024-02":       [-0.55,  0.00,  0.60],  // atık ne zaman bir yere dönüşür
  "q-2024-03":       [-0.45,  0.00,  0.80]   // yaşamı yerinden etmeden inşa etmek
};
const RADIUS = 10;     // tek etiketli bir soru merkezden ne kadar uzakta
const POLE_AT = 12.5;   // uçlardaki etiket isimlerinin yeri
const SITE = "https://elifsugenc.github.io/";
// ------------------------------------------------------------------

const DIRS = {
  "+x": new THREE.Vector3(1, 0, 0), "-x": new THREE.Vector3(-1, 0, 0),
  "+y": new THREE.Vector3(0, 1, 0), "-y": new THREE.Vector3(0, -1, 0),
  "+z": new THREE.Vector3(0, 0, 1), "-z": new THREE.Vector3(0, 0, -1)
};
const poleDir = {};
Object.entries(POLES).forEach(([k, tag]) => { poleDir[tag] = DIRS[k]; });

function tagVector(tag) {
  if (poleDir[tag]) return poleDir[tag].clone();
  const mix = BETWEEN[tag];
  if (!mix) return new THREE.Vector3();
  const v = new THREE.Vector3();
  mix.forEach(t => { if (poleDir[t]) v.add(poleDir[t]); });
  return v.lengthSq() ? v.normalize() : v;
}

// her soruya küçük sabit bir kaydırma, aynı etiketli sorular üst üste binmesin
function jitter(id) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); }
  const r = n => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000 * n; };
  const u = r(2) - 1, a = r(Math.PI * 2), s = 0.9 + r(0.9);
  const k = Math.sqrt(1 - u * u);
  return new THREE.Vector3(k * Math.cos(a), u, k * Math.sin(a)).multiplyScalar(s);
}

function positionFor(q) {
  const placed = PLACEMENT[q.id];
  if (Array.isArray(placed) && placed.length === 3) return new THREE.Vector3(placed[0], placed[1], placed[2]);
  const v = new THREE.Vector3();
  const tags = Array.isArray(q.tags) ? q.tags : [];
  tags.forEach(t => v.add(tagVector(t)));
  if (tags.length) v.divideScalar(tags.length);
  return v;
}

// sorunun en çok yaklaştığı uç (tam merkezdeyse null)
function nearestPole(v) {
  if (v.lengthSq() < 1e-6) return null;
  let best = null, bestDot = -Infinity;
  Object.entries(POLES).forEach(([k, tag]) => {
    const dot = v.dot(DIRS[k]);
    if (dot > bestDot) { bestDot = dot; best = tag; }
  });
  return best;
}

// renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const labels = new CSS2DRenderer();
labels.setSize(window.innerWidth, window.innerHeight);
Object.assign(labels.domElement.style, { position: "fixed", top: "0", left: "0", pointerEvents: "none" });
document.body.appendChild(labels.domElement);
// yazıların üstündeyken de zoom çalışsın: wheel'i 3D sahneye aktarıyorum
labels.domElement.addEventListener("wheel", (e) => {
  if (e.target === labels.domElement) return;
  e.preventDefault();
  renderer.domElement.dispatchEvent(new WheelEvent("wheel", {
    deltaX: e.deltaX, deltaY: e.deltaY, deltaZ: e.deltaZ, deltaMode: e.deltaMode,
    clientX: e.clientX, clientY: e.clientY, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey,
    bubbles: true, cancelable: true
  }));
}, { passive: false });

// sahne ve kamera
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);
scene.fog = new THREE.Fog(0xffffff, 10, 60);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 5000);
camera.position.set(21, 14, 27);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 2;
controls.maxDistance = 400;
controls.zoomToCursor = true;   // tekerlek mouse nereyi gösteriyorsa oraya zoom yapıyor
controls.screenSpacePanning = true;

// yumuşak kamera geçişi: point'i ekranın ortasına alıp distance kadar uzağa gidiyor,
// bakış açısı aynı kalıyor
const START = { pos: camera.position.clone(), target: new THREE.Vector3() };
let flight = null;
function easeInOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function flyTo(point, distance, toPos) {
  const dir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
  const endTarget = point.clone();
  const endPos = toPos ? toPos.clone() : point.clone().add(dir.multiplyScalar(distance));
  flight = {
    t0: performance.now(), ms: 900,
    fromPos: camera.position.clone(), fromTarget: controls.target.clone(),
    endPos, endTarget
  };
}
function stepFlight(now) {
  if (!flight) return;
  const k = Math.min((now - flight.t0) / flight.ms, 1);
  const e = easeInOut(k);
  camera.position.lerpVectors(flight.fromPos, flight.endPos, e);
  controls.target.lerpVectors(flight.fromTarget, flight.endTarget, e);
  if (k >= 1) flight = null;
}
// sürükleyince ya da zoom yapınca geçiş hemen duruyor, kontrol kullanıcıda
controls.addEventListener("start", () => { flight = null; });
function resetView() { flyTo(START.target, 0, START.pos); }
document.getElementById("reset").addEventListener("click", resetView);
renderer.domElement.addEventListener("dblclick", resetView);

// eksenler
const LENGTH = 1000;
const origin = new THREE.Vector3();
function line(from, to, opacity, fog) {
  const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
  const material = new THREE.LineBasicMaterial({ color: 0x000000, transparent: opacity < 1, opacity, fog });
  return new THREE.Line(geometry, material);
}
["x", "y", "z"].forEach(a => {
  scene.add(line(origin, DIRS["+" + a].clone().multiplyScalar(LENGTH), 1, true));
  scene.add(line(origin, DIRS["-" + a].clone().multiplyScalar(LENGTH), 0.3, true));
});

// 6 uçtaki etiketler
Object.entries(POLES).forEach(([k, tag]) => {
  const el = document.createElement("div");
  el.className = "pole";
  if (POLE_COLORS[tag]) el.style.setProperty("--c", POLE_COLORS[tag]);
  el.textContent = tag.replace(/-/g, " ");
  const obj = new CSS2DObject(el);
  obj.position.copy(DIRS[k]).multiplyScalar(POLE_AT);
  scene.add(obj);
  // etikete tıklayınca o uçta toplanan sorulara gidiyor
  el.addEventListener("click", () => flyTo(DIRS[k].clone().multiplyScalar(RADIUS * 0.75), 13));
});

// sorular
const data = Array.isArray(window.ARCHIVE_QUESTIONS) ? window.ARCHIVE_QUESTIONS : [];
document.getElementById("count").textContent = data.length + " questions · " + Object.keys(POLES).length + " tags";
const items = [];
data.forEach(q => {
  if (!q || !q.question) return;
  const el = document.createElement("div");
  el.className = "q";
  if (q.relatedProject && SELECTED_PROJECTS.includes(q.relatedProject.id)) el.classList.add("pinned");
  const dot = document.createElement("i");
  const txt = document.createElement("b");
  txt.textContent = String(q.question);
  el.append(dot, txt);
  const v = positionFor(q);
  const near = nearestPole(v);
  if (near && POLE_COLORS[near]) el.style.setProperty("--c", POLE_COLORS[near]);
  const obj = new CSS2DObject(el);
  obj.center.set(0, 0);   // anchor sol üst köşe yani nokta, yazının ortası değil
  const spread = PLACEMENT[q.id] ? 0.3 : 1;   // elle yerleştirdiklerime çok az kaydırma
  obj.position.copy(v.clone().multiplyScalar(RADIUS).add(jitter(String(q.id || q.question)).multiplyScalar(spread)));
  scene.add(obj);
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    openCard(q, el);
    flyTo(obj.position, 8);
  });
  items.push({ obj, el });
});

// merkezde ülker (M45). yedi yıldız "the given": brief, veri, varsayımlar.
// etraftaki sorular görünmeyen yıldızlar. dizilişleri gökyüzündeki gibi, sitedekiyle aynı
const ULKER = [
  // isim,      gök x, gök y, derinlik
  ["Alcyone",   20.0,  73.4,  0.3],
  ["Merope",    54.3,  93.8, -0.4],
  ["Electra",   97.3,  72.4,  0.2],
  ["Celaeno",   99.5,  49.5, -0.2],
  ["Taygeta",   87.5,  26.3,  0.4],
  ["Sterope",   66.7,  15.0, -0.3],
  ["Maia",      69.1,  39.3,  0.1]
];
const ULKER_SCALE = 1 / 20;           // gökyüzü ölçüsünden uzay ölçüsüne
const ULKER_CENTRE = [62, 55];
const ulkerPoints = ULKER.map(([, x, y, z]) => new THREE.Vector3(
  (x - ULKER_CENTRE[0]) * ULKER_SCALE, -(y - ULKER_CENTRE[1]) * ULKER_SCALE, z));
scene.add(new THREE.LineLoop(
  new THREE.BufferGeometry().setFromPoints(ulkerPoints),
  new THREE.LineBasicMaterial({ color: 0xb9c6ce, fog: true })
));
ULKER.forEach(([name], i) => {
  const el = document.createElement("div");
  el.className = "star" + (name === "Merope" ? " merope" : "");
  const mark = document.createElement("i");
  const label = document.createElement("span");
  label.textContent = name === "Merope" ? "Merope · the unseen" : name + " · the given";
  el.append(mark, label);
  const obj = new CSS2DObject(el);
  obj.position.copy(ulkerPoints[i]);
  scene.add(obj);
  if (name === "Merope") {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openCard({
        date: "M45 · Ülker",
        question: "Merope, the unseen star",
        reflection: "A design brief works like Ülker. A few things shine: the program, the data, what everyone assumes. Many more stay out of sight. The seven stars here are what is given; the questions around them are the unseen stars.",
        tags: [],
        relatedProject: { url: "https://elifsugenc.github.io/#design-approach", title: "How I work" }
      }, el);
      flyTo(new THREE.Vector3(), 9);
    });
  }
});

// soru kartı
const card = document.getElementById("card");
let activeEl = null;
function safeUrl(u) {
  if (!u) return null;
  const s = String(u);
  if (s.startsWith("https://")) return s;
  if (s.startsWith("./")) return SITE + s.slice(2);
  return null;
}
function openCard(q, el) {
  if (activeEl) activeEl.classList.remove("active");
  activeEl = el; el.classList.add("active");
  document.getElementById("c-meta").textContent = [q.date, q.time].filter(Boolean).join(" · ");
  document.getElementById("c-q").textContent = String(q.question);
  const r = document.getElementById("c-r");
  r.textContent = q.reflection ? String(q.reflection) : "";
  r.style.display = q.reflection ? "block" : "none";
  document.getElementById("c-tags").textContent = (q.tags || []).map(t => String(t).replace(/-/g, " ")).join(" · ");
  const links = document.getElementById("c-links");
  links.textContent = "";
  const add = (href, label) => {
    const url = safeUrl(href);
    if (!url) return;
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.textContent = label + " ↗";
    links.appendChild(a);
  };
  if (q.relatedProject) add(q.relatedProject.url, String(q.relatedProject.title || "Project"));
  if (q.link) add(q.link, "Read");
  card.classList.add("open");
}
function closeCard() {
  card.classList.remove("open");
  if (activeEl) activeEl.classList.remove("active");
  activeEl = null;
}
document.getElementById("close").addEventListener("click", closeCard);
window.addEventListener("keydown", e => { if (e.key === "Escape") closeCard(); });

// sağ alttaki küçük eksen göstergesi
const GIZMO_PX = 110;
const gizmoScene = new THREE.Scene();
const gizmoCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
// her yarım eksen kendi etiketinin renginde, ucunda küçük bir nokta
const dotGeometry = new THREE.SphereGeometry(0.1, 16, 12);
Object.entries(POLES).forEach(([k, tag]) => {
  const color = new THREE.Color(POLE_COLORS[tag] || "#191d23");
  const geometry = new THREE.BufferGeometry().setFromPoints([origin, DIRS[k].clone()]);
  gizmoScene.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, fog: false })));
  const dot = new THREE.Mesh(dotGeometry, new THREE.MeshBasicMaterial({ color, fog: false }));
  dot.position.copy(DIRS[k]);
  gizmoScene.add(dot);
});

// pencere boyutu değişince
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  labels.setSize(window.innerWidth, window.innerHeight);
});

// her karede çalışan döngü
renderer.autoClear = false;
const viewDir = new THREE.Vector3();
const tmp = new THREE.Vector3();
renderer.setAnimationLoop((now) => {
  stepFlight(now);
  controls.update();

  // kamera ne kadar uzaksa silikleşme de ona göre ayarlanıyor
  const d = camera.position.distanceTo(controls.target);
  scene.fog.near = d * 0.35;
  scene.fog.far = d * 2.2;

  // noktalar da çizgiler gibi uzaklaştıkça siliniyor
  items.forEach(({ obj, el }) => {
    obj.getWorldPosition(tmp);
    const dist = tmp.distanceTo(camera.position);
    const t = Math.min(Math.max((dist - d * 0.6) / (d * 1.0), 0), 1);
    el.style.opacity = (1 - t * 0.8).toFixed(3);
  });

  const w = window.innerWidth, h = window.innerHeight;
  renderer.setViewport(0, 0, w, h);
  renderer.setScissorTest(false);
  renderer.clear();
  renderer.render(scene, camera);
  labels.render(scene, camera);

  // köşedeki gösterge ana kamerayla aynı yöne bakıyor
  viewDir.subVectors(camera.position, controls.target).normalize();
  gizmoCamera.position.copy(viewDir.multiplyScalar(3.6));
  gizmoCamera.up.copy(camera.up);
  gizmoCamera.lookAt(origin);
  const x = w - GIZMO_PX - 12, y = 12;
  renderer.setViewport(x, y, GIZMO_PX, GIZMO_PX);
  renderer.setScissor(x, y, GIZMO_PX, GIZMO_PX);
  renderer.setScissorTest(true);
  renderer.clearDepth();
  renderer.render(gizmoScene, gizmoCamera);
});
