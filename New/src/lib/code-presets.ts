/** Quick 3D code presets for the Studio code drawer. */
export const CODE_PRESETS = [
  {
    name: 'Hexagonal Box',
    category: 'Hexagonal Box',
    code: `// Hexagonal Box & Lift-Off Lid
const { w, h, d, mainMaterial, innerMaterial, openBox, isOpenTop } = context;
const radius = Math.min(w, d) / 2;

// Hexagonal base body
const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, h, 6), mainMaterial);
body.position.y = h / 2;
body.castShadow = true;
product.add(body);

// Inner hollow liner
const inner = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.94, radius * 0.94, h * 0.96, 6), innerMaterial);
inner.position.y = h / 2 + 0.02;
product.add(inner);

// Hexagonal lid
if (!isOpenTop) {
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.03, radius * 1.03, Math.max(0.12, h * 0.2), 6), mainMaterial);
  lid.position.set(0, openBox ? h + 0.55 : h + 0.05, openBox ? -d * 0.4 : 0);
  lid.rotation.x = openBox ? 0.15 : 0;
  lid.castShadow = true;
  product.add(lid);
}`
  },
  {
    name: 'Slide Drawer Box',
    category: 'Slide Drawer Box',
    code: `// Slide Drawer Box with Ribbon Pull Loop
const { w, h, d, mainMaterial, innerMaterial, handleMaterial, rounded, openBox } = context;
const thick = 0.035;
const slideOffset = openBox ? w * 0.55 : 0;

// Outer Sleeve
const sleeve = new THREE.Group();
const top = rounded(w + 0.03, thick, d + 0.03, mainMaterial, 0.01);
top.position.y = h + thick / 2;
sleeve.add(top);
const btm = rounded(w + 0.03, thick, d + 0.03, mainMaterial, 0.01);
btm.position.y = -thick / 2;
sleeve.add(btm);
const front = rounded(w + 0.03, h + thick * 2, thick, mainMaterial, 0.01);
front.position.set(0, h / 2, d / 2 + thick / 2);
sleeve.add(front);
const back = rounded(w + 0.03, h + thick * 2, thick, mainMaterial, 0.01);
back.position.set(0, h / 2, -d / 2 - thick / 2);
sleeve.add(back);
product.add(sleeve);

// Inner Drawer
const drawer = new THREE.Group();
const base = rounded(w, thick, d - 0.02, innerMaterial, 0.01);
base.position.y = thick / 2;
drawer.add(base);
for (const z of [-d / 2 + thick, d / 2 - thick]) {
  const wall = rounded(w, h * 0.88, thick, innerMaterial, 0.01);
  wall.position.set(0, h * 0.44, z);
  drawer.add(wall);
}
for (const x of [-w / 2 + thick, w / 2 - thick]) {
  const wall = rounded(thick, h * 0.88, d - thick * 2, innerMaterial, 0.01);
  wall.position.set(x, h * 0.44, 0);
  drawer.add(wall);
}
const pull = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.012, 12, 24, Math.PI), handleMaterial);
pull.rotation.y = -Math.PI / 2;
pull.position.set(w / 2 + 0.04, h * 0.44, 0);
drawer.add(pull);

drawer.position.x = slideOffset;
product.add(drawer);`
  },
  {
    name: 'Window Display Box',
    category: 'Window Display Box',
    code: `// Window Display Box with Clear Acrylic Window
const { w, h, d, mainMaterial, innerMaterial, edgeMaterial, rounded, openBox, isOpenTop } = context;
const thick = 0.035;

// Base tray
const base = rounded(w, thick, d, edgeMaterial, 0.012);
base.position.y = thick / 2;
product.add(base);

for (const z of [-d / 2 + thick / 2, d / 2 - thick / 2]) {
  const side = rounded(w, h, thick, mainMaterial, 0.012);
  side.position.set(0, h / 2, z);
  product.add(side);
}
for (const x of [-w / 2 + thick / 2, w / 2 - thick / 2]) {
  const side = rounded(thick, h, d - thick * 2, mainMaterial, 0.012);
  side.position.set(x, h / 2, 0);
  product.add(side);
}

// Window Lid
if (!isOpenTop) {
  const lid = new THREE.Group();
  const lidFrame = rounded(w + 0.04, 0.03, d + 0.04, mainMaterial, 0.015);
  lid.add(lidFrame);
  const winMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, roughness: 0.05, transmission: 0.9 });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.65, d * 0.65), winMat);
  win.rotation.x = -Math.PI / 2;
  win.position.y = 0.02;
  lid.add(win);
  lid.position.set(0, openBox ? h + 0.6 : h + 0.04, openBox ? -d * 0.6 : 0);
  lid.rotation.x = openBox ? 0.2 : 0;
  product.add(lid);
}`
  },
  {
    name: '4-Divider Tea Box',
    category: 'Divider Box',
    code: `// 4-Compartment Divider Box
const { w, h, d, mainMaterial, innerMaterial, edgeMaterial, rounded, openBox, isOpenTop } = context;
const thick = 0.035;

const base = rounded(w, thick, d, edgeMaterial);
base.position.y = thick / 2;
product.add(base);

for (const z of [-d / 2 + thick / 2, d / 2 - thick / 2]) {
  const side = rounded(w, h, thick, mainMaterial, 0.014);
  side.position.set(0, h / 2, z);
  product.add(side);
}
for (const x of [-w / 2 + thick / 2, w / 2 - thick / 2]) {
  const side = rounded(thick, h, d - thick * 2, mainMaterial, 0.014);
  side.position.set(x, h / 2, 0);
  product.add(side);
}

// Dividers
const divH = h * 0.75;
const divX = rounded(0.018, divH, d - thick * 2.2, innerMaterial, 0.005);
divX.position.set(0, divH / 2 + thick, 0);
product.add(divX);

const divZ = rounded(w - thick * 2.2, divH, 0.018, innerMaterial, 0.005);
divZ.position.set(0, divH / 2 + thick, 0);
product.add(divZ);

if (!isOpenTop) {
  const lid = new THREE.Group();
  const lidMesh = rounded(w + 0.05, 0.12, d + 0.05, mainMaterial, 0.02);
  lid.add(lidMesh);
  lid.position.set(0, openBox ? h + 0.65 : h + 0.06, openBox ? -d * 0.65 : 0);
  lid.rotation.x = openBox ? 0.1 : 0;
  product.add(lid);
}`
  }
]
