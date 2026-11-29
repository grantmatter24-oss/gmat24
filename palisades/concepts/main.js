import { THREE, V, studio, plaid, camo } from "./lib.js"; import { buildFigure } from "./figure.js"; import { LOOKS } from "./looks.js";
const n = +(new URLSearchParams(location.search).get("n") || 0), L = LOOKS(THREE, plaid, camo)[n], W = 1000, Hh = 1250, { rn, sc } = studio(W, Hh);
const run = async () => { if (L.ski && L.ski.bent) { const ld = new THREE.TextureLoader(), mk = u => new Promise(r => ld.load(u, t => { t.colorSpace = THREE.SRGBColorSpace; r(t); })); L.ski.map = [await mk("/bent_L.png"), await mk("/bent_R.png")]; }
  sc.add(buildFigure(L)); rn.setScissorTest(true); const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 50), view = (x, y, w, h, pos, tgt, fov) => { rn.setViewport(x, y, w, h); rn.setScissor(x, y, w, h); cam.fov = fov; cam.aspect = w / h; cam.position.set(...pos); cam.lookAt(...tgt); cam.updateProjectionMatrix(); rn.render(sc, cam); };
  view(0, 0, 640, Hh, [2.05, 1.45, 4.3], [0.02, 0.9, 0.05], 26); view(640, Hh - 430, 360, 430, [0.36, 1.74, 0.62], [0, 1.662, 0.05], 30); view(640, Hh - 860, 360, 430, [0.72, 0.42, 0.62], [0.13, 0.17, 0.03], 30);
  document.getElementById("num").textContent = String(n + 1).padStart(2, "0"); document.getElementById("name").textContent = L.name; document.getElementById("notes").innerHTML = L.notes.map(s => "<li>" + s + "</li>").join(""); window.__done = true; };
run();
