// src/main.ts
import * as THREE5 from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import RAPIER from "@dimforge/rapier3d-compat";

// src/platform.ts
var DEFAULT_SAVE = {
  schemaVersion: 1,
  bestScore: 0,
  muted: false,
  lastEra: "past",
  restoredIslands: [],
  collectedFragments: []
};
var memFallback = /* @__PURE__ */ new Map();
function readLocalFallback(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return memFallback.get(key) ?? null;
  }
}
function writeLocalFallback(key, val) {
  memFallback.set(key, val);
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
  }
}
async function loadSaveData() {
  const storage = window.pillowfort?.storage;
  let raw = null;
  if (storage) {
    try {
      raw = await Promise.race([
        storage.get("chronicle_save_v1", DEFAULT_SAVE),
        new Promise((resolve) => setTimeout(() => resolve(null), 500))
      ]);
    } catch {
      raw = null;
    }
  } else {
    raw = readLocalFallback("chronicle_save_v1");
  }
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_SAVE, restoredIslands: [], collectedFragments: [] };
  }
  const obj = raw;
  return {
    schemaVersion: 1,
    bestScore: typeof obj.bestScore === "number" && Number.isFinite(obj.bestScore) ? obj.bestScore : 0,
    muted: Boolean(obj.muted),
    lastEra: obj.lastEra === "present" ? "present" : "past",
    restoredIslands: Array.isArray(obj.restoredIslands) ? obj.restoredIslands : [],
    collectedFragments: Array.isArray(obj.collectedFragments) ? obj.collectedFragments : []
  };
}
function saveProgress(data) {
  const storage = window.pillowfort?.storage;
  if (storage) {
    storage.set("chronicle_save_v1", data).catch(() => {
    });
  } else {
    writeLocalFallback("chronicle_save_v1", data);
  }
}
function registerAutoSave(getSnapshot) {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(() => ({ chronicle_save_v1: getSnapshot() }), { intervalMs: 1e4 });
  }
  return () => {
  };
}
function updateTouchControls(playing, onLook) {
  if (!playing) {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  window.pillowfort?.gamepad?.setControls({
    dpad: "wasd",
    a: { label: "\u56DE\u907F", key: "Space" },
    b: { label: "\u65AC\u308A", key: "J" },
    x: { label: "\u56DE\u8EE2", key: "K" },
    y: { label: "\u5909\u5F62", key: "E" },
    look: onLook
  });
}

// src/audio.ts
var SFX_FILES = [
  "slash1",
  "slash2",
  "slash3",
  "spin",
  "dodge",
  "hit",
  "hurt",
  "rune_shift",
  "time_shift",
  "fragment_get",
  "restore_chime",
  "ui_click"
];
var SoundManager = class {
  ctx = null;
  sfxBuffers = /* @__PURE__ */ new Map();
  bgmEl = null;
  unlocked = false;
  muted = false;
  loadingStarted = false;
  constructor(initialMuted = false) {
    this.muted = initialMuted;
  }
  isMuted() {
    return this.muted;
  }
  setMuted(muted) {
    this.muted = muted;
    if (this.bgmEl) {
      this.bgmEl.muted = muted;
    }
  }
  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx && !this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
      });
    }
    if (!this.loadingStarted) {
      this.loadingStarted = true;
      this.preloadSfx();
      this.startBgm();
    } else if (this.bgmEl && this.bgmEl.paused) {
      this.bgmEl.play().catch(() => {
      });
    }
  }
  async preloadSfx() {
    if (!this.ctx) return;
    await Promise.all(
      SFX_FILES.map(async (id) => {
        try {
          const res = await fetch(`assets/audio/${id}.wav`);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          if (!this.ctx) return;
          const buf = await this.ctx.decodeAudioData(arr);
          this.sfxBuffers.set(id, buf);
        } catch {
        }
      })
    );
  }
  startBgm() {
    try {
      const audio = new Audio("assets/audio/bgm_adventure.mp3");
      audio.loop = true;
      audio.volume = 0.28;
      audio.muted = this.muted;
      this.bgmEl = audio;
      audio.play().catch(() => {
      });
    } catch {
    }
  }
  play(id, volume = 0.55, pitchJitter = 0.06) {
    if (this.muted || !this.ctx) return;
    const buf = this.sfxBuffers.get(id);
    if (!buf) return;
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
      });
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;
    const gain = this.ctx.createGain();
    gain.gain.value = volume;
    src.connect(gain);
    gain.connect(this.ctx.destination);
    src.start();
  }
};

// src/vfx.ts
import * as THREE from "three";
var VfxManager = class {
  scene;
  fxLayer;
  effects = [];
  particles = [];
  popups = [];
  sharedSphereGeo = new THREE.SphereGeometry(0.11, 8, 6);
  sharedRingGeo = new THREE.RingGeometry(0.55, 1, 32);
  constructor(scene, fxLayer) {
    this.scene = scene;
    this.fxLayer = fxLayer;
  }
  spawnSlashArc(pos, yaw, comboStep) {
    const color = comboStep === 3 ? 16769126 : 5760767;
    const radius = comboStep === 3 ? 2.5 : 2;
    const arc = new THREE.RingGeometry(radius * 0.55, radius, 24, 1, -Math.PI * 0.45, Math.PI * 0.9);
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const mesh = new THREE.Mesh(arc, mat);
    mesh.position.set(pos.x, pos.y + 0.95, pos.z);
    mesh.rotation.order = "YXZ";
    mesh.rotation.y = yaw - Math.PI / 2;
    mesh.rotation.x = Math.PI / 2 + (comboStep === 1 ? 0.22 : comboStep === 2 ? -0.25 : 0.05);
    mesh.rotation.z = comboStep === 2 ? Math.PI * 0.15 : 0;
    this.scene.add(mesh);
    this.effects.push({
      mesh,
      life: 0.22,
      maxLife: 0.22,
      update: (t) => {
        const s = 0.85 + t * 0.45;
        mesh.scale.set(s, s, s);
        mesh.rotation.z += 0.12;
        mat.opacity = (1 - t) * 0.92;
      }
    });
  }
  spawnSpinWave(pos) {
    const mat = new THREE.MeshBasicMaterial({
      color: 7271423,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const mesh = new THREE.Mesh(this.sharedRingGeo.clone(), mat);
    mesh.position.set(pos.x, pos.y + 0.7, pos.z);
    mesh.rotation.x = -Math.PI / 2;
    mesh.scale.setScalar(1.1);
    this.scene.add(mesh);
    const mat2 = new THREE.MeshBasicMaterial({
      color: 16769126,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const mesh2 = new THREE.Mesh(this.sharedRingGeo.clone(), mat2);
    mesh2.position.set(pos.x, pos.y + 1.05, pos.z);
    mesh2.rotation.x = -Math.PI / 2;
    mesh2.scale.setScalar(0.8);
    this.scene.add(mesh2);
    this.effects.push({
      mesh,
      life: 0.42,
      maxLife: 0.42,
      update: (t) => {
        const s = 1 + t * 3.2;
        mesh.scale.set(s, s, s);
        mesh.rotation.z += 0.25;
        mat.opacity = (1 - t) * 0.9;
      }
    });
    this.effects.push({
      mesh: mesh2,
      life: 0.36,
      maxLife: 0.36,
      update: (t) => {
        const s = 0.8 + t * 2.8;
        mesh2.scale.set(s, s, s);
        mesh2.rotation.z -= 0.3;
        mat2.opacity = (1 - t) * 0.85;
      }
    });
  }
  spawnPulseRing(pos, color = 5760767, maxScale = 4.2, dur = 0.55) {
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const mesh = new THREE.Mesh(this.sharedRingGeo.clone(), mat);
    mesh.position.set(pos.x, pos.y + 0.18, pos.z);
    mesh.rotation.x = -Math.PI / 2;
    this.scene.add(mesh);
    this.effects.push({
      mesh,
      life: dur,
      maxLife: dur,
      update: (t) => {
        const s = 0.4 + t * maxScale;
        mesh.scale.set(s, s, s);
        mat.opacity = (1 - t) * 0.92;
      }
    });
  }
  spawnBurst(pos, color = 5760767, count = 10, speed = 5) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.95
      });
      const mesh = new THREE.Mesh(this.sharedSphereGeo, mat);
      mesh.position.copy(pos);
      const a = Math.random() * Math.PI * 2;
      const up = 1.5 + Math.random() * speed * 0.7;
      const spd = (0.4 + Math.random() * 0.8) * speed;
      const vel = new THREE.Vector3(Math.cos(a) * spd, up, Math.sin(a) * spd);
      this.scene.add(mesh);
      this.particles.push({ mesh, vel, life: 0.48, maxLife: 0.48 });
    }
  }
  spawnDamagePopup(worldPos, text, color = "#ffe588") {
    const el = document.createElement("div");
    el.className = "dmg-pop";
    el.textContent = text;
    el.style.color = color;
    this.fxLayer.appendChild(el);
    this.popups.push({
      el,
      worldPos: worldPos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, 1.5, (Math.random() - 0.5) * 0.5)),
      life: 0.75,
      maxLife: 0.75
    });
  }
  update(dt, camera, width, height) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        this.scene.remove(fx.mesh);
        fx.mesh.geometry.dispose();
        fx.mesh.material.dispose();
        this.effects.splice(i, 1);
      } else {
        const t = 1 - fx.life / fx.maxLife;
        fx.update(t, dt);
      }
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
      } else {
        p.vel.y -= 12 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        const ratio = p.life / p.maxLife;
        p.mesh.scale.setScalar(ratio);
        p.mesh.material.opacity = ratio;
      }
    }
    const projected = new THREE.Vector3();
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.life -= dt;
      if (pop.life <= 0) {
        pop.el.remove();
        this.popups.splice(i, 1);
        continue;
      }
      pop.worldPos.y += dt * 1.3;
      projected.copy(pop.worldPos).project(camera);
      if (projected.z > 1) {
        pop.el.style.display = "none";
      } else {
        pop.el.style.display = "block";
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        pop.el.style.left = `${x}px`;
        pop.el.style.top = `${y}px`;
        pop.el.style.opacity = String(Math.min(1, pop.life / pop.maxLife * 1.6));
      }
    }
  }
  clearPopups() {
    for (const p of this.popups) p.el.remove();
    this.popups = [];
    for (const el of this.enemyBars.values()) el.remove();
    this.enemyBars.clear();
  }
  enemyBars = /* @__PURE__ */ new Map();
  syncEnemyBars(enemies, camera, width, height) {
    const projected = new THREE.Vector3();
    for (const e of enemies) {
      const show = e.state !== "dead" && e.group.visible && (e.hp < e.maxHp || e.kind === "boss");
      let el = this.enemyBars.get(e.id);
      if (!show) {
        if (el) el.style.display = "none";
        continue;
      }
      if (!el) {
        el = document.createElement("div");
        el.className = "enemy-hp-wrap";
        el.innerHTML = `<div class="enemy-hp-name">${e.nameJa}</div><div class="enemy-hp-track"><div class="enemy-hp-fill"></div></div>`;
        this.fxLayer.appendChild(el);
        this.enemyBars.set(e.id, el);
      }
      const headH = e.kind === "boss" ? 3.5 : e.kind === "golem" ? 2.6 : 1.5;
      projected.set(e.pos.x, e.pos.y + headH, e.pos.z).project(camera);
      if (projected.z > 1 || projected.z < -1) {
        el.style.display = "none";
      } else {
        el.style.display = "flex";
        el.style.left = `${(projected.x * 0.5 + 0.5) * width}px`;
        el.style.top = `${(-projected.y * 0.5 + 0.5) * height}px`;
        const fill = el.querySelector(".enemy-hp-fill");
        if (fill) fill.style.width = `${Math.max(0, e.hp / e.maxHp * 100)}%`;
      }
    }
  }
};

// src/world.ts
import * as THREE2 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var ISLAND_DEFS = [
  { id: "sanctuary", nameJa: "\u59CB\u307E\u308A\u306E\u8056\u57DF", center: new THREE2.Vector3(0, 0, 0), radius: 11.5, floorY: 0 },
  { id: "windmill", nameJa: "\u98A8\u8ECA\u306E\u907A\u8DE1\u5CF6", center: new THREE2.Vector3(27, 0.5, -2), radius: 11, floorY: 0.5 },
  { id: "skygarden", nameJa: "\u661F\u898B\u306E\u7A7A\u4E2D\u5EAD\u5712", center: new THREE2.Vector3(-28, 1.2, -2), radius: 11.5, floorY: 1.2 }
];
function normalizeModel(raw, targetHeight) {
  const wrapper = new THREE2.Group();
  const clone = raw.clone(true);
  clone.traverse((obj) => {
    if (obj.isMesh) {
      const m = obj;
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
  wrapper.add(clone);
  const box = new THREE2.Box3().setFromObject(wrapper);
  const size = new THREE2.Vector3();
  box.getSize(size);
  if (size.y > 1e-3) {
    const s = targetHeight / size.y;
    clone.scale.multiplyScalar(s);
  }
  const box2 = new THREE2.Box3().setFromObject(wrapper);
  clone.position.y -= box2.min.y;
  return wrapper;
}
async function loadAllAssets() {
  const gltfLoader = new GLTFLoader();
  const texLoader = new THREE2.TextureLoader();
  const loadTex = async (path, isColor, repeat = 3) => {
    const t = await texLoader.loadAsync(path);
    t.wrapS = THREE2.RepeatWrapping;
    t.wrapT = THREE2.RepeatWrapping;
    t.repeat.set(repeat, repeat);
    if (isColor) {
      t.colorSpace = THREE2.SRGBColorSpace;
    }
    return t;
  };
  const [
    heroGltf,
    golemGltf,
    beetleGltf,
    wispGltf,
    shrineGltf,
    tabletGltf,
    windmillGltf,
    grassColor,
    grassNormal,
    grassRough,
    ruinColor,
    ruinNormal,
    ruinRough,
    runeColor,
    runeNormal,
    runeRough,
    cliffColor,
    woodColor
  ] = await Promise.all([
    gltfLoader.loadAsync("assets/models/hero.glb"),
    gltfLoader.loadAsync("assets/models/golem.glb"),
    gltfLoader.loadAsync("assets/models/beetle.glb"),
    gltfLoader.loadAsync("assets/models/wisp.glb"),
    gltfLoader.loadAsync("assets/models/shrine.glb"),
    gltfLoader.loadAsync("assets/models/tablet.glb"),
    gltfLoader.loadAsync("assets/models/windmill.glb"),
    loadTex("assets/textures/grass_present.png", true, 4),
    loadTex("assets/textures/grass_present_normal.png", false, 4),
    loadTex("assets/textures/grass_present_roughness.png", false, 4),
    loadTex("assets/textures/ruin_stone.png", true, 4),
    loadTex("assets/textures/ruin_stone_normal.png", false, 4),
    loadTex("assets/textures/ruin_stone_roughness.png", false, 4),
    loadTex("assets/textures/rune_pillar.png", true, 1),
    loadTex("assets/textures/rune_pillar_normal.png", false, 1),
    loadTex("assets/textures/rune_pillar_roughness.png", false, 1),
    loadTex("assets/textures/cliff_rock.png", true, 3),
    loadTex("assets/textures/storybook_wood.png", true, 2)
  ]);
  return {
    models: {
      hero: heroGltf.scene,
      golem: golemGltf.scene,
      beetle: beetleGltf.scene,
      wisp: wispGltf.scene,
      shrine: shrineGltf.scene,
      tablet: tabletGltf.scene,
      windmill: windmillGltf.scene
    },
    textures: {
      grassColor,
      grassNormal,
      grassRough,
      ruinColor,
      ruinNormal,
      ruinRough,
      runeColor,
      runeNormal,
      runeRough,
      cliffColor,
      woodColor
    }
  };
}
var GameWorld = class {
  scene;
  rapier;
  physicsWorld;
  models;
  textures;
  hemiLight;
  dirLight;
  pillars = [];
  crumbleTiles = [];
  shrines = [];
  fragments = [];
  pastTopMat;
  presentTopMat;
  cliffMat;
  woodMat;
  runeMat;
  islandTopMeshes = [];
  presentOnlyObjects = [];
  pastOnlyObjects = [];
  presentFoliage = [];
  windmillBlades = null;
  cloudPuffs = [];
  dustMotes;
  eraBlend = 0;
  // 0 = past, 1 = present
  targetEra = "past";
  constructor(scene, rapier, physicsWorld, models, textures) {
    this.scene = scene;
    this.rapier = rapier;
    this.physicsWorld = physicsWorld;
    this.models = models;
    this.textures = textures;
    this.initMaterials();
    this.initLightingAndSky();
    this.buildArchipelago();
  }
  initMaterials() {
    this.pastTopMat = new THREE2.MeshStandardMaterial({
      map: this.textures.ruinColor,
      normalMap: this.textures.ruinNormal,
      normalScale: new THREE2.Vector2(0.35, 0.35),
      roughness: 0.86,
      metalness: 0.04,
      color: new THREE2.Color(15721166)
    });
    this.presentTopMat = new THREE2.MeshStandardMaterial({
      map: this.textures.grassColor,
      normalMap: this.textures.grassNormal,
      normalScale: new THREE2.Vector2(0.28, 0.28),
      roughness: 0.84,
      metalness: 0.02,
      color: new THREE2.Color(16252904)
    });
    this.cliffMat = new THREE2.MeshStandardMaterial({
      map: this.textures.cliffColor,
      roughness: 0.92,
      metalness: 0.03,
      color: new THREE2.Color(15125688)
    });
    this.woodMat = new THREE2.MeshStandardMaterial({
      map: this.textures.woodColor,
      roughness: 0.72,
      metalness: 0.08
    });
    this.runeMat = new THREE2.MeshStandardMaterial({
      map: this.textures.runeColor,
      normalMap: this.textures.runeNormal,
      roughnessMap: this.textures.runeRough,
      roughness: 0.55,
      metalness: 0.2,
      emissive: new THREE2.Color(1272442),
      emissiveIntensity: 0.5
    });
  }
  initLightingAndSky() {
    this.scene.background = new THREE2.Color(14261106);
    this.scene.fog = new THREE2.FogExp2(14261106, 82e-4);
    this.hemiLight = new THREE2.HemisphereLight(16768952, 6047592, 1.55);
    this.scene.add(this.hemiLight);
    this.dirLight = new THREE2.DirectionalLight(16770237, 2.8);
    this.dirLight.position.set(22, 34, 18);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(2048, 2048);
    this.dirLight.shadow.camera.near = 2;
    this.dirLight.shadow.camera.far = 110;
    const d = 32;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -5e-4;
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);
  }
  addStaticBox(pos, size, mat) {
    const geo = new THREE2.BoxGeometry(size.x, size.y, size.z);
    const mesh = new THREE2.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    const rb = this.physicsWorld.createRigidBody(
      this.rapier.RigidBodyDesc.fixed().setTranslation(pos.x, pos.y, pos.z)
    );
    const colDesc = this.rapier.ColliderDesc.cuboid(size.x * 0.5, size.y * 0.5, size.z * 0.5);
    const collider = this.physicsWorld.createCollider(colDesc, rb);
    return { mesh, collider };
  }
  addIslandPlatform(x, y, z, radius, thickness = 3.2, isMain = true) {
    const topH = 0.6;
    const topGeo = new THREE2.CylinderGeometry(radius, radius * 0.98, topH, 32);
    const posAttr = topGeo.attributes.position;
    const uvAttr = topGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      if (vy > 0) {
        uvAttr.setXY(i, vx * 0.08 + 0.5, vz * 0.08 + 0.5);
      } else {
        uvAttr.setXY(i, vx * 0.08 + 0.5, vy * 0.25 + 0.5);
      }
    }
    uvAttr.needsUpdate = true;
    const topMesh = new THREE2.Mesh(topGeo, this.pastTopMat);
    topMesh.position.set(x, y - topH * 0.5, z);
    topMesh.receiveShadow = true;
    topMesh.castShadow = true;
    this.scene.add(topMesh);
    this.islandTopMeshes.push(topMesh);
    const underGeo = new THREE2.ConeGeometry(radius * 0.94, thickness * 2.2, 16);
    const underMesh = new THREE2.Mesh(underGeo, this.cliffMat);
    underMesh.rotation.x = Math.PI;
    underMesh.position.set(x, y - topH - thickness * 1.1, z);
    underMesh.receiveShadow = true;
    underMesh.castShadow = true;
    this.scene.add(underMesh);
    const rb = this.physicsWorld.createRigidBody(
      this.rapier.RigidBodyDesc.fixed().setTranslation(x, y - topH * 0.5, z)
    );
    const col = this.rapier.ColliderDesc.cylinder(topH * 0.5, radius);
    this.physicsWorld.createCollider(col, rb);
    if (isMain) {
      this.addFoliageCluster(x, y, z, radius);
    }
  }
  addFoliageCluster(cx, cy, cz, radius) {
    const trunkMat = new THREE2.MeshStandardMaterial({ color: 7029286, roughness: 0.85 });
    const leafMatPresent = new THREE2.MeshStandardMaterial({ color: 5023323, roughness: 0.75 });
    const blossomMat = new THREE2.MeshStandardMaterial({ color: 16765286, roughness: 0.6 });
    for (let i = 0; i < 6; i++) {
      const ang = i / 6 * Math.PI * 2 + 0.45;
      if (Math.abs(Math.sin(ang)) < 0.35 || Math.abs(Math.cos(ang)) < 0.35) continue;
      const dist = radius * 0.78;
      const tx = cx + Math.cos(ang) * dist;
      const tz = cz + Math.sin(ang) * dist;
      const treeGroup = new THREE2.Group();
      treeGroup.position.set(tx, cy, tz);
      const trunk = new THREE2.Mesh(new THREE2.CylinderGeometry(0.18, 0.28, 1.4, 8), trunkMat);
      trunk.position.y = 0.7;
      trunk.castShadow = true;
      treeGroup.add(trunk);
      const canopy1 = new THREE2.Mesh(new THREE2.SphereGeometry(0.95, 12, 10), leafMatPresent);
      canopy1.position.y = 1.85;
      canopy1.castShadow = true;
      treeGroup.add(canopy1);
      const canopy2 = new THREE2.Mesh(new THREE2.SphereGeometry(0.65, 10, 8), leafMatPresent);
      canopy2.position.set(0.42, 2.1, 0.25);
      canopy2.castShadow = true;
      treeGroup.add(canopy2);
      const flower = new THREE2.Mesh(new THREE2.SphereGeometry(0.16, 8, 6), blossomMat);
      flower.position.set(-0.35, 1.5, 0.45);
      treeGroup.add(flower);
      this.scene.add(treeGroup);
      this.presentFoliage.push(treeGroup);
    }
  }
  addRunePillar(id, island, label, basePos, raisedOffset, size, initiallyRaised = false) {
    const group = new THREE2.Group();
    const prog = initiallyRaised ? 1 : 0;
    const curPos = basePos.clone().addScaledVector(raisedOffset, prog);
    group.position.copy(curPos);
    const mesh = new THREE2.Mesh(new THREE2.BoxGeometry(size.x, size.y, size.z), this.runeMat.clone());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    const ringGeo = new THREE2.RingGeometry(Math.min(size.x, size.z) * 0.28, Math.min(size.x, size.z) * 0.42, 24);
    const ringMat = new THREE2.MeshBasicMaterial({
      color: 5760767,
      side: THREE2.DoubleSide,
      transparent: true,
      opacity: 0.85
    });
    const ringMesh = new THREE2.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = size.y * 0.5 + 0.03;
    group.add(ringMesh);
    this.scene.add(group);
    const rb = this.physicsWorld.createRigidBody(
      this.rapier.RigidBodyDesc.kinematicPositionBased().setTranslation(curPos.x, curPos.y, curPos.z)
    );
    const collider = this.physicsWorld.createCollider(
      this.rapier.ColliderDesc.cuboid(size.x * 0.5, size.y * 0.5, size.z * 0.5),
      rb
    );
    this.pillars.push({
      id,
      island,
      label,
      group,
      ringMesh,
      body: rb,
      collider,
      basePos,
      raisedOffset,
      halfExtents: size.clone().multiplyScalar(0.5),
      isActivated: initiallyRaised,
      progress: prog
    });
  }
  addCrumbleTile(id, pos, size) {
    const mat = new THREE2.MeshStandardMaterial({
      map: this.textures.ruinColor,
      roughness: 0.85,
      color: new THREE2.Color(13802610)
    });
    const mesh = new THREE2.Mesh(new THREE2.BoxGeometry(size.x, size.y, size.z), mat);
    mesh.position.copy(pos);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    const crackMat = new THREE2.MeshBasicMaterial({
      color: 16743214,
      transparent: true,
      opacity: 0.45,
      side: THREE2.DoubleSide
    });
    const crackMesh = new THREE2.Mesh(new THREE2.PlaneGeometry(size.x * 0.88, size.z * 0.88), crackMat);
    crackMesh.rotation.x = -Math.PI / 2;
    crackMesh.position.set(pos.x, pos.y + size.y * 0.5 + 0.025, pos.z);
    this.scene.add(crackMesh);
    const rb = this.physicsWorld.createRigidBody(
      this.rapier.RigidBodyDesc.fixed().setTranslation(pos.x, pos.y, pos.z)
    );
    const collider = this.physicsWorld.createCollider(
      this.rapier.ColliderDesc.cuboid(size.x * 0.5, size.y * 0.5, size.z * 0.5),
      rb
    );
    this.crumbleTiles.push({
      id,
      mesh,
      crackMesh,
      collider,
      basePos: pos.clone(),
      halfExtents: size.clone().multiplyScalar(0.5),
      state: "solid",
      timer: 0
    });
    this.pastOnlyObjects.push({ mesh });
    this.pastOnlyObjects.push({ mesh: crackMesh, collider });
  }
  addPresentBridge(pos, size) {
    const mat = new THREE2.MeshStandardMaterial({
      map: this.textures.woodColor,
      roughness: 0.6,
      emissive: new THREE2.Color(2056043),
      emissiveIntensity: 0.35
    });
    const { mesh, collider } = this.addStaticBox(pos, size, mat);
    const railMat = new THREE2.MeshBasicMaterial({ color: 16769149, transparent: true, opacity: 0.8 });
    const railL = new THREE2.Mesh(new THREE2.BoxGeometry(size.x, 0.12, 0.12), railMat);
    railL.position.set(0, size.y * 0.5 + 0.18, size.z * 0.45);
    const railR = railL.clone();
    railR.position.z = -size.z * 0.45;
    mesh.add(railL, railR);
    this.presentOnlyObjects.push({ mesh, collider });
  }
  addShrine(id, nameJa, pos) {
    const group = normalizeModel(this.models.shrine, 3.2);
    group.position.copy(pos);
    this.scene.add(group);
    const beaconGeo = new THREE2.CylinderGeometry(0.18, 0.38, 7.2, 16, 1, true);
    const beaconMat = new THREE2.MeshBasicMaterial({
      color: 5760767,
      transparent: true,
      opacity: 0.14,
      side: THREE2.DoubleSide,
      depthWrite: false,
      blending: THREE2.AdditiveBlending
    });
    const beaconMesh = new THREE2.Mesh(beaconGeo, beaconMat);
    beaconMesh.position.set(0, 6.2, 0);
    group.add(beaconMesh);
    this.shrines.push({
      id,
      nameJa,
      pos: pos.clone(),
      restored: false,
      group,
      beaconMesh
    });
  }
  addFragment(id, island, nameJa, pos, eraVisibility = "both") {
    const group = normalizeModel(this.models.tablet, 1.15);
    group.position.copy(pos);
    this.scene.add(group);
    const auraGeo = new THREE2.RingGeometry(0.45, 0.72, 24);
    const auraMat = new THREE2.MeshBasicMaterial({
      color: eraVisibility === "present" ? 16769126 : 5760767,
      side: THREE2.DoubleSide,
      transparent: true,
      opacity: 0.75
    });
    const auraMesh = new THREE2.Mesh(auraGeo, auraMat);
    auraMesh.rotation.x = -Math.PI / 2;
    auraMesh.position.y = 0.05;
    group.add(auraMesh);
    this.fragments.push({
      id,
      island,
      nameJa,
      pos: pos.clone(),
      eraVisibility,
      collected: false,
      group,
      auraMesh
    });
  }
  buildArchipelago() {
    this.addIslandPlatform(0, 0, 0, 11.5, 3.6, true);
    this.addShrine("sanctuary", "\u59CB\u307E\u308A\u306E\u6642\u306E\u796D\u58C7", new THREE2.Vector3(0, 0, -2.5));
    this.addRunePillar(
      "pillar_sanctuary_north",
      "sanctuary",
      "\u5317\u306E\u53E4\u4EE3\u6A4B",
      new THREE2.Vector3(0, -1.9, -13.2),
      new THREE2.Vector3(0, 2, 0),
      new THREE2.Vector3(3.6, 0.8, 4.4),
      false
    );
    this.addIslandPlatform(0, 0.4, -20, 4.8, 2.2, false);
    this.addFragment(1, "sanctuary", "\u59CB\u307E\u308A\u306E\u77F3\u7248", new THREE2.Vector3(0, 0.4, -20.5), "both");
    this.addRunePillar(
      "pillar_east_bridge",
      "sanctuary",
      "\u6771\u306E\u30EB\u30FC\u30F3\u6A4B",
      new THREE2.Vector3(12.8, -1.8, -1.5),
      new THREE2.Vector3(0, 1.9, 0),
      new THREE2.Vector3(3.4, 0.8, 3.2),
      false
    );
    this.addCrumbleTile("crumble_e1", new THREE2.Vector3(15.4, 0.15, -1.5), new THREE2.Vector3(2.2, 0.5, 2.6));
    this.addCrumbleTile("crumble_e2", new THREE2.Vector3(17.8, 0.3, -1.5), new THREE2.Vector3(2.2, 0.5, 2.6));
    this.addPresentBridge(new THREE2.Vector3(16.5, 0.25, -1.5), new THREE2.Vector3(5.2, 0.45, 3));
    this.addIslandPlatform(27, 0.5, -2, 11, 3.8, true);
    const mill = normalizeModel(this.models.windmill, 8.2);
    mill.position.set(32.5, 0.5, -5.5);
    mill.rotation.y = -0.5;
    this.scene.add(mill);
    this.windmillBlades = mill.getObjectByName("Pivot_Blades") ?? null;
    this.addRunePillar(
      "pillar_mill_1",
      "windmill",
      "\u98A8\u8ECA\u306E\u77F3\u6BB5\u30FB\u58F1",
      new THREE2.Vector3(23.2, -0.8, -9.8),
      new THREE2.Vector3(0, 1.85, 0),
      new THREE2.Vector3(3, 2.4, 3),
      false
    );
    this.addRunePillar(
      "pillar_mill_2",
      "windmill",
      "\u98A8\u8ECA\u306E\u77F3\u6BB5\u30FB\u5F10",
      new THREE2.Vector3(26.2, 0.2, -12.6),
      new THREE2.Vector3(0, 2, 0),
      new THREE2.Vector3(3, 2.6, 3),
      false
    );
    this.addIslandPlatform(30.5, 3.1, -14.2, 4.6, 2.4, false);
    this.addShrine("windmill", "\u98A8\u8ECA\u5CF6\u306E\u796D\u58C7", new THREE2.Vector3(31.5, 3.1, -15.5));
    this.addFragment(2, "windmill", "\u98A8\u8A60\u307F\u306E\u77F3\u7248", new THREE2.Vector3(29, 3.1, -13.5), "both");
    this.addPresentBridge(new THREE2.Vector3(27, 0.5, 10.8), new THREE2.Vector3(3.2, 0.45, 5.2));
    this.addIslandPlatform(27, 0.6, 17, 4.4, 2.2, false);
    this.addFragment(3, "windmill", "\u82BD\u5439\u304D\u306E\u77F3\u7248", new THREE2.Vector3(27, 0.6, 17.5), "both");
    this.addRunePillar(
      "pillar_west_bridge",
      "sanctuary",
      "\u897F\u306E\u30EB\u30FC\u30F3\u6A4B",
      new THREE2.Vector3(-12.8, -1.7, -1.5),
      new THREE2.Vector3(0, 2, 0),
      new THREE2.Vector3(3.4, 0.8, 3.2),
      false
    );
    this.addCrumbleTile("crumble_w1", new THREE2.Vector3(-15.5, 0.65, -1.5), new THREE2.Vector3(2.3, 0.5, 2.6));
    this.addCrumbleTile("crumble_w2", new THREE2.Vector3(-18, 0.9, -1.5), new THREE2.Vector3(2.3, 0.5, 2.6));
    this.addPresentBridge(new THREE2.Vector3(-16.8, 0.85, -1.5), new THREE2.Vector3(5.4, 0.45, 3));
    this.addIslandPlatform(-28, 1.2, -2, 11.5, 4, true);
    this.addRunePillar(
      "pillar_sky_north",
      "skygarden",
      "\u661F\u898B\u306E\u6A4B\u67F1",
      new THREE2.Vector3(-28, -1.2, -14.2),
      new THREE2.Vector3(0, 2.5, 0),
      new THREE2.Vector3(3.4, 1.2, 3.8),
      false
    );
    this.addIslandPlatform(-28, 1.6, -20.5, 4.4, 2.2, false);
    this.addFragment(4, "skygarden", "\u661F\u5C51\u306E\u77F3\u7248", new THREE2.Vector3(-28, 1.6, -20.8), "both");
    this.addStaticBox(new THREE2.Vector3(-39.5, 1.2, -2), new THREE2.Vector3(4, 0.5, 3.4), this.runeMat);
    this.addIslandPlatform(-45.5, 1.6, -2, 5.2, 2.6, false);
    this.addShrine("skygarden", "\u661F\u898B\u306E\u5927\u796D\u58C7", new THREE2.Vector3(-46.8, 1.6, -2));
    this.addFragment(5, "skygarden", "\u60A0\u4E45\u306E\u77F3\u7248", new THREE2.Vector3(-44, 1.6, -2), "both");
    const cloudMat = new THREE2.MeshStandardMaterial({
      color: 16775146,
      roughness: 0.95,
      metalness: 0
    });
    const cloudGeo = new THREE2.SphereGeometry(1, 12, 10);
    for (let i = 0; i < 22; i++) {
      const cg = new THREE2.Group();
      const ang = i / 22 * Math.PI * 2;
      const dist = 28 + i % 4 * 14;
      const basePos = new THREE2.Vector3(Math.cos(ang) * dist, -6 - i % 3 * 3.5, Math.sin(ang) * dist * 0.8);
      cg.position.copy(basePos);
      for (let p = 0; p < 3; p++) {
        const puff = new THREE2.Mesh(cloudGeo, cloudMat);
        puff.position.set((p - 1) * 2.1, p === 1 ? 0.55 : 0, p % 2 * 0.6);
        puff.scale.set(2.4 + (p === 1 ? 0.8 : 0), 1.3, 1.9);
        cg.add(puff);
      }
      this.scene.add(cg);
      this.cloudPuffs.push({ mesh: cg, basePos, speed: 0.25 + i % 3 * 0.1, phase: i * 1.1 });
    }
    const moteCount = 160;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 95;
      motePos[i * 3 + 1] = 0.5 + Math.random() * 11;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 48;
    }
    const moteGeo = new THREE2.BufferGeometry();
    moteGeo.setAttribute("position", new THREE2.BufferAttribute(motePos, 3));
    const moteMat = new THREE2.PointsMaterial({
      color: 16771235,
      size: 0.22,
      transparent: true,
      opacity: 0.72
    });
    this.dustMotes = new THREE2.Points(moteGeo, moteMat);
    this.scene.add(this.dustMotes);
    this.applyEraVisibility(this.targetEra);
  }
  setEra(era) {
    this.targetEra = era;
    this.applyEraVisibility(era);
  }
  applyEraVisibility(era) {
    const isPresent = era === "present";
    for (const m of this.islandTopMeshes) {
      m.material = isPresent ? this.presentTopMat : this.pastTopMat;
    }
    for (const f of this.presentFoliage) {
      f.visible = isPresent;
    }
    for (const item of this.presentOnlyObjects) {
      item.mesh.visible = isPresent;
      if (item.collider) item.collider.setEnabled(isPresent);
    }
    for (const item of this.pastOnlyObjects) {
      item.mesh.visible = !isPresent;
      if (item.collider) item.collider.setEnabled(!isPresent);
    }
    for (const frag of this.fragments) {
      if (frag.collected) {
        frag.group.visible = false;
      } else if (frag.eraVisibility === "both") {
        frag.group.visible = true;
      } else {
        frag.group.visible = frag.eraVisibility === era;
      }
    }
  }
  getIslandAt(pos) {
    let best = "sanctuary";
    let bestDist = Infinity;
    for (const def of ISLAND_DEFS) {
      const d = Math.hypot(pos.x - def.center.x, pos.z - def.center.z);
      if (d < bestDist) {
        bestDist = d;
        best = def.id;
      }
    }
    return best;
  }
  update(dt, elapsed, playerPos) {
    const goal = this.targetEra === "present" ? 1 : 0;
    this.eraBlend += (goal - this.eraBlend) * Math.min(1, dt * 4.5);
    const pastSky = new THREE2.Color(13207659);
    const presentSky = new THREE2.Color(8965362);
    const sky = pastSky.lerp(presentSky, this.eraBlend);
    this.scene.background.copy(sky);
    this.scene.fog.color.copy(sky);
    const pastSun = new THREE2.Color(16760456);
    const presentSun = new THREE2.Color(16774356);
    this.dirLight.color.copy(pastSun).lerp(presentSun, this.eraBlend);
    this.dirLight.intensity = 2.4 + this.eraBlend * 0.85;
    const pastHemiSky = new THREE2.Color(15906193);
    const presentHemiSky = new THREE2.Color(13824255);
    this.hemiLight.color.copy(pastHemiSky).lerp(presentHemiSky, this.eraBlend);
    this.hemiLight.intensity = 1.45 + this.eraBlend * 0.4;
    this.dirLight.position.set(playerPos.x + 22, 34, playerPos.z + 18);
    this.dirLight.target.position.set(playerPos.x, 0, playerPos.z);
    this.dirLight.target.updateMatrixWorld();
    for (const p of this.pillars) {
      const target = p.isActivated ? 1 : 0;
      if (Math.abs(p.progress - target) > 1e-3) {
        const dir = target > p.progress ? 1 : -1;
        p.progress = THREE2.MathUtils.clamp(p.progress + dir * dt * 1.9, 0, 1);
        const eased = p.progress * p.progress * (3 - 2 * p.progress);
        const pos = p.basePos.clone().addScaledVector(p.raisedOffset, eased);
        p.group.position.copy(pos);
        p.body.setNextKinematicTranslation({ x: pos.x, y: pos.y, z: pos.z });
      }
      p.ringMesh.rotation.z = elapsed * (p.isActivated ? 1.4 : 0.45);
      const rMat = p.ringMesh.material;
      rMat.color.setHex(p.isActivated ? 16769126 : 5760767);
    }
    if (this.targetEra === "past") {
      for (const tile of this.crumbleTiles) {
        if (tile.state === "solid") {
          const onTile = Math.abs(playerPos.x - tile.basePos.x) < tile.halfExtents.x + 0.35 && Math.abs(playerPos.z - tile.basePos.z) < tile.halfExtents.z + 0.35 && Math.abs(playerPos.y - (tile.basePos.y + tile.halfExtents.y)) < 0.85;
          if (onTile) {
            tile.state = "shaking";
            tile.timer = 0.9;
          }
        } else if (tile.state === "shaking") {
          tile.timer -= dt;
          tile.mesh.position.x = tile.basePos.x + Math.sin(elapsed * 48) * 0.08;
          tile.mesh.position.z = tile.basePos.z + Math.cos(elapsed * 42) * 0.08;
          tile.crackMesh.material.opacity = 0.9;
          if (tile.timer <= 0) {
            tile.state = "fallen";
            tile.timer = 3.2;
            tile.collider.setEnabled(false);
          }
        } else if (tile.state === "fallen") {
          tile.timer -= dt;
          tile.mesh.position.y -= dt * 9;
          tile.crackMesh.visible = false;
          if (tile.timer <= 0) {
            tile.state = "solid";
            tile.mesh.position.copy(tile.basePos);
            tile.crackMesh.visible = true;
            tile.crackMesh.material.opacity = 0.45;
            tile.collider.setEnabled(true);
          }
        }
      }
    }
    for (const s of this.shrines) {
      const outer = s.group.getObjectByName("Pivot_RingOuter");
      const inner = s.group.getObjectByName("Pivot_RingInner");
      const crys = s.group.getObjectByName("Pivot_Crystal");
      const spd = s.restored ? 1.8 : 0.7;
      if (outer) outer.rotation.y = elapsed * spd;
      if (inner) inner.rotation.x = elapsed * spd * 1.3;
      if (crys) {
        crys.rotation.y = -elapsed * spd * 1.1;
        crys.position.y = 2.25 + Math.sin(elapsed * 2.4) * 0.14;
      }
      s.beaconMesh.material.opacity = s.restored ? 0.3 : 0.14;
    }
    for (const f of this.fragments) {
      if (f.collected || !f.group.visible) continue;
      const tab = f.group.getObjectByName("Pivot_Tablet");
      if (tab) {
        tab.rotation.y = elapsed * 1.5 + f.id;
        tab.position.y = 0.72 + Math.sin(elapsed * 2.6 + f.id) * 0.16;
      }
      f.auraMesh.rotation.z = elapsed * 1.2;
    }
    if (this.windmillBlades) {
      this.windmillBlades.rotation.y = elapsed * (this.targetEra === "present" ? 1.15 : 0.35);
    }
    for (const c of this.cloudPuffs) {
      c.mesh.position.y = c.basePos.y + Math.sin(elapsed * c.speed + c.phase) * 0.65;
    }
    this.dustMotes.rotation.y = elapsed * 0.015;
  }
};

// src/enemies.ts
import * as THREE3 from "three";
var SPAWN_SPECS = [
  { id: "beetle_s1", kind: "beetle", island: "sanctuary", nameJa: "\u6B6F\u8ECA\u7532\u866B", pos: new THREE3.Vector3(5.6, 0, -2.5) },
  { id: "beetle_w1", kind: "beetle", island: "windmill", nameJa: "\u6B6F\u8ECA\u7532\u866B", pos: new THREE3.Vector3(22.5, 0.5, 2.5) },
  { id: "beetle_w2", kind: "beetle", island: "windmill", nameJa: "\u6B6F\u8ECA\u7532\u866B", pos: new THREE3.Vector3(29.8, 0.5, 3.2) },
  { id: "golem_w1", kind: "golem", island: "windmill", nameJa: "\u6B6A\u307F\u306E\u5CA9\u5175", pos: new THREE3.Vector3(26.5, 0.5, -5) },
  { id: "wisp_g1", kind: "wisp", island: "skygarden", nameJa: "\u5F71\u306E\u6B8B\u97FF", pos: new THREE3.Vector3(-24.2, 1.2, 4) },
  { id: "wisp_g2", kind: "wisp", island: "skygarden", nameJa: "\u5F71\u306E\u6B8B\u97FF", pos: new THREE3.Vector3(-25.2, 1.2, -6.5) },
  { id: "boss_g1", kind: "boss", island: "skygarden", nameJa: "\u5B88\u8B77\u5DE8\u5175\u30FB\u30AF\u30ED\u30CE\u30B9", pos: new THREE3.Vector3(-33, 1.2, -2) }
];
var EnemyManager = class {
  enemies = [];
  projectiles = [];
  scene;
  models;
  vfx;
  sound;
  constructor(scene, models, vfx, sound) {
    this.scene = scene;
    this.models = models;
    this.vfx = vfx;
    this.sound = sound;
    this.spawnAll();
  }
  spawnAll() {
    for (const e of this.enemies) {
      this.scene.remove(e.group);
      this.scene.remove(e.telegraphMesh);
      this.scene.remove(e.telegraphInner);
    }
    this.enemies = [];
    for (const p of this.projectiles) {
      this.scene.remove(p.mesh);
    }
    this.projectiles = [];
    for (const spec of SPAWN_SPECS) {
      this.enemies.push(this.createEnemy(spec));
    }
  }
  createEnemy(spec) {
    let raw = this.models.beetle;
    let height = 0.95;
    let maxHp = 65;
    let speed = 3.5;
    let aggroRange = 10.5;
    let attackRange = 2.4;
    let radius = 0.7;
    if (spec.kind === "wisp") {
      raw = this.models.wisp;
      height = 1.45;
      maxHp = 75;
      speed = 3;
      aggroRange = 13;
      attackRange = 8.5;
      radius = 0.65;
    } else if (spec.kind === "golem") {
      raw = this.models.golem;
      height = 2.45;
      maxHp = 140;
      speed = 2.4;
      aggroRange = 11;
      attackRange = 3.1;
      radius = 1.05;
    } else if (spec.kind === "boss") {
      raw = this.models.golem;
      height = 3.3;
      maxHp = 260;
      speed = 2.8;
      aggroRange = 13.5;
      attackRange = 3.8;
      radius = 1.35;
    }
    const group = normalizeModel(raw, height);
    group.position.copy(spec.pos);
    this.scene.add(group);
    if (spec.kind === "boss") {
      group.traverse((obj) => {
        if (obj.isMesh) {
          const m = obj.material;
          if (m && m.emissive.r + m.emissive.g + m.emissive.b > 0.2) {
            const cloned = m.clone();
            cloned.emissive.setHex(16751150);
            cloned.color.setHex(16762967);
            obj.material = cloned;
          }
        }
      });
    }
    const teleRadius = spec.kind === "boss" ? 4.2 : spec.kind === "golem" ? 3.2 : 1.8;
    const outerGeo = new THREE3.RingGeometry(teleRadius * 0.86, teleRadius, 32);
    const outerMat = new THREE3.MeshBasicMaterial({
      color: 16727386,
      side: THREE3.DoubleSide,
      transparent: true,
      opacity: 0.78
    });
    const telegraphMesh = new THREE3.Mesh(outerGeo, outerMat);
    telegraphMesh.rotation.x = -Math.PI / 2;
    telegraphMesh.visible = false;
    this.scene.add(telegraphMesh);
    const innerGeo = new THREE3.CircleGeometry(teleRadius, 32);
    const innerMat = new THREE3.MeshBasicMaterial({
      color: 16734774,
      side: THREE3.DoubleSide,
      transparent: true,
      opacity: 0.28
    });
    const telegraphInner = new THREE3.Mesh(innerGeo, innerMat);
    telegraphInner.rotation.x = -Math.PI / 2;
    telegraphInner.visible = false;
    this.scene.add(telegraphInner);
    return {
      id: spec.id,
      kind: spec.kind,
      island: spec.island,
      nameJa: spec.nameJa,
      group,
      hp: maxHp,
      maxHp,
      pos: spec.pos.clone(),
      homePos: spec.pos.clone(),
      vel: new THREE3.Vector3(),
      yaw: 0,
      radius,
      speed,
      aggroRange,
      attackRange,
      state: "idle",
      stateTimer: 0,
      attackCooldown: 0.6,
      hitFlashTimer: 0,
      telegraphMesh,
      telegraphInner,
      chargeDir: new THREE3.Vector3(0, 0, 1),
      attackDealt: false,
      deathTimer: 0,
      respawnTimer: 0
    };
  }
  damageEnemy(enemy, amount, knockDir, knockSpeed) {
    if (enemy.state === "dead") return false;
    enemy.hp = Math.max(0, enemy.hp - amount);
    enemy.hitFlashTimer = 0.14;
    enemy.vel.x = knockDir.x * knockSpeed;
    enemy.vel.z = knockDir.z * knockSpeed;
    this.vfx.spawnBurst(enemy.pos.clone().add(new THREE3.Vector3(0, 0.9, 0)), 16769126, 8, 4.5);
    this.vfx.spawnDamagePopup(enemy.pos, `${Math.round(amount)}`, amount >= 38 ? "#ffdf6b" : "#ffffff");
    if (enemy.hp <= 0) {
      enemy.state = "dead";
      enemy.deathTimer = 0.55;
      enemy.respawnTimer = enemy.kind === "boss" ? 9999 : 22;
      enemy.telegraphMesh.visible = false;
      enemy.telegraphInner.visible = false;
      this.vfx.spawnPulseRing(enemy.pos, 5760767, 3, 0.5);
      return true;
    }
    if (enemy.kind !== "boss" && enemy.state !== "windup") {
      enemy.state = "stagger";
      enemy.stateTimer = 0.24;
    }
    return false;
  }
  update(dt, elapsed, playerPos, era, restoredIslands, onHitPlayer) {
    const tmpDir = new THREE3.Vector3();
    for (const e of this.enemies) {
      if (e.state === "dead") {
        if (e.deathTimer > 0) {
          e.deathTimer -= dt;
          const s = Math.max(0.01, e.deathTimer / 0.55);
          e.group.scale.setScalar(s);
          e.group.rotation.y += dt * 10;
          if (e.deathTimer <= 0) {
            e.group.visible = false;
          }
        } else if (e.kind !== "boss") {
          e.respawnTimer -= dt;
          if (e.respawnTimer <= 0 && era === "past") {
            e.hp = e.maxHp;
            e.pos.copy(e.homePos);
            e.group.position.copy(e.pos);
            e.group.scale.setScalar(1);
            e.group.visible = true;
            e.state = "idle";
          }
        }
        continue;
      }
      const calmed = era === "present" && restoredIslands.has(e.island) && e.kind !== "boss";
      if (calmed) {
        e.group.visible = false;
        e.telegraphMesh.visible = false;
        e.telegraphInner.visible = false;
        continue;
      }
      e.group.visible = true;
      if (e.hitFlashTimer > 0) {
        e.hitFlashTimer -= dt;
        const sc = 1 + Math.sin(e.hitFlashTimer * 35) * 0.08;
        e.group.scale.set(sc, 1 / sc, sc);
      } else {
        e.group.scale.setScalar(1);
      }
      e.pos.x += e.vel.x * dt;
      e.pos.z += e.vel.z * dt;
      e.vel.multiplyScalar(Math.max(0, 1 - dt * 8));
      const isl = ISLAND_DEFS.find((d) => d.id === e.island);
      if (isl) {
        const dx = e.pos.x - isl.center.x;
        const dz = e.pos.z - isl.center.z;
        const distFromCenter = Math.hypot(dx, dz);
        const maxR = isl.radius - 1.3;
        if (distFromCenter > maxR && distFromCenter > 1e-3) {
          e.pos.x = isl.center.x + dx / distFromCenter * maxR;
          e.pos.z = isl.center.z + dz / distFromCenter * maxR;
        }
        e.pos.y = isl.floorY;
      }
      if (e.attackCooldown > 0) e.attackCooldown -= dt;
      const distToPlayer = e.pos.distanceTo(playerPos);
      const sameHeight = Math.abs(playerPos.y - e.pos.y) < 3;
      if (e.state === "idle") {
        if (distToPlayer < e.aggroRange && sameHeight) {
          e.state = "chase";
        } else {
          e.yaw += dt * 0.5;
        }
      } else if (e.state === "chase") {
        if (distToPlayer > e.aggroRange * 1.45 || !sameHeight) {
          e.state = "idle";
        } else {
          tmpDir.subVectors(playerPos, e.pos);
          tmpDir.y = 0;
          if (tmpDir.lengthSq() > 1e-3) {
            tmpDir.normalize();
            e.yaw = Math.atan2(tmpDir.x, tmpDir.z);
          }
          if (distToPlayer <= e.attackRange && e.attackCooldown <= 0) {
            e.state = "windup";
            e.stateTimer = e.kind === "beetle" ? 0.65 : e.kind === "wisp" ? 0.85 : 0.95;
            e.chargeDir.copy(tmpDir);
            e.attackDealt = false;
            e.telegraphMesh.visible = true;
            e.telegraphInner.visible = true;
          } else if (distToPlayer > e.attackRange * 0.85) {
            e.pos.x += tmpDir.x * e.speed * dt;
            e.pos.z += tmpDir.z * e.speed * dt;
          }
        }
      } else if (e.state === "stagger") {
        e.stateTimer -= dt;
        e.telegraphMesh.visible = false;
        e.telegraphInner.visible = false;
        if (e.stateTimer <= 0) {
          e.state = "chase";
        }
      } else if (e.state === "windup") {
        e.stateTimer -= dt;
        const totalWindup = e.kind === "beetle" ? 0.65 : e.kind === "wisp" ? 0.85 : 0.95;
        const pct = THREE3.MathUtils.clamp(1 - e.stateTimer / totalWindup, 0.05, 1);
        const telePos = e.kind === "beetle" ? e.pos.clone().addScaledVector(e.chargeDir, 1.35) : e.pos.clone();
        e.telegraphMesh.position.set(telePos.x, e.pos.y + 0.06, telePos.z);
        e.telegraphInner.position.set(telePos.x, e.pos.y + 0.05, telePos.z);
        e.telegraphInner.scale.setScalar(pct);
        if (e.stateTimer <= 0) {
          e.telegraphMesh.visible = false;
          e.telegraphInner.visible = false;
          e.state = "attack";
          e.stateTimer = e.kind === "beetle" ? 0.28 : 0.25;
        }
      } else if (e.state === "attack") {
        e.stateTimer -= dt;
        if (e.kind === "beetle") {
          e.pos.x += e.chargeDir.x * 11.5 * dt;
          e.pos.z += e.chargeDir.z * 11.5 * dt;
          if (!e.attackDealt && e.pos.distanceTo(playerPos) < 1.55) {
            e.attackDealt = true;
            onHitPlayer(14, e.pos);
          }
        } else if (e.kind === "wisp") {
          if (!e.attackDealt) {
            e.attackDealt = true;
            this.spawnWispBolt(e.pos, playerPos);
          }
        } else {
          if (!e.attackDealt) {
            e.attackDealt = true;
            const slamR = e.kind === "boss" ? 4.3 : 3.3;
            this.vfx.spawnPulseRing(e.pos, 16730990, slamR, 0.42);
            this.vfx.spawnBurst(e.pos.clone().add(new THREE3.Vector3(0, 0.3, 0)), 16743239, 12, 5.5);
            const horizDist = Math.hypot(playerPos.x - e.pos.x, playerPos.z - e.pos.z);
            if (horizDist <= slamR && Math.abs(playerPos.y - e.pos.y) < 2.2) {
              onHitPlayer(e.kind === "boss" ? 24 : 18, e.pos);
            }
          }
        }
        if (e.stateTimer <= 0) {
          e.state = "recover";
          e.stateTimer = e.kind === "boss" ? 0.65 : 0.9;
          e.attackCooldown = e.kind === "boss" ? 1.1 : 1.45;
        }
      } else if (e.state === "recover") {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          e.state = "chase";
        }
      }
      e.group.position.copy(e.pos);
      e.group.rotation.y = e.yaw;
      if (e.kind === "beetle") {
        const gear = e.group.getObjectByName("Pivot_Gear");
        if (gear) gear.rotation.z = elapsed * (e.state === "windup" ? 14 : 4);
      } else if (e.kind === "wisp") {
        const body = e.group.getObjectByName("Pivot_Body");
        const ringA = e.group.getObjectByName("Pivot_RingA");
        const ringB = e.group.getObjectByName("Pivot_RingB");
        if (body) body.position.y = 0.95 + Math.sin(elapsed * 3 + e.pos.x) * 0.14;
        if (ringA) ringA.rotation.y = elapsed * 2.2;
        if (ringB) ringB.rotation.x = elapsed * 2.6;
      } else {
        const armL = e.group.getObjectByName("Pivot_ArmL");
        const armR = e.group.getObjectByName("Pivot_ArmR");
        const raise = e.state === "windup" ? -2.1 : e.state === "attack" ? 0.7 : Math.sin(elapsed * 3) * 0.18;
        if (armL) armL.rotation.x = raise;
        if (armR) armR.rotation.x = raise;
      }
    }
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.pos.addScaledVector(p.vel, dt);
      p.mesh.position.copy(p.pos);
      p.mesh.rotation.y += dt * 8;
      const playerCenter = playerPos.clone().add(new THREE3.Vector3(0, 0.85, 0));
      if (p.pos.distanceTo(playerCenter) < p.radius + 0.55) {
        onHitPlayer(p.damage, p.pos);
        p.life = 0;
      }
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        this.projectiles.splice(i, 1);
      }
    }
  }
  spawnWispBolt(fromPos, targetPos) {
    const start = fromPos.clone().add(new THREE3.Vector3(0, 1, 0));
    const dir = targetPos.clone().add(new THREE3.Vector3(0, 0.85, 0)).sub(start).normalize();
    const mesh = new THREE3.Mesh(
      new THREE3.OctahedronGeometry(0.26, 1),
      new THREE3.MeshBasicMaterial({ color: 13134847 })
    );
    mesh.position.copy(start);
    this.scene.add(mesh);
    this.projectiles.push({
      mesh,
      pos: start,
      vel: dir.multiplyScalar(10.5),
      life: 2.2,
      damage: 14,
      radius: 0.3
    });
  }
};

// src/player.ts
import * as THREE4 from "three";
var PlayerController = class {
  group;
  pos = new THREE4.Vector3(0, 0.1, 7.8);
  yaw = Math.PI;
  // Facing -Z toward Sanctuary Shrine at spawn!
  hp = 100;
  maxHp = 100;
  runeEnergy = 100;
  maxRuneEnergy = 100;
  comboStep = 0;
  isDodging = false;
  isSpinning = false;
  invulnTimer = 0;
  bodyPivot;
  headPivot;
  armLPivot;
  armRPivot;
  legLPivot;
  legRPivot;
  tailPivot;
  satchelPivot;
  rapier;
  physicsWorld;
  controller;
  body;
  collider;
  vfx;
  sound;
  enemies;
  velY = 0;
  grounded = true;
  walkPhase = 0;
  attackTimer = 0;
  comboWindowTimer = 0;
  attackHitDone = false;
  spinTimer = 0;
  spinHitDone = false;
  dodgeTimer = 0;
  dodgeCooldown = 0;
  dodgeDir = new THREE4.Vector3(0, 0, -1);
  transformAnimTimer = 0;
  ghostTimer = 0;
  constructor(scene, heroModel, rapier, physicsWorld, vfx, sound, enemies) {
    this.rapier = rapier;
    this.physicsWorld = physicsWorld;
    this.vfx = vfx;
    this.sound = sound;
    this.enemies = enemies;
    this.group = normalizeModel(heroModel, 1.55);
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
    scene.add(this.group);
    this.bodyPivot = this.group.getObjectByName("Pivot_Body") ?? null;
    this.headPivot = this.group.getObjectByName("Pivot_Head") ?? null;
    this.armLPivot = this.group.getObjectByName("Pivot_ArmL") ?? null;
    this.armRPivot = this.group.getObjectByName("Pivot_ArmR") ?? null;
    this.legLPivot = this.group.getObjectByName("Pivot_LegL") ?? null;
    this.legRPivot = this.group.getObjectByName("Pivot_LegR") ?? null;
    this.tailPivot = this.group.getObjectByName("Pivot_Tail") ?? null;
    this.satchelPivot = this.group.getObjectByName("Pivot_Satchel") ?? null;
    this.controller = physicsWorld.createCharacterController(0.04);
    this.controller.enableAutostep(0.85, 0.25, false);
    this.controller.enableSnapToGround(0.35);
    this.controller.setSlideEnabled(true);
    this.body = physicsWorld.createRigidBody(
      rapier.RigidBodyDesc.kinematicPositionBased().setTranslation(this.pos.x, this.pos.y + 0.76, this.pos.z)
    );
    this.collider = physicsWorld.createCollider(
      rapier.ColliderDesc.capsule(0.42, 0.34),
      this.body
    );
  }
  warpTo(x, y, z, yaw) {
    this.pos.set(x, y, z);
    this.velY = 0;
    this.grounded = false;
    if (yaw !== void 0) this.yaw = yaw;
    this.body.setTranslation({ x, y: y + 0.76, z }, true);
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
  }
  resetForNewRun() {
    this.hp = this.maxHp;
    this.runeEnergy = this.maxRuneEnergy;
    this.comboStep = 0;
    this.attackTimer = 0;
    this.spinTimer = 0;
    this.dodgeTimer = 0;
    this.invulnTimer = 0;
    this.isDodging = false;
    this.isSpinning = false;
    this.warpTo(0, 0.15, 7.8, Math.PI);
  }
  triggerTransformPose() {
    this.transformAnimTimer = 0.35;
    this.vfx.spawnPulseRing(this.pos, 5760767, 3.6, 0.45);
    this.vfx.spawnBurst(this.pos.clone().add(new THREE4.Vector3(0, 1, 0)), 5760767, 12, 4.5);
  }
  takeDamage(dmg, fromPos, onDeath) {
    if (this.invulnTimer > 0 || this.hp <= 0) return;
    this.hp = Math.max(0, this.hp - dmg);
    this.invulnTimer = 0.65;
    this.sound.play("hurt", 0.65);
    this.vfx.spawnDamagePopup(this.pos, `-${dmg}`, "#ff6b6b");
    this.vfx.spawnBurst(this.pos.clone().add(new THREE4.Vector3(0, 0.9, 0)), 16734810, 8, 4);
    const away = this.pos.clone().sub(fromPos);
    away.y = 0;
    if (away.lengthSq() > 1e-3) {
      away.normalize();
      this.moveByDelta(away.x * 0.45, 0, away.z * 0.45);
    }
    if (this.hp <= 0) {
      onDeath();
    }
  }
  moveByDelta(dx, dy, dz) {
    this.controller.computeColliderMovement(
      this.collider,
      { x: dx, y: dy, z: dz },
      void 0,
      void 0,
      (col) => col.handle !== this.collider.handle
    );
    const moved = this.controller.computedMovement();
    const t = this.body.translation();
    const nx = t.x + moved.x;
    const ny = t.y + moved.y;
    const nz = t.z + moved.z;
    this.body.setTranslation({ x: nx, y: ny, z: nz }, true);
    this.pos.set(nx, ny - 0.76, nz);
    this.grounded = this.controller.computedGrounded();
  }
  update(dt, elapsed, camYaw, input, onEnemyKilled, onFellOff) {
    this.runeEnergy = Math.min(this.maxRuneEnergy, this.runeEnergy + 18 * dt);
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.dodgeCooldown > 0) this.dodgeCooldown -= dt;
    if (this.comboWindowTimer > 0) {
      this.comboWindowTimer -= dt;
      if (this.comboWindowTimer <= 0 && this.attackTimer <= 0) {
        this.comboStep = 0;
      }
    }
    if (this.transformAnimTimer > 0) this.transformAnimTimer -= dt;
    const inLen = Math.hypot(input.moveX, input.moveZ);
    const moveWorld = new THREE4.Vector3();
    if (inLen > 0.05) {
      const nx = input.moveX / Math.max(1, inLen);
      const nz = input.moveZ / Math.max(1, inLen);
      const sin = Math.sin(camYaw);
      const cos = Math.cos(camYaw);
      moveWorld.x = nx * cos + nz * sin;
      moveWorld.z = -nx * sin + nz * cos;
      moveWorld.normalize();
    }
    if (input.dodgePressed && this.dodgeCooldown <= 0 && !this.isDodging) {
      this.isDodging = true;
      this.dodgeTimer = 0.3;
      this.dodgeCooldown = 0.48;
      this.invulnTimer = Math.max(this.invulnTimer, 0.38);
      this.attackTimer = 0;
      this.spinTimer = 0;
      this.isSpinning = false;
      if (moveWorld.lengthSq() > 0.01) {
        this.dodgeDir.copy(moveWorld);
        this.yaw = Math.atan2(this.dodgeDir.x, this.dodgeDir.z);
      } else {
        this.dodgeDir.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      }
      this.sound.play("dodge", 0.65);
      this.vfx.spawnBurst(this.pos.clone().add(new THREE4.Vector3(0, 0.4, 0)), 5760767, 7, 3.5);
    }
    if (input.spinPressed && !this.isDodging && !this.isSpinning && this.runeEnergy >= 25) {
      this.runeEnergy -= 25;
      this.isSpinning = true;
      this.spinTimer = 0.42;
      this.spinHitDone = false;
      this.attackTimer = 0;
      this.sound.play("spin", 0.72);
      this.vfx.spawnSpinWave(this.pos);
    }
    if (input.attackPressed && !this.isDodging && !this.isSpinning && this.attackTimer <= 0.06) {
      this.comboStep = this.comboStep % 3 + 1;
      this.attackTimer = this.comboStep === 3 ? 0.34 : 0.24;
      this.comboWindowTimer = 0.68;
      this.attackHitDone = false;
      if (moveWorld.lengthSq() > 0.01) {
        this.yaw = Math.atan2(moveWorld.x, moveWorld.z);
      }
      const sfx = this.comboStep === 1 ? "slash1" : this.comboStep === 2 ? "slash2" : "slash3";
      this.sound.play(sfx, 0.68);
      this.vfx.spawnSlashArc(this.pos, this.yaw, this.comboStep);
    }
    let vx = 0;
    let vz = 0;
    if (this.isDodging) {
      this.dodgeTimer -= dt;
      vx = this.dodgeDir.x * 15.8;
      vz = this.dodgeDir.z * 15.8;
      this.ghostTimer -= dt;
      if (this.ghostTimer <= 0) {
        this.ghostTimer = 0.07;
        this.vfx.spawnBurst(this.pos.clone().add(new THREE4.Vector3(0, 0.55, 0)), 7271423, 3, 1.5);
      }
      if (this.dodgeTimer <= 0) {
        this.isDodging = false;
      }
    } else if (this.isSpinning) {
      this.spinTimer -= dt;
      vx = moveWorld.x * 4.5;
      vz = moveWorld.z * 4.5;
      if (!this.spinHitDone && this.spinTimer <= 0.3) {
        this.spinHitDone = true;
        this.applySpinDamage(onEnemyKilled);
      }
      if (this.spinTimer <= 0) {
        this.isSpinning = false;
      }
    } else if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      const lunge = this.comboStep === 3 ? 5.8 : 3.2;
      vx = Math.sin(this.yaw) * lunge;
      vz = Math.cos(this.yaw) * lunge;
      if (!this.attackHitDone && this.attackTimer <= (this.comboStep === 3 ? 0.22 : 0.16)) {
        this.attackHitDone = true;
        this.applySlashDamage(this.comboStep, onEnemyKilled);
      }
    } else {
      const speed = 8.4;
      vx = moveWorld.x * speed;
      vz = moveWorld.z * speed;
      if (moveWorld.lengthSq() > 0.01) {
        const targetYaw = Math.atan2(moveWorld.x, moveWorld.z);
        let diff = targetYaw - this.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.yaw += diff * Math.min(1, dt * 14);
      }
    }
    if (this.grounded && this.velY < 0) {
      this.velY = -1.5;
    } else {
      this.velY = Math.max(-24, this.velY - 26 * dt);
    }
    this.moveByDelta(vx * dt, this.velY * dt, vz * dt);
    if (this.pos.y < -7.5) {
      onFellOff();
      return;
    }
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
    const speedHoriz = Math.hypot(vx, vz);
    if (speedHoriz > 0.5 && this.grounded && !this.isDodging) {
      this.walkPhase += dt * speedHoriz * 1.45;
    }
    const stride = speedHoriz > 0.5 ? Math.sin(this.walkPhase) * 0.55 : 0;
    if (this.legLPivot) this.legLPivot.rotation.x = stride;
    if (this.legRPivot) this.legRPivot.rotation.x = -stride;
    if (this.tailPivot) this.tailPivot.rotation.y = Math.sin(elapsed * 5.2) * 0.28;
    if (this.satchelPivot) this.satchelPivot.rotation.z = Math.sin(this.walkPhase) * 0.08;
    if (this.bodyPivot) {
      if (this.isDodging) {
        const t = 1 - this.dodgeTimer / 0.3;
        this.bodyPivot.rotation.x = t * Math.PI * 2;
        this.bodyPivot.rotation.y = 0;
      } else if (this.isSpinning) {
        const t = 1 - this.spinTimer / 0.42;
        this.bodyPivot.rotation.x = 0.18;
        this.bodyPivot.rotation.y = t * Math.PI * 4;
      } else {
        this.bodyPivot.rotation.x = speedHoriz > 0.5 ? 0.1 : 0;
        this.bodyPivot.rotation.y = 0;
        this.bodyPivot.position.y = 0.48 + (speedHoriz > 0.5 ? Math.abs(Math.sin(this.walkPhase)) * 0.05 : Math.sin(elapsed * 2.5) * 0.02);
      }
    }
    if (this.armRPivot) {
      if (this.isSpinning) {
        this.armRPivot.rotation.set(-1.3, 0, -1.2);
      } else if (this.attackTimer > 0) {
        const p = 1 - this.attackTimer / (this.comboStep === 3 ? 0.34 : 0.24);
        if (this.comboStep === 1) {
          this.armRPivot.rotation.set(-1.1, THREE4.MathUtils.lerp(-1.2, 1.4, p), -0.4);
        } else if (this.comboStep === 2) {
          this.armRPivot.rotation.set(-1.1, THREE4.MathUtils.lerp(1.4, -1.2, p), 0.3);
        } else {
          this.armRPivot.rotation.set(THREE4.MathUtils.lerp(-2.4, 0.7, p), 0, 0);
        }
      } else {
        this.armRPivot.rotation.set(-stride * 0.4, 0, 0);
      }
    }
    if (this.armLPivot) {
      if (this.transformAnimTimer > 0) {
        this.armLPivot.rotation.set(-2.1, 0, 0.3);
      } else {
        this.armLPivot.rotation.set(stride * 0.4, 0, 0);
      }
    }
    if (this.headPivot) {
      this.headPivot.rotation.y = Math.sin(elapsed * 1.4) * 0.06;
    }
    this.group.visible = this.invulnTimer <= 0 || this.isDodging || Math.floor(elapsed * 24) % 2 === 0;
  }
  applySlashDamage(step, onEnemyKilled) {
    const range = step === 3 ? 3.5 : 2.95;
    const dmg = step === 3 ? 42 : step === 2 ? 26 : 22;
    const forward = new THREE4.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    let anyHit = false;
    for (const e of this.enemies.enemies) {
      if (e.state === "dead") continue;
      const toE = e.pos.clone().sub(this.pos);
      const dy = Math.abs(toE.y);
      toE.y = 0;
      const dist = toE.length();
      if (dist > range + e.radius || dy > 2.4) continue;
      const dir = dist > 0.01 ? toE.normalize() : forward.clone();
      if (dir.dot(forward) < -0.25 && dist > 1.2) continue;
      anyHit = true;
      const killed = this.enemies.damageEnemy(e, dmg, dir, step === 3 ? 8.5 : 4.5);
      this.runeEnergy = Math.min(this.maxRuneEnergy, this.runeEnergy + 9);
      if (killed) onEnemyKilled(e.kind, e.nameJa);
    }
    if (anyHit) this.sound.play("hit", 0.7);
  }
  applySpinDamage(onEnemyKilled) {
    const range = 3.9;
    const dmg = 48;
    let anyHit = false;
    for (const e of this.enemies.enemies) {
      if (e.state === "dead") continue;
      const toE = e.pos.clone().sub(this.pos);
      const dy = Math.abs(toE.y);
      toE.y = 0;
      const dist = toE.length();
      if (dist > range + e.radius || dy > 2.6) continue;
      anyHit = true;
      const dir = dist > 0.01 ? toE.normalize() : new THREE4.Vector3(0, 0, 1);
      const killed = this.enemies.damageEnemy(e, dmg, dir, 10.5);
      if (killed) onEnemyKilled(e.kind, e.nameJa);
    }
    if (anyHit) this.sound.play("hit", 0.78);
  }
};

// src/main.ts
async function bootstrap() {
  const canvas = document.getElementById("game-canvas");
  const fxLayer = document.getElementById("fx-layer");
  const hudLayer = document.getElementById("hud-layer");
  const titleScreen = document.getElementById("title-screen");
  const gameoverScreen = document.getElementById("gameover-screen");
  const victoryScreen = document.getElementById("victory-screen");
  const victorySummary = document.getElementById("victory-summary");
  const startBtn = document.getElementById("start-btn");
  const retryBtn = document.getElementById("retry-btn");
  const continueExploreBtn = document.getElementById("continue-explore-btn");
  const newJourneyBtn = document.getElementById("new-journey-btn");
  const hpFill = document.getElementById("hp-fill");
  const hpText = document.getElementById("hp-text");
  const runeFill = document.getElementById("rune-fill");
  const runeText = document.getElementById("rune-text");
  const fragCountEl = document.getElementById("frag-count");
  const fragPips = Array.from(document.querySelectorAll("#frag-dots .frag-pip"));
  const eraBtn = document.getElementById("era-toggle-btn");
  const eraLabel = document.getElementById("era-label");
  const objectiveText = document.getElementById("objective-text");
  const muteBtn = document.getElementById("mute-btn");
  const camResetBtn = document.getElementById("cam-reset-btn");
  const toastBanner = document.getElementById("toast-banner");
  const interactPrompt = document.getElementById("interact-prompt");
  const saveData = await loadSaveData();
  const sound = new SoundManager(saveData.muted);
  muteBtn.textContent = sound.isMuted() ? "\u97F3\u58F0 OFF" : "\u97F3\u58F0 ON";
  const renderer = new THREE5.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE5.SRGBColorSpace;
  renderer.toneMapping = THREE5.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE5.PCFShadowMap;
  const scene = new THREE5.Scene();
  scene.background = new THREE5.Color(13207659);
  scene.fog = new THREE5.FogExp2(13207659, 82e-4);
  const camera = new THREE5.PerspectiveCamera(52, 16 / 9, 0.2, 220);
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE5.Vector2(800, 600), 0.28, 0.45, 0.88);
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);
  let viewportW = window.innerWidth;
  let viewportH = window.innerHeight;
  const handleResize = () => {
    const parent = canvas.parentElement;
    viewportW = parent ? parent.clientWidth : window.innerWidth;
    viewportH = parent ? parent.clientHeight : window.innerHeight;
    camera.aspect = Math.max(0.4, viewportW / Math.max(1, viewportH));
    camera.updateProjectionMatrix();
    renderer.setSize(viewportW, viewportH, false);
    composer.setSize(viewportW, viewportH);
    bloomPass.setSize(viewportW, viewportH);
  };
  handleResize();
  window.addEventListener("resize", handleResize);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
  composer.render();
  let startQueuedBeforeLoad = false;
  let readyToPlay = false;
  const onEarlyStartClick = () => {
    sound.unlock();
    if (!readyToPlay) {
      startQueuedBeforeLoad = true;
      startBtn.textContent = "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026";
    }
  };
  startBtn.addEventListener("click", onEarlyStartClick);
  titleScreen.addEventListener("click", onEarlyStartClick);
  await RAPIER.init();
  const [{ models, textures }] = await Promise.all([loadAllAssets()]);
  readyToPlay = true;
  startBtn.textContent = "\u5192\u967A\u3092\u306F\u3058\u3081\u308B";
  const physicsWorld = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  const vfx = new VfxManager(scene, fxLayer);
  const world = new GameWorld(scene, RAPIER, physicsWorld, models, textures);
  const enemies = new EnemyManager(scene, models, vfx, sound);
  const player = new PlayerController(scene, models.hero, RAPIER, physicsWorld, vfx, sound, enemies);
  let screen = "title";
  let era = "past";
  let paused = false;
  let score = 0;
  let lives = 3;
  let enemiesDefeated = 0;
  let timeCompassAttuned = false;
  let victoryShown = false;
  let elapsed = 0;
  const restoredIslands = /* @__PURE__ */ new Set();
  let camYaw = 0;
  let camPitch = 0.48;
  let camDist = 9.4;
  const camLookTarget = new THREE5.Vector3();
  let toastTimer = 0;
  const showToast = (msg, dur = 3.2) => {
    toastBanner.textContent = msg;
    toastBanner.classList.add("visible");
    toastTimer = dur;
  };
  const keys = /* @__PURE__ */ new Set();
  let queuedAttack = false;
  let queuedSpin = false;
  let queuedDodge = false;
  let queuedTransform = false;
  let queuedTimeShift = false;
  const switchEra = (nextEra) => {
    era = nextEra ?? (era === "past" ? "present" : "past");
    timeCompassAttuned = true;
    world.setEra(era);
    sound.play("time_shift", 0.65);
    vfx.spawnPulseRing(player.pos, era === "present" ? 16769126 : 13073919, 6, 0.7);
    showToast(
      era === "present" ? "\u73FE\u5728\uFF1A\u518D\u751F\u306E\u6642\u4EE3\u3078\u79FB\u884C\u3057\u305F\uFF01\u6A4B\u3084\u82B1\u3005\u304C\u59FF\u3092\u73FE\u3059\uFF01" : "\u904E\u53BB\uFF1A\u5D29\u58CA\u306E\u6642\u4EE3\u3078\u79FB\u884C\u3057\u305F\uFF01\u53E4\u4EE3\u306E\u8A66\u7DF4\u304C\u59FF\u3092\u73FE\u3059\uFF01"
    );
    updateHud();
  };
  const restoreShrine = (shrineId) => {
    const shrine = world.shrines.find((s) => s.id === shrineId);
    if (!shrine) return;
    const firstTime = !shrine.restored;
    shrine.restored = true;
    restoredIslands.add(shrineId);
    timeCompassAttuned = true;
    player.hp = Math.min(player.maxHp, player.hp + 35);
    player.runeEnergy = player.maxRuneEnergy;
    if (firstTime) {
      score += 150;
      sound.play("restore_chime", 0.72);
      vfx.spawnPulseRing(shrine.pos, 16769126, 5.5, 0.75);
      vfx.spawnBurst(shrine.pos.clone().add(new THREE5.Vector3(0, 2, 0)), 16769126, 16, 6);
      showToast(`${shrine.nameJa}\u3092\u4FEE\u5FA9\u3057\u305F\uFF01\u4F53\u529B\u304C\u56DE\u5FA9\u3057\u3001\u6642\u306E\u5171\u9CF4\u304C\u6DF1\u307E\u3063\u305F\uFF01`);
      if (era === "past") {
        switchEra("present");
      }
    } else {
      switchEra();
    }
  };
  const triggerTerrainTransform = () => {
    let bestPillar = null;
    let bestDist = 5.8;
    for (const p of world.pillars) {
      const pPos = p.group.position;
      const d = Math.hypot(player.pos.x - pPos.x, player.pos.z - pPos.z);
      if (d < bestDist) {
        bestDist = d;
        bestPillar = p;
      }
    }
    if (bestPillar) {
      bestPillar.isActivated = !bestPillar.isActivated;
      player.triggerTransformPose();
      sound.play("rune_shift", 0.7);
      vfx.spawnPulseRing(bestPillar.group.position, 5760767, 3.8, 0.5);
      showToast(
        bestPillar.isActivated ? `\u30EB\u30FC\u30F3\u767A\u52D5\uFF01\u300C${bestPillar.label}\u300D\u304C\u305B\u308A\u4E0A\u304C\u3063\u305F\uFF01` : `\u300C${bestPillar.label}\u300D\u3092\u5143\u306E\u4F4D\u7F6E\u3078\u623B\u3057\u305F`,
        2.4
      );
      return;
    }
    for (const s of world.shrines) {
      const d = player.pos.distanceTo(s.pos);
      if (d < 4.6) {
        player.triggerTransformPose();
        restoreShrine(s.id);
        return;
      }
    }
    player.triggerTransformPose();
    sound.play("rune_shift", 0.42);
    showToast("\u8FD1\u304F\u306B\u52D5\u304B\u305B\u308B\u53E4\u4EE3\u306E\u67F1\u304C\u306A\u3044\u3088\u3046\u3060\u2026\uFF08\u9752\u3044\u8F2A\u306E\u77F3\u67F1\u306B\u8FD1\u3065\u3053\u3046\uFF09", 2);
  };
  const collectFragment = (fragId) => {
    const frag = world.fragments.find((f) => f.id === fragId);
    if (!frag || frag.collected) return;
    frag.collected = true;
    frag.group.visible = false;
    score += 250;
    player.hp = Math.min(player.maxHp, player.hp + 20);
    sound.play("fragment_get", 0.75);
    vfx.spawnBurst(frag.pos.clone().add(new THREE5.Vector3(0, 0.8, 0)), 16769126, 18, 6.2);
    vfx.spawnPulseRing(frag.pos, 16769126, 4.5, 0.6);
    const collectedCount = world.fragments.filter((f) => f.collected).length;
    showToast(`\u300C${frag.nameJa}\u300D\u3092\u624B\u306B\u5165\u308C\u305F\uFF01\uFF08${collectedCount} / ${world.fragments.length}\uFF09`, 3.6);
    if (collectedCount >= world.fragments.length && !victoryShown) {
      victoryShown = true;
      sound.play("restore_chime", 0.8);
      switchEra("present");
      screen = "victory";
      updateTouchControls(false);
      victorySummary.textContent = `\u5168${world.fragments.length}\u3064\u306E\u300C\u6642\u306E\u77F3\u7248\u300D\u3092\u96C6\u3081\u3001\u30B9\u30B3\u30A2 ${score} \u3092\u9054\u6210\uFF01 \u5931\u308F\u308C\u305F\u5CF6\u3005\u306F\u7F8E\u3057\u3044\u73FE\u5728\u3092\u53D6\u308A\u623B\u3057\u305F\u3002`;
      victoryScreen.classList.remove("hidden");
      saveProgress({
        ...saveData,
        bestScore: Math.max(saveData.bestScore, score),
        lastEra: era,
        restoredIslands: Array.from(restoredIslands),
        collectedFragments: world.fragments.filter((f) => f.collected).map((f) => f.id)
      });
    }
    updateHud();
  };
  window.addEventListener("keydown", (e) => {
    sound.unlock();
    const code = e.code;
    keys.add(code);
    if (screen !== "playing") return;
    if (code === "KeyJ" || code === "KeyZ") queuedAttack = true;
    if (code === "KeyK" || code === "KeyX") queuedSpin = true;
    if (code === "Space" || code === "ShiftLeft" || code === "ShiftRight") {
      e.preventDefault();
      queuedDodge = true;
    }
    if (code === "KeyE") queuedTransform = true;
    if (code === "KeyQ") queuedTimeShift = true;
  });
  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
  });
  let pointerDown = false;
  let pointerBtn = 0;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerLastX = 0;
  let pointerLastY = 0;
  let pointerMoved = 0;
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("pointerdown", (e) => {
    sound.unlock();
    if (screen !== "playing") return;
    pointerDown = true;
    pointerBtn = e.button;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    pointerLastX = e.clientX;
    pointerLastY = e.clientY;
    pointerMoved = 0;
  });
  window.addEventListener("pointermove", (e) => {
    if (!pointerDown || screen !== "playing") return;
    const dx = e.clientX - pointerLastX;
    const dy = e.clientY - pointerLastY;
    pointerLastX = e.clientX;
    pointerLastY = e.clientY;
    pointerMoved += Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
    camYaw -= dx * 55e-4;
    camPitch = THREE5.MathUtils.clamp(camPitch + dy * 4e-3, 0.18, 1.05);
  });
  window.addEventListener("pointerup", (e) => {
    if (!pointerDown) return;
    pointerDown = false;
    if (screen !== "playing") return;
    if (pointerMoved < 10) {
      if (pointerBtn === 2 || e.button === 2) {
        queuedSpin = true;
      } else if (pointerBtn === 0 || e.button === 0) {
        queuedAttack = true;
      }
    }
  });
  canvas.addEventListener("wheel", (e) => {
    camDist = THREE5.MathUtils.clamp(camDist + e.deltaY * 6e-3, 5.5, 16);
  }, { passive: true });
  const startGame = (resetWorld = false) => {
    sound.unlock();
    sound.play("ui_click", 0.6);
    if (resetWorld) {
      score = 0;
      lives = 3;
      enemiesDefeated = 0;
      victoryShown = false;
      timeCompassAttuned = false;
      restoredIslands.clear();
      era = "past";
      world.setEra("past");
      for (const f of world.fragments) {
        f.collected = false;
        f.group.visible = true;
      }
      for (const s of world.shrines) s.restored = false;
      for (const p of world.pillars) {
        p.isActivated = false;
        p.progress = 0;
        p.group.position.copy(p.basePos);
        p.body.setNextKinematicTranslation({ x: p.basePos.x, y: p.basePos.y, z: p.basePos.z });
      }
      enemies.spawnAll();
      player.resetForNewRun();
      camYaw = 0;
    }
    screen = "playing";
    titleScreen.classList.add("hidden");
    gameoverScreen.classList.add("hidden");
    victoryScreen.classList.add("hidden");
    hudLayer.style.display = "flex";
    updateTouchControls(true, (dx, dy) => {
      camYaw -= dx * 6e-3;
      camPitch = THREE5.MathUtils.clamp(camPitch + dy * 4e-3, 0.18, 1.05);
    });
    showToast("\u76EE\u306E\u524D\u306E\u300C\u6642\u306E\u796D\u58C7\u300D\u3084\u9752\u3044\u67F1\u3092[E]\u3067\u8ABF\u3079\u3066\u307F\u3088\u3046\uFF01", 3.4);
    updateHud();
  };
  startBtn.removeEventListener("click", onEarlyStartClick);
  titleScreen.removeEventListener("click", onEarlyStartClick);
  const handleStartAction = (e) => {
    e.stopPropagation();
    if (screen === "title") startGame(true);
  };
  startBtn.addEventListener("click", handleStartAction);
  titleScreen.addEventListener("click", handleStartAction);
  if (startQueuedBeforeLoad) {
    startGame(true);
  }
  retryBtn.addEventListener("click", () => {
    sound.play("ui_click", 0.6);
    player.hp = player.maxHp;
    player.runeEnergy = player.maxRuneEnergy;
    player.warpTo(0, 0.15, 7.8, Math.PI);
    camYaw = 0;
    screen = "playing";
    gameoverScreen.classList.add("hidden");
    updateTouchControls(true, (dx, dy) => {
      camYaw -= dx * 6e-3;
      camPitch = THREE5.MathUtils.clamp(camPitch + dy * 4e-3, 0.18, 1.05);
    });
    updateHud();
  });
  continueExploreBtn.addEventListener("click", () => {
    sound.play("ui_click", 0.6);
    screen = "playing";
    victoryScreen.classList.add("hidden");
    updateTouchControls(true, (dx, dy) => {
      camYaw -= dx * 6e-3;
      camPitch = THREE5.MathUtils.clamp(camPitch + dy * 4e-3, 0.18, 1.05);
    });
  });
  newJourneyBtn.addEventListener("click", () => startGame(true));
  eraBtn.addEventListener("click", () => {
    sound.unlock();
    if (screen === "playing") switchEra();
  });
  muteBtn.addEventListener("click", () => {
    sound.unlock();
    const muted = sound.toggleMute();
    muteBtn.textContent = muted ? "\u97F3\u58F0 OFF" : "\u97F3\u58F0 ON";
    saveData.muted = muted;
    saveProgress(saveData);
  });
  camResetBtn.addEventListener("click", () => {
    sound.play("ui_click", 0.5);
    camYaw = player.yaw + Math.PI;
    camPitch = 0.48;
  });
  interactPrompt.addEventListener("click", () => {
    sound.unlock();
    if (screen === "playing") queuedTransform = true;
  });
  registerAutoSave(() => ({
    ...saveData,
    bestScore: Math.max(saveData.bestScore, score),
    muted: sound.isMuted(),
    lastEra: era,
    restoredIslands: Array.from(restoredIslands),
    collectedFragments: world.fragments.filter((f) => f.collected).map((f) => f.id)
  }));
  function readInput() {
    let moveX = 0;
    let moveZ = 0;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) moveX -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) moveX += 1;
    if (keys.has("KeyW") || keys.has("ArrowUp")) moveZ -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) moveZ += 1;
    let gpAttack = false;
    let gpSpin = false;
    let gpDodge = false;
    let gpTransform = false;
    let gpTime = false;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      if (Math.abs(gp.axes[0] ?? 0) > 0.2) moveX += gp.axes[0];
      if (Math.abs(gp.axes[1] ?? 0) > 0.2) moveZ += gp.axes[1];
      if (gp.buttons[2]?.pressed) gpAttack = true;
      if (gp.buttons[3]?.pressed) gpSpin = true;
      if (gp.buttons[0]?.pressed) gpDodge = true;
      if (gp.buttons[1]?.pressed) gpTransform = true;
      if (gp.buttons[4]?.pressed || gp.buttons[5]?.pressed) gpTime = true;
      break;
    }
    const res = {
      moveX: THREE5.MathUtils.clamp(moveX, -1, 1),
      moveZ: THREE5.MathUtils.clamp(moveZ, -1, 1),
      attackPressed: queuedAttack || gpAttack,
      spinPressed: queuedSpin || gpSpin,
      dodgePressed: queuedDodge || gpDodge,
      transformPressed: queuedTransform || gpTransform,
      timeShiftPressed: queuedTimeShift || gpTime
    };
    queuedAttack = false;
    queuedSpin = false;
    queuedDodge = false;
    queuedTransform = false;
    queuedTimeShift = false;
    return res;
  }
  function updateHud() {
    hpFill.style.width = `${Math.max(0, player.hp / player.maxHp * 100)}%`;
    hpText.textContent = `${Math.ceil(player.hp)}/${player.maxHp}`;
    runeFill.style.width = `${Math.max(0, player.runeEnergy / player.maxRuneEnergy * 100)}%`;
    runeText.textContent = `${Math.floor(player.runeEnergy)}`;
    const collectedCount = world.fragments.filter((f) => f.collected).length;
    fragCountEl.textContent = `${collectedCount} / ${world.fragments.length}`;
    fragPips.forEach((pip, idx) => {
      pip.classList.toggle("collected", Boolean(world.fragments[idx]?.collected));
    });
    if (era === "present") {
      eraBtn.classList.remove("past");
      eraBtn.classList.add("present");
      eraLabel.textContent = "\u73FE\u5728\uFF1A\u518D\u751F\u306E\u6642\u4EE3";
    } else {
      eraBtn.classList.remove("present");
      eraBtn.classList.add("past");
      eraLabel.textContent = "\u904E\u53BB\uFF1A\u5D29\u58CA\u306E\u6642\u4EE3";
    }
    const islId = world.getIslandAt(player.pos);
    const islDef = ISLAND_DEFS.find((d) => d.id === islId);
    const islName = islDef?.nameJa ?? "\u59CB\u307E\u308A\u306E\u8056\u57DF";
    if (collectedCount >= world.fragments.length) {
      objectiveText.textContent = `${islName} \u2015 \u3059\u3079\u3066\u306E\u77F3\u7248\u304C\u63C3\u3044\u3001\u4E16\u754C\u306F\u518D\u751F\u3057\u305F\uFF01`;
    } else {
      objectiveText.textContent = `${islName} \u2015 \u6642\u306E\u77F3\u7248\u3092\u96C6\u3081\u3088\u3046\uFF08\u6B8B\u308A ${world.fragments.length - collectedCount}\u3064\uFF09`;
    }
    let promptMsg = "";
    for (const p of world.pillars) {
      const d = Math.hypot(player.pos.x - p.group.position.x, player.pos.z - p.group.position.z);
      if (d < 5.6) {
        promptMsg = `[E] ${p.label}\u3092${p.isActivated ? "\u623B\u3059" : "\u52D5\u304B\u3059"}`;
        break;
      }
    }
    if (!promptMsg) {
      for (const s of world.shrines) {
        if (player.pos.distanceTo(s.pos) < 4.6) {
          promptMsg = s.restored ? `[Q] \u6642\u4EE3\u3092\u5207\u308A\u66FF\u3048\u308B` : `[E] ${s.nameJa}\u3092\u4FEE\u5FA9\u3059\u308B`;
          break;
        }
      }
    }
    if (promptMsg) {
      interactPrompt.textContent = promptMsg;
      interactPrompt.classList.add("visible");
    } else {
      interactPrompt.classList.remove("visible");
    }
  }
  function stepSimulation(dt) {
    elapsed += dt;
    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0) toastBanner.classList.remove("visible");
    }
    if (screen === "playing" && !paused) {
      const input = readInput();
      if (input.transformPressed) triggerTerrainTransform();
      if (input.timeShiftPressed) switchEra();
      world.update(dt, elapsed, player.pos);
      physicsWorld.step();
      player.update(
        dt,
        elapsed,
        camYaw,
        input,
        (_kind, nameJa) => {
          enemiesDefeated += 1;
          score += 50;
          showToast(`${nameJa}\u3092\u6483\u7834\u3057\u305F\uFF01`, 1.8);
        },
        () => {
          player.hp = Math.max(10, player.hp - 15);
          player.warpTo(0, 0.15, 7.8, Math.PI);
          showToast("\u96F2\u306E\u6D77\u3078\u843D\u3061\u3066\u3057\u307E\u3063\u305F\uFF01\u8056\u57DF\u3078\u623B\u3055\u308C\u305F", 2.6);
        }
      );
      for (const frag of world.fragments) {
        if (frag.collected || !frag.group.visible) continue;
        const d = Math.hypot(player.pos.x - frag.pos.x, player.pos.z - frag.pos.z);
        if (d < 1.85 && Math.abs(player.pos.y - frag.pos.y) < 2.2) {
          collectFragment(frag.id);
        }
      }
      enemies.update(dt, elapsed, player.pos, era, restoredIslands, (dmg, fromPos) => {
        player.takeDamage(dmg, fromPos, () => {
          lives = Math.max(0, lives - 1);
          screen = "gameover";
          updateTouchControls(false);
          gameoverScreen.classList.remove("hidden");
        });
      });
      updateHud();
    } else {
      world.update(dt, elapsed, player.pos);
    }
    vfx.update(dt, camera, viewportW, viewportH);
    if (screen === "playing") {
      vfx.syncEnemyBars(enemies.enemies, camera, viewportW, viewportH);
    }
    syncCamera(dt);
  }
  function syncCamera(dt) {
    if (screen === "title") {
      const ang = elapsed * 0.22;
      const r = 16.5;
      camera.position.set(Math.sin(ang) * r, 8.2, Math.cos(ang) * r - 2);
      camera.lookAt(0, 1.4, -1.5);
      return;
    }
    const desiredTarget = new THREE5.Vector3(player.pos.x, player.pos.y + 1.35, player.pos.z);
    camLookTarget.lerp(desiredTarget, Math.min(1, dt * 12));
    const horiz = Math.cos(camPitch) * camDist;
    const vert = Math.sin(camPitch) * camDist;
    const desiredCam = new THREE5.Vector3(
      camLookTarget.x + Math.sin(camYaw) * horiz,
      camLookTarget.y + vert,
      camLookTarget.z + Math.cos(camYaw) * horiz
    );
    camera.position.lerp(desiredCam, Math.min(1, dt * 14));
    camera.lookAt(camLookTarget);
  }
  function buildSnapshot() {
    return {
      screen,
      era,
      score,
      lives,
      hp: Math.ceil(player.hp),
      maxHp: player.maxHp,
      runeEnergy: Math.floor(player.runeEnergy),
      fragmentsCollected: world.fragments.filter((f) => f.collected).length,
      totalFragments: world.fragments.length,
      restoredIslands: Array.from(restoredIslands),
      currentIsland: world.getIslandAt(player.pos),
      enemiesDefeated,
      timeCompassAttuned,
      player: {
        x: Number(player.pos.x.toFixed(2)),
        y: Number(player.pos.y.toFixed(2)),
        z: Number(player.pos.z.toFixed(2)),
        yaw: Number(player.yaw.toFixed(2)),
        comboStep: player.comboStep,
        isDodging: player.isDodging,
        isSpinning: player.isSpinning
      }
    };
  }
  window.game = {
    get state() {
      return buildSnapshot();
    },
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds / (1 / 60)));
      for (let i = 0; i < steps; i++) {
        stepSimulation(1 / 60);
      }
      composer.render();
    },
    pause() {
      paused = true;
    },
    resume() {
      paused = false;
    },
    warpTo(x, y, z) {
      player.warpTo(x, y, z);
      camLookTarget.set(x, y + 1.35, z);
    },
    setEra(next) {
      switchEra(next);
    },
    collectFragment(id) {
      collectFragment(id);
    }
  };
  const timer = new THREE5.Timer();
  const animate = (now) => {
    requestAnimationFrame(animate);
    timer.update(now);
    const dt = Math.min(0.05, Math.max(1e-3, timer.getDelta()));
    stepSimulation(dt);
    composer.render();
  };
  requestAnimationFrame(animate);
}
bootstrap().catch((err) => {
  console.error("Failed to bootstrap \u6642\u3092\u523B\u3080\u9B54\u5C0E\u7D00\u884C:", err);
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvdmZ4LnRzIiwgIi4uL3NyYy93b3JsZC50cyIsICIuLi9zcmMvZW5lbWllcy50cyIsICIuLi9zcmMvcGxheWVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBFZmZlY3RDb21wb3NlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9FZmZlY3RDb21wb3Nlci5qcyc7XG5pbXBvcnQgeyBSZW5kZXJQYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL1JlbmRlclBhc3MuanMnO1xuaW1wb3J0IHsgVW5yZWFsQmxvb21QYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL1VucmVhbEJsb29tUGFzcy5qcyc7XG5pbXBvcnQgeyBPdXRwdXRQYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL091dHB1dFBhc3MuanMnO1xuaW1wb3J0IFJBUElFUiBmcm9tICdAZGltZm9yZ2UvcmFwaWVyM2QtY29tcGF0JztcblxuaW1wb3J0IHR5cGUgeyBFcmEsIEdhbWVTY3JlZW4sIEdhbWVTdGF0ZVNuYXBzaG90LCBJc2xhbmRJZCwgUnVuZVBpbGxhciB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgbG9hZFNhdmVEYXRhLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlUHJvZ3Jlc3MsIHVwZGF0ZVRvdWNoQ29udHJvbHMsIHR5cGUgU2F2ZURhdGEgfSBmcm9tICcuL3BsYXRmb3JtJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgVmZ4TWFuYWdlciB9IGZyb20gJy4vdmZ4JztcbmltcG9ydCB7IEdhbWVXb3JsZCwgSVNMQU5EX0RFRlMsIGxvYWRBbGxBc3NldHMgfSBmcm9tICcuL3dvcmxkJztcbmltcG9ydCB7IEVuZW15TWFuYWdlciB9IGZyb20gJy4vZW5lbWllcyc7XG5pbXBvcnQgeyBQbGF5ZXJDb250cm9sbGVyLCB0eXBlIFBsYXllcklucHV0U3RhdGUgfSBmcm9tICcuL3BsYXllcic7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XG4gIGNvbnN0IGZ4TGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZngtbGF5ZXInKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgaHVkTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxheWVyJykgYXMgSFRNTEVsZW1lbnQ7XG5cbiAgY29uc3QgdGl0bGVTY3JlZW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtc2NyZWVuJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGdhbWVvdmVyU2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXNjcmVlbicpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCB2aWN0b3J5U2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpY3Rvcnktc2NyZWVuJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IHZpY3RvcnlTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpY3Rvcnktc3VtbWFyeScpIGFzIEhUTUxFbGVtZW50O1xuXG4gIGNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXJ0LWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCByZXRyeUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXRyeS1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgY29udGludWVFeHBsb3JlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRpbnVlLWV4cGxvcmUtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIGNvbnN0IG5ld0pvdXJuZXlCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmV3LWpvdXJuZXktYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3QgaHBGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hwLWZpbGwnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgaHBUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hwLXRleHQnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgcnVuZUZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncnVuZS1maWxsJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IHJ1bmVUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3J1bmUtdGV4dCcpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBmcmFnQ291bnRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmcmFnLWNvdW50JykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGZyYWdQaXBzID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcjZnJhZy1kb3RzIC5mcmFnLXBpcCcpKSBhcyBIVE1MRWxlbWVudFtdO1xuXG4gIGNvbnN0IGVyYUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlcmEtdG9nZ2xlLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBlcmFMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlcmEtbGFiZWwnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3Qgb2JqZWN0aXZlVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmplY3RpdmUtdGV4dCcpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBtdXRlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ211dGUtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIGNvbnN0IGNhbVJlc2V0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbS1yZXNldC1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgdG9hc3RCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYmFubmVyJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGludGVyYWN0UHJvbXB0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ludGVyYWN0LXByb21wdCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0IHNhdmVEYXRhOiBTYXZlRGF0YSA9IGF3YWl0IGxvYWRTYXZlRGF0YSgpO1xuICBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZE1hbmFnZXIoc2F2ZURhdGEubXV0ZWQpO1xuICBtdXRlQnRuLnRleHRDb250ZW50ID0gc291bmQuaXNNdXRlZCgpID8gJ1x1OTdGM1x1NThGMCBPRkYnIDogJ1x1OTdGM1x1NThGMCBPTic7XG5cbiAgLy8gUmVuZGVyZXIgJiBQb3N0LVByb2Nlc3NpbmdcbiAgY29uc3QgcmVuZGVyZXIgPSBuZXcgVEhSRUUuV2ViR0xSZW5kZXJlcih7IGNhbnZhcywgYW50aWFsaWFzOiB0cnVlLCBwb3dlclByZWZlcmVuY2U6ICdoaWdoLXBlcmZvcm1hbmNlJyB9KTtcbiAgcmVuZGVyZXIuc2V0UGl4ZWxSYXRpbyhNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKSk7XG4gIHJlbmRlcmVyLm91dHB1dENvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgcmVuZGVyZXIudG9uZU1hcHBpbmcgPSBUSFJFRS5BQ0VTRmlsbWljVG9uZU1hcHBpbmc7XG4gIHJlbmRlcmVyLnRvbmVNYXBwaW5nRXhwb3N1cmUgPSAxLjA1O1xuICByZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCA9IHRydWU7XG4gIHJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gIGNvbnN0IHNjZW5lID0gbmV3IFRIUkVFLlNjZW5lKCk7XG4gIHNjZW5lLmJhY2tncm91bmQgPSBuZXcgVEhSRUUuQ29sb3IoMHhjOTg4NmIpO1xuICBzY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nRXhwMigweGM5ODg2YiwgMC4wMDgyKTtcbiAgY29uc3QgY2FtZXJhID0gbmV3IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhKDUyLCAxNiAvIDksIDAuMiwgMjIwKTtcblxuICBjb25zdCBjb21wb3NlciA9IG5ldyBFZmZlY3RDb21wb3NlcihyZW5kZXJlcik7XG4gIGNvbnN0IHJlbmRlclBhc3MgPSBuZXcgUmVuZGVyUGFzcyhzY2VuZSwgY2FtZXJhKTtcbiAgY29uc3QgYmxvb21QYXNzID0gbmV3IFVucmVhbEJsb29tUGFzcyhuZXcgVEhSRUUuVmVjdG9yMig4MDAsIDYwMCksIDAuMjgsIDAuNDUsIDAuODgpO1xuICBjb25zdCBvdXRwdXRQYXNzID0gbmV3IE91dHB1dFBhc3MoKTtcbiAgY29tcG9zZXIuYWRkUGFzcyhyZW5kZXJQYXNzKTtcbiAgY29tcG9zZXIuYWRkUGFzcyhibG9vbVBhc3MpO1xuICBjb21wb3Nlci5hZGRQYXNzKG91dHB1dFBhc3MpO1xuXG4gIGxldCB2aWV3cG9ydFcgPSB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgbGV0IHZpZXdwb3J0SCA9IHdpbmRvdy5pbm5lckhlaWdodDtcbiAgY29uc3QgaGFuZGxlUmVzaXplID0gKCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IHBhcmVudCA9IGNhbnZhcy5wYXJlbnRFbGVtZW50O1xuICAgIHZpZXdwb3J0VyA9IHBhcmVudCA/IHBhcmVudC5jbGllbnRXaWR0aCA6IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIHZpZXdwb3J0SCA9IHBhcmVudCA/IHBhcmVudC5jbGllbnRIZWlnaHQgOiB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgY2FtZXJhLmFzcGVjdCA9IE1hdGgubWF4KDAuNCwgdmlld3BvcnRXIC8gTWF0aC5tYXgoMSwgdmlld3BvcnRIKSk7XG4gICAgY2FtZXJhLnVwZGF0ZVByb2plY3Rpb25NYXRyaXgoKTtcbiAgICByZW5kZXJlci5zZXRTaXplKHZpZXdwb3J0Vywgdmlld3BvcnRILCBmYWxzZSk7XG4gICAgY29tcG9zZXIuc2V0U2l6ZSh2aWV3cG9ydFcsIHZpZXdwb3J0SCk7XG4gICAgYmxvb21QYXNzLnNldFNpemUodmlld3BvcnRXLCB2aWV3cG9ydEgpO1xuICB9O1xuICBoYW5kbGVSZXNpemUoKTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIGhhbmRsZVJlc2l6ZSk7XG5cbiAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gUmVuZGVyIGluaXRpYWwgc2t5IGZyYW1lIGltbWVkaWF0ZWx5IGFuZCBxdWV1ZSBlYXJseSBTdGFydCBjbGlja3Mgd2hpbGUgV0FTTS9HTEJzIGxvYWRcbiAgY29tcG9zZXIucmVuZGVyKCk7XG4gIGxldCBzdGFydFF1ZXVlZEJlZm9yZUxvYWQgPSBmYWxzZTtcbiAgbGV0IHJlYWR5VG9QbGF5ID0gZmFsc2U7XG4gIGNvbnN0IG9uRWFybHlTdGFydENsaWNrID0gKCk6IHZvaWQgPT4ge1xuICAgIHNvdW5kLnVubG9jaygpO1xuICAgIGlmICghcmVhZHlUb1BsYXkpIHtcbiAgICAgIHN0YXJ0UXVldWVkQmVmb3JlTG9hZCA9IHRydWU7XG4gICAgICBzdGFydEJ0bi50ZXh0Q29udGVudCA9ICdcdThBQURcdTMwN0ZcdThGQkNcdTMwN0ZcdTRFMkRcdTIwMjYnO1xuICAgIH1cbiAgfTtcbiAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvbkVhcmx5U3RhcnRDbGljayk7XG4gIHRpdGxlU2NyZWVuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25FYXJseVN0YXJ0Q2xpY2spO1xuXG4gIC8vIEluaXQgUmFwaWVyIFdBU00gKyBMb2FkIDNEIE1vZGVscyAmIFRleHR1cmVzXG4gIGF3YWl0IFJBUElFUi5pbml0KCk7XG4gIGNvbnN0IFt7IG1vZGVscywgdGV4dHVyZXMgfV0gPSBhd2FpdCBQcm9taXNlLmFsbChbbG9hZEFsbEFzc2V0cygpXSk7XG4gIHJlYWR5VG9QbGF5ID0gdHJ1ZTtcbiAgc3RhcnRCdG4udGV4dENvbnRlbnQgPSAnXHU1MTkyXHU5NjdBXHUzMDkyXHUzMDZGXHUzMDU4XHUzMDgxXHUzMDhCJztcblxuICBjb25zdCBwaHlzaWNzV29ybGQgPSBuZXcgUkFQSUVSLldvcmxkKHsgeDogMCwgeTogLTkuODEsIHo6IDAgfSk7XG4gIGNvbnN0IHZmeCA9IG5ldyBWZnhNYW5hZ2VyKHNjZW5lLCBmeExheWVyKTtcbiAgY29uc3Qgd29ybGQgPSBuZXcgR2FtZVdvcmxkKHNjZW5lLCBSQVBJRVIsIHBoeXNpY3NXb3JsZCwgbW9kZWxzLCB0ZXh0dXJlcyk7XG4gIGNvbnN0IGVuZW1pZXMgPSBuZXcgRW5lbXlNYW5hZ2VyKHNjZW5lLCBtb2RlbHMsIHZmeCwgc291bmQpO1xuICBjb25zdCBwbGF5ZXIgPSBuZXcgUGxheWVyQ29udHJvbGxlcihzY2VuZSwgbW9kZWxzLmhlcm8sIFJBUElFUiwgcGh5c2ljc1dvcmxkLCB2ZngsIHNvdW5kLCBlbmVtaWVzKTtcblxuICAvLyBHYW1lIFNlc3Npb24gU3RhdGVcbiAgbGV0IHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIGxldCBlcmE6IEVyYSA9ICdwYXN0JztcbiAgbGV0IHBhdXNlZCA9IGZhbHNlO1xuICBsZXQgc2NvcmUgPSAwO1xuICBsZXQgbGl2ZXMgPSAzO1xuICBsZXQgZW5lbWllc0RlZmVhdGVkID0gMDtcbiAgbGV0IHRpbWVDb21wYXNzQXR0dW5lZCA9IGZhbHNlO1xuICBsZXQgdmljdG9yeVNob3duID0gZmFsc2U7XG4gIGxldCBlbGFwc2VkID0gMDtcbiAgY29uc3QgcmVzdG9yZWRJc2xhbmRzID0gbmV3IFNldDxJc2xhbmRJZD4oKTtcblxuICAvLyBDYW1lcmEgc3RhdGVcbiAgbGV0IGNhbVlhdyA9IDA7IC8vIGJlaGluZCBwbGF5ZXIgbG9va2luZyAtWlxuICBsZXQgY2FtUGl0Y2ggPSAwLjQ4O1xuICBsZXQgY2FtRGlzdCA9IDkuNDtcbiAgY29uc3QgY2FtTG9va1RhcmdldCA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG5cbiAgLy8gVG9hc3QgdGltZXJcbiAgbGV0IHRvYXN0VGltZXIgPSAwO1xuICBjb25zdCBzaG93VG9hc3QgPSAobXNnOiBzdHJpbmcsIGR1ciA9IDMuMik6IHZvaWQgPT4ge1xuICAgIHRvYXN0QmFubmVyLnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRvYXN0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0b2FzdFRpbWVyID0gZHVyO1xuICB9O1xuXG4gIC8vIElucHV0IFRyYWNraW5nXG4gIGNvbnN0IGtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgbGV0IHF1ZXVlZEF0dGFjayA9IGZhbHNlO1xuICBsZXQgcXVldWVkU3BpbiA9IGZhbHNlO1xuICBsZXQgcXVldWVkRG9kZ2UgPSBmYWxzZTtcbiAgbGV0IHF1ZXVlZFRyYW5zZm9ybSA9IGZhbHNlO1xuICBsZXQgcXVldWVkVGltZVNoaWZ0ID0gZmFsc2U7XG5cbiAgY29uc3Qgc3dpdGNoRXJhID0gKG5leHRFcmE/OiBFcmEpOiB2b2lkID0+IHtcbiAgICBlcmEgPSBuZXh0RXJhID8/IChlcmEgPT09ICdwYXN0JyA/ICdwcmVzZW50JyA6ICdwYXN0Jyk7XG4gICAgdGltZUNvbXBhc3NBdHR1bmVkID0gdHJ1ZTtcbiAgICB3b3JsZC5zZXRFcmEoZXJhKTtcbiAgICBzb3VuZC5wbGF5KCd0aW1lX3NoaWZ0JywgMC42NSk7XG4gICAgdmZ4LnNwYXduUHVsc2VSaW5nKHBsYXllci5wb3MsIGVyYSA9PT0gJ3ByZXNlbnQnID8gMHhmZmUwNjYgOiAweGM3N2RmZiwgNi4wLCAwLjcpO1xuICAgIHNob3dUb2FzdChcbiAgICAgIGVyYSA9PT0gJ3ByZXNlbnQnXG4gICAgICAgID8gJ1x1NzNGRVx1NTcyOFx1RkYxQVx1NTE4RFx1NzUxRlx1MzA2RVx1NjY0Mlx1NEVFM1x1MzA3OFx1NzlGQlx1ODg0Q1x1MzA1N1x1MzA1Rlx1RkYwMVx1NkE0Qlx1MzA4NFx1ODJCMVx1MzAwNVx1MzA0Q1x1NTlGRlx1MzA5Mlx1NzNGRVx1MzA1OVx1RkYwMSdcbiAgICAgICAgOiAnXHU5MDRFXHU1M0JCXHVGRjFBXHU1RDI5XHU1OENBXHUzMDZFXHU2NjQyXHU0RUUzXHUzMDc4XHU3OUZCXHU4ODRDXHUzMDU3XHUzMDVGXHVGRjAxXHU1M0U0XHU0RUUzXHUzMDZFXHU4QTY2XHU3REY0XHUzMDRDXHU1OUZGXHUzMDkyXHU3M0ZFXHUzMDU5XHVGRjAxJyxcbiAgICApO1xuICAgIHVwZGF0ZUh1ZCgpO1xuICB9O1xuXG4gIGNvbnN0IHJlc3RvcmVTaHJpbmUgPSAoc2hyaW5lSWQ6IElzbGFuZElkKTogdm9pZCA9PiB7XG4gICAgY29uc3Qgc2hyaW5lID0gd29ybGQuc2hyaW5lcy5maW5kKChzKSA9PiBzLmlkID09PSBzaHJpbmVJZCk7XG4gICAgaWYgKCFzaHJpbmUpIHJldHVybjtcbiAgICBjb25zdCBmaXJzdFRpbWUgPSAhc2hyaW5lLnJlc3RvcmVkO1xuICAgIHNocmluZS5yZXN0b3JlZCA9IHRydWU7XG4gICAgcmVzdG9yZWRJc2xhbmRzLmFkZChzaHJpbmVJZCk7XG4gICAgdGltZUNvbXBhc3NBdHR1bmVkID0gdHJ1ZTtcbiAgICBwbGF5ZXIuaHAgPSBNYXRoLm1pbihwbGF5ZXIubWF4SHAsIHBsYXllci5ocCArIDM1KTtcbiAgICBwbGF5ZXIucnVuZUVuZXJneSA9IHBsYXllci5tYXhSdW5lRW5lcmd5O1xuXG4gICAgaWYgKGZpcnN0VGltZSkge1xuICAgICAgc2NvcmUgKz0gMTUwO1xuICAgICAgc291bmQucGxheSgncmVzdG9yZV9jaGltZScsIDAuNzIpO1xuICAgICAgdmZ4LnNwYXduUHVsc2VSaW5nKHNocmluZS5wb3MsIDB4ZmZlMDY2LCA1LjUsIDAuNzUpO1xuICAgICAgdmZ4LnNwYXduQnVyc3Qoc2hyaW5lLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAyLjAsIDApKSwgMHhmZmUwNjYsIDE2LCA2LjApO1xuICAgICAgc2hvd1RvYXN0KGAke3NocmluZS5uYW1lSmF9XHUzMDkyXHU0RkVFXHU1RkE5XHUzMDU3XHUzMDVGXHVGRjAxXHU0RjUzXHU1MjlCXHUzMDRDXHU1NkRFXHU1RkE5XHUzMDU3XHUzMDAxXHU2NjQyXHUzMDZFXHU1MTcxXHU5Q0Y0XHUzMDRDXHU2REYxXHUzMDdFXHUzMDYzXHUzMDVGXHVGRjAxYCk7XG4gICAgICBpZiAoZXJhID09PSAncGFzdCcpIHtcbiAgICAgICAgc3dpdGNoRXJhKCdwcmVzZW50Jyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHN3aXRjaEVyYSgpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCB0cmlnZ2VyVGVycmFpblRyYW5zZm9ybSA9ICgpOiB2b2lkID0+IHtcbiAgICAvLyBDaGVjayBuZWFyZXN0IFJ1bmVQaWxsYXIgd2l0aGluIDUuOG1cbiAgICBsZXQgYmVzdFBpbGxhcjogUnVuZVBpbGxhciB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IDUuODtcbiAgICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQucGlsbGFycykge1xuICAgICAgY29uc3QgcFBvcyA9IHAuZ3JvdXAucG9zaXRpb247XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChwbGF5ZXIucG9zLnggLSBwUG9zLngsIHBsYXllci5wb3MueiAtIHBQb3Mueik7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgYmVzdFBpbGxhciA9IHA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGJlc3RQaWxsYXIpIHtcbiAgICAgIGJlc3RQaWxsYXIuaXNBY3RpdmF0ZWQgPSAhYmVzdFBpbGxhci5pc0FjdGl2YXRlZDtcbiAgICAgIHBsYXllci50cmlnZ2VyVHJhbnNmb3JtUG9zZSgpO1xuICAgICAgc291bmQucGxheSgncnVuZV9zaGlmdCcsIDAuNyk7XG4gICAgICB2Znguc3Bhd25QdWxzZVJpbmcoYmVzdFBpbGxhci5ncm91cC5wb3NpdGlvbiwgMHg1N2U2ZmYsIDMuOCwgMC41KTtcbiAgICAgIHNob3dUb2FzdChcbiAgICAgICAgYmVzdFBpbGxhci5pc0FjdGl2YXRlZFxuICAgICAgICAgID8gYFx1MzBFQlx1MzBGQ1x1MzBGM1x1NzY3QVx1NTJENVx1RkYwMVx1MzAwQyR7YmVzdFBpbGxhci5sYWJlbH1cdTMwMERcdTMwNENcdTMwNUJcdTMwOEFcdTRFMEFcdTMwNENcdTMwNjNcdTMwNUZcdUZGMDFgXG4gICAgICAgICAgOiBgXHUzMDBDJHtiZXN0UGlsbGFyLmxhYmVsfVx1MzAwRFx1MzA5Mlx1NTE0M1x1MzA2RVx1NEY0RFx1N0Y2RVx1MzA3OFx1NjIzQlx1MzA1N1x1MzA1RmAsXG4gICAgICAgIDIuNCxcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gT3RoZXJ3aXNlIGNoZWNrIG5lYXJieSBTaHJpbmUgd2l0aGluIDQuNm1cbiAgICBmb3IgKGNvbnN0IHMgb2Ygd29ybGQuc2hyaW5lcykge1xuICAgICAgY29uc3QgZCA9IHBsYXllci5wb3MuZGlzdGFuY2VUbyhzLnBvcyk7XG4gICAgICBpZiAoZCA8IDQuNikge1xuICAgICAgICBwbGF5ZXIudHJpZ2dlclRyYW5zZm9ybVBvc2UoKTtcbiAgICAgICAgcmVzdG9yZVNocmluZShzLmlkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEV2ZW4gaWYgYXdheSBmcm9tIHBpbGxhciwgc3RpbGwgZW1pdCBhIHNtYWxsIHJ1bmUgc2VhcmNoIHB1bHNlXG4gICAgcGxheWVyLnRyaWdnZXJUcmFuc2Zvcm1Qb3NlKCk7XG4gICAgc291bmQucGxheSgncnVuZV9zaGlmdCcsIDAuNDIpO1xuICAgIHNob3dUb2FzdCgnXHU4RkQxXHUzMDRGXHUzMDZCXHU1MkQ1XHUzMDRCXHUzMDVCXHUzMDhCXHU1M0U0XHU0RUUzXHUzMDZFXHU2N0YxXHUzMDRDXHUzMDZBXHUzMDQ0XHUzMDg4XHUzMDQ2XHUzMDYwXHUyMDI2XHVGRjA4XHU5NzUyXHUzMDQ0XHU4RjJBXHUzMDZFXHU3N0YzXHU2N0YxXHUzMDZCXHU4RkQxXHUzMDY1XHUzMDUzXHUzMDQ2XHVGRjA5JywgMi4wKTtcbiAgfTtcblxuICBjb25zdCBjb2xsZWN0RnJhZ21lbnQgPSAoZnJhZ0lkOiBudW1iZXIpOiB2b2lkID0+IHtcbiAgICBjb25zdCBmcmFnID0gd29ybGQuZnJhZ21lbnRzLmZpbmQoKGYpID0+IGYuaWQgPT09IGZyYWdJZCk7XG4gICAgaWYgKCFmcmFnIHx8IGZyYWcuY29sbGVjdGVkKSByZXR1cm47XG4gICAgZnJhZy5jb2xsZWN0ZWQgPSB0cnVlO1xuICAgIGZyYWcuZ3JvdXAudmlzaWJsZSA9IGZhbHNlO1xuICAgIHNjb3JlICs9IDI1MDtcbiAgICBwbGF5ZXIuaHAgPSBNYXRoLm1pbihwbGF5ZXIubWF4SHAsIHBsYXllci5ocCArIDIwKTtcbiAgICBzb3VuZC5wbGF5KCdmcmFnbWVudF9nZXQnLCAwLjc1KTtcbiAgICB2Znguc3Bhd25CdXJzdChmcmFnLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAwLjgsIDApKSwgMHhmZmUwNjYsIDE4LCA2LjIpO1xuICAgIHZmeC5zcGF3blB1bHNlUmluZyhmcmFnLnBvcywgMHhmZmUwNjYsIDQuNSwgMC42KTtcblxuICAgIGNvbnN0IGNvbGxlY3RlZENvdW50ID0gd29ybGQuZnJhZ21lbnRzLmZpbHRlcigoZikgPT4gZi5jb2xsZWN0ZWQpLmxlbmd0aDtcbiAgICBzaG93VG9hc3QoYFx1MzAwQyR7ZnJhZy5uYW1lSmF9XHUzMDBEXHUzMDkyXHU2MjRCXHUzMDZCXHU1MTY1XHUzMDhDXHUzMDVGXHVGRjAxXHVGRjA4JHtjb2xsZWN0ZWRDb3VudH0gLyAke3dvcmxkLmZyYWdtZW50cy5sZW5ndGh9XHVGRjA5YCwgMy42KTtcblxuICAgIGlmIChjb2xsZWN0ZWRDb3VudCA+PSB3b3JsZC5mcmFnbWVudHMubGVuZ3RoICYmICF2aWN0b3J5U2hvd24pIHtcbiAgICAgIHZpY3RvcnlTaG93biA9IHRydWU7XG4gICAgICBzb3VuZC5wbGF5KCdyZXN0b3JlX2NoaW1lJywgMC44KTtcbiAgICAgIHN3aXRjaEVyYSgncHJlc2VudCcpO1xuICAgICAgc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgdXBkYXRlVG91Y2hDb250cm9scyhmYWxzZSk7XG4gICAgICB2aWN0b3J5U3VtbWFyeS50ZXh0Q29udGVudCA9IGBcdTUxNjgke3dvcmxkLmZyYWdtZW50cy5sZW5ndGh9XHUzMDY0XHUzMDZFXHUzMDBDXHU2NjQyXHUzMDZFXHU3N0YzXHU3MjQ4XHUzMDBEXHUzMDkyXHU5NkM2XHUzMDgxXHUzMDAxXHUzMEI5XHUzMEIzXHUzMEEyICR7c2NvcmV9IFx1MzA5Mlx1OTA1NFx1NjIxMFx1RkYwMSBcdTU5MzFcdTMwOEZcdTMwOENcdTMwNUZcdTVDRjZcdTMwMDVcdTMwNkZcdTdGOEVcdTMwNTdcdTMwNDRcdTczRkVcdTU3MjhcdTMwOTJcdTUzRDZcdTMwOEFcdTYyM0JcdTMwNTdcdTMwNUZcdTMwMDJgO1xuICAgICAgdmljdG9yeVNjcmVlbi5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHNhdmVQcm9ncmVzcyh7XG4gICAgICAgIC4uLnNhdmVEYXRhLFxuICAgICAgICBiZXN0U2NvcmU6IE1hdGgubWF4KHNhdmVEYXRhLmJlc3RTY29yZSwgc2NvcmUpLFxuICAgICAgICBsYXN0RXJhOiBlcmEsXG4gICAgICAgIHJlc3RvcmVkSXNsYW5kczogQXJyYXkuZnJvbShyZXN0b3JlZElzbGFuZHMpLFxuICAgICAgICBjb2xsZWN0ZWRGcmFnbWVudHM6IHdvcmxkLmZyYWdtZW50cy5maWx0ZXIoKGYpID0+IGYuY29sbGVjdGVkKS5tYXAoKGYpID0+IGYuaWQpLFxuICAgICAgfSk7XG4gICAgfVxuICAgIHVwZGF0ZUh1ZCgpO1xuICB9O1xuXG4gIC8vIEtleWJvYXJkIExpc3RlbmVyc1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgc291bmQudW5sb2NrKCk7XG4gICAgY29uc3QgY29kZSA9IGUuY29kZTtcbiAgICBrZXlzLmFkZChjb2RlKTtcbiAgICBpZiAoc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGlmIChjb2RlID09PSAnS2V5SicgfHwgY29kZSA9PT0gJ0tleVonKSBxdWV1ZWRBdHRhY2sgPSB0cnVlO1xuICAgIGlmIChjb2RlID09PSAnS2V5SycgfHwgY29kZSA9PT0gJ0tleVgnKSBxdWV1ZWRTcGluID0gdHJ1ZTtcbiAgICBpZiAoY29kZSA9PT0gJ1NwYWNlJyB8fCBjb2RlID09PSAnU2hpZnRMZWZ0JyB8fCBjb2RlID09PSAnU2hpZnRSaWdodCcpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHF1ZXVlZERvZGdlID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKGNvZGUgPT09ICdLZXlFJykgcXVldWVkVHJhbnNmb3JtID0gdHJ1ZTtcbiAgICBpZiAoY29kZSA9PT0gJ0tleVEnKSBxdWV1ZWRUaW1lU2hpZnQgPSB0cnVlO1xuICB9KTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCAoZSkgPT4ge1xuICAgIGtleXMuZGVsZXRlKGUuY29kZSk7XG4gIH0pO1xuXG4gIC8vIFBvaW50ZXIgLyBNb3VzZSBDb250cm9scyBvbiBDYW52YXNcbiAgbGV0IHBvaW50ZXJEb3duID0gZmFsc2U7XG4gIGxldCBwb2ludGVyQnRuID0gMDtcbiAgbGV0IHBvaW50ZXJTdGFydFggPSAwO1xuICBsZXQgcG9pbnRlclN0YXJ0WSA9IDA7XG4gIGxldCBwb2ludGVyTGFzdFggPSAwO1xuICBsZXQgcG9pbnRlckxhc3RZID0gMDtcbiAgbGV0IHBvaW50ZXJNb3ZlZCA9IDA7XG5cbiAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ2NvbnRleHRtZW51JywgKGUpID0+IGUucHJldmVudERlZmF1bHQoKSk7XG4gIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgc291bmQudW5sb2NrKCk7XG4gICAgaWYgKHNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgcG9pbnRlckRvd24gPSB0cnVlO1xuICAgIHBvaW50ZXJCdG4gPSBlLmJ1dHRvbjtcbiAgICBwb2ludGVyU3RhcnRYID0gZS5jbGllbnRYO1xuICAgIHBvaW50ZXJTdGFydFkgPSBlLmNsaWVudFk7XG4gICAgcG9pbnRlckxhc3RYID0gZS5jbGllbnRYO1xuICAgIHBvaW50ZXJMYXN0WSA9IGUuY2xpZW50WTtcbiAgICBwb2ludGVyTW92ZWQgPSAwO1xuICB9KTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCAoZSkgPT4ge1xuICAgIGlmICghcG9pbnRlckRvd24gfHwgc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBkeCA9IGUuY2xpZW50WCAtIHBvaW50ZXJMYXN0WDtcbiAgICBjb25zdCBkeSA9IGUuY2xpZW50WSAtIHBvaW50ZXJMYXN0WTtcbiAgICBwb2ludGVyTGFzdFggPSBlLmNsaWVudFg7XG4gICAgcG9pbnRlckxhc3RZID0gZS5jbGllbnRZO1xuICAgIHBvaW50ZXJNb3ZlZCArPSBNYXRoLmh5cG90KGUuY2xpZW50WCAtIHBvaW50ZXJTdGFydFgsIGUuY2xpZW50WSAtIHBvaW50ZXJTdGFydFkpO1xuICAgIGNhbVlhdyAtPSBkeCAqIDAuMDA1NTtcbiAgICBjYW1QaXRjaCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChjYW1QaXRjaCArIGR5ICogMC4wMDQsIDAuMTgsIDEuMDUpO1xuICB9KTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgKGUpID0+IHtcbiAgICBpZiAoIXBvaW50ZXJEb3duKSByZXR1cm47XG4gICAgcG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICBpZiAoc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAocG9pbnRlck1vdmVkIDwgMTApIHtcbiAgICAgIGlmIChwb2ludGVyQnRuID09PSAyIHx8IGUuYnV0dG9uID09PSAyKSB7XG4gICAgICAgIHF1ZXVlZFNwaW4gPSB0cnVlO1xuICAgICAgfSBlbHNlIGlmIChwb2ludGVyQnRuID09PSAwIHx8IGUuYnV0dG9uID09PSAwKSB7XG4gICAgICAgIHF1ZXVlZEF0dGFjayA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuICB9KTtcblxuICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2hlZWwnLCAoZSkgPT4ge1xuICAgIGNhbURpc3QgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoY2FtRGlzdCArIGUuZGVsdGFZICogMC4wMDYsIDUuNSwgMTYuMCk7XG4gIH0sIHsgcGFzc2l2ZTogdHJ1ZSB9KTtcblxuICAvLyBIVUQgQnV0dG9uIEhhbmRsZXJzXG4gIGNvbnN0IHN0YXJ0R2FtZSA9IChyZXNldFdvcmxkID0gZmFsc2UpOiB2b2lkID0+IHtcbiAgICBzb3VuZC51bmxvY2soKTtcbiAgICBzb3VuZC5wbGF5KCd1aV9jbGljaycsIDAuNik7XG4gICAgaWYgKHJlc2V0V29ybGQpIHtcbiAgICAgIHNjb3JlID0gMDtcbiAgICAgIGxpdmVzID0gMztcbiAgICAgIGVuZW1pZXNEZWZlYXRlZCA9IDA7XG4gICAgICB2aWN0b3J5U2hvd24gPSBmYWxzZTtcbiAgICAgIHRpbWVDb21wYXNzQXR0dW5lZCA9IGZhbHNlO1xuICAgICAgcmVzdG9yZWRJc2xhbmRzLmNsZWFyKCk7XG4gICAgICBlcmEgPSAncGFzdCc7XG4gICAgICB3b3JsZC5zZXRFcmEoJ3Bhc3QnKTtcbiAgICAgIGZvciAoY29uc3QgZiBvZiB3b3JsZC5mcmFnbWVudHMpIHtcbiAgICAgICAgZi5jb2xsZWN0ZWQgPSBmYWxzZTtcbiAgICAgICAgZi5ncm91cC52aXNpYmxlID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGZvciAoY29uc3QgcyBvZiB3b3JsZC5zaHJpbmVzKSBzLnJlc3RvcmVkID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQucGlsbGFycykge1xuICAgICAgICBwLmlzQWN0aXZhdGVkID0gZmFsc2U7XG4gICAgICAgIHAucHJvZ3Jlc3MgPSAwO1xuICAgICAgICBwLmdyb3VwLnBvc2l0aW9uLmNvcHkocC5iYXNlUG9zKTtcbiAgICAgICAgcC5ib2R5LnNldE5leHRLaW5lbWF0aWNUcmFuc2xhdGlvbih7IHg6IHAuYmFzZVBvcy54LCB5OiBwLmJhc2VQb3MueSwgejogcC5iYXNlUG9zLnogfSk7XG4gICAgICB9XG4gICAgICBlbmVtaWVzLnNwYXduQWxsKCk7XG4gICAgICBwbGF5ZXIucmVzZXRGb3JOZXdSdW4oKTtcbiAgICAgIGNhbVlhdyA9IDA7XG4gICAgfVxuICAgIHNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aXRsZVNjcmVlbi5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBnYW1lb3ZlclNjcmVlbi5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB2aWN0b3J5U2NyZWVuLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGh1ZExheWVyLnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gICAgdXBkYXRlVG91Y2hDb250cm9scyh0cnVlLCAoZHgsIGR5KSA9PiB7XG4gICAgICBjYW1ZYXcgLT0gZHggKiAwLjAwNjtcbiAgICAgIGNhbVBpdGNoID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKGNhbVBpdGNoICsgZHkgKiAwLjAwNCwgMC4xOCwgMS4wNSk7XG4gICAgfSk7XG4gICAgc2hvd1RvYXN0KCdcdTc2RUVcdTMwNkVcdTUyNERcdTMwNkVcdTMwMENcdTY2NDJcdTMwNkVcdTc5NkRcdTU4QzdcdTMwMERcdTMwODRcdTk3NTJcdTMwNDRcdTY3RjFcdTMwOTJbRV1cdTMwNjdcdThBQkZcdTMwNzlcdTMwNjZcdTMwN0ZcdTMwODhcdTMwNDZcdUZGMDEnLCAzLjQpO1xuICAgIHVwZGF0ZUh1ZCgpO1xuICB9O1xuXG4gIHN0YXJ0QnRuLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25FYXJseVN0YXJ0Q2xpY2spO1xuICB0aXRsZVNjcmVlbi5yZW1vdmVFdmVudExpc3RlbmVyKCdjbGljaycsIG9uRWFybHlTdGFydENsaWNrKTtcbiAgY29uc3QgaGFuZGxlU3RhcnRBY3Rpb24gPSAoZTogRXZlbnQpOiB2b2lkID0+IHtcbiAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIGlmIChzY3JlZW4gPT09ICd0aXRsZScpIHN0YXJ0R2FtZSh0cnVlKTtcbiAgfTtcbiAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBoYW5kbGVTdGFydEFjdGlvbik7XG4gIHRpdGxlU2NyZWVuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgaGFuZGxlU3RhcnRBY3Rpb24pO1xuICBpZiAoc3RhcnRRdWV1ZWRCZWZvcmVMb2FkKSB7XG4gICAgc3RhcnRHYW1lKHRydWUpO1xuICB9XG4gIHJldHJ5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJywgMC42KTtcbiAgICBwbGF5ZXIuaHAgPSBwbGF5ZXIubWF4SHA7XG4gICAgcGxheWVyLnJ1bmVFbmVyZ3kgPSBwbGF5ZXIubWF4UnVuZUVuZXJneTtcbiAgICBwbGF5ZXIud2FycFRvKDAsIDAuMTUsIDcuOCwgTWF0aC5QSSk7XG4gICAgY2FtWWF3ID0gMDtcbiAgICBzY3JlZW4gPSAncGxheWluZyc7XG4gICAgZ2FtZW92ZXJTY3JlZW4uY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdXBkYXRlVG91Y2hDb250cm9scyh0cnVlLCAoZHgsIGR5KSA9PiB7XG4gICAgICBjYW1ZYXcgLT0gZHggKiAwLjAwNjtcbiAgICAgIGNhbVBpdGNoID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKGNhbVBpdGNoICsgZHkgKiAwLjAwNCwgMC4xOCwgMS4wNSk7XG4gICAgfSk7XG4gICAgdXBkYXRlSHVkKCk7XG4gIH0pO1xuICBjb250aW51ZUV4cGxvcmVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgc291bmQucGxheSgndWlfY2xpY2snLCAwLjYpO1xuICAgIHNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB2aWN0b3J5U2NyZWVuLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHVwZGF0ZVRvdWNoQ29udHJvbHModHJ1ZSwgKGR4LCBkeSkgPT4ge1xuICAgICAgY2FtWWF3IC09IGR4ICogMC4wMDY7XG4gICAgICBjYW1QaXRjaCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChjYW1QaXRjaCArIGR5ICogMC4wMDQsIDAuMTgsIDEuMDUpO1xuICAgIH0pO1xuICB9KTtcbiAgbmV3Sm91cm5leUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHN0YXJ0R2FtZSh0cnVlKSk7XG5cbiAgZXJhQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIHNvdW5kLnVubG9jaygpO1xuICAgIGlmIChzY3JlZW4gPT09ICdwbGF5aW5nJykgc3dpdGNoRXJhKCk7XG4gIH0pO1xuICBtdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIHNvdW5kLnVubG9jaygpO1xuICAgIGNvbnN0IG11dGVkID0gc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgIG11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdTk3RjNcdTU4RjAgT0ZGJyA6ICdcdTk3RjNcdTU4RjAgT04nO1xuICAgIHNhdmVEYXRhLm11dGVkID0gbXV0ZWQ7XG4gICAgc2F2ZVByb2dyZXNzKHNhdmVEYXRhKTtcbiAgfSk7XG4gIGNhbVJlc2V0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIHNvdW5kLnBsYXkoJ3VpX2NsaWNrJywgMC41KTtcbiAgICBjYW1ZYXcgPSBwbGF5ZXIueWF3ICsgTWF0aC5QSTtcbiAgICBjYW1QaXRjaCA9IDAuNDg7XG4gIH0pO1xuICBpbnRlcmFjdFByb21wdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICBzb3VuZC51bmxvY2soKTtcbiAgICBpZiAoc2NyZWVuID09PSAncGxheWluZycpIHF1ZXVlZFRyYW5zZm9ybSA9IHRydWU7XG4gIH0pO1xuXG4gIC8vIEF1dG9TYXZlXG4gIHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gKHtcbiAgICAuLi5zYXZlRGF0YSxcbiAgICBiZXN0U2NvcmU6IE1hdGgubWF4KHNhdmVEYXRhLmJlc3RTY29yZSwgc2NvcmUpLFxuICAgIG11dGVkOiBzb3VuZC5pc011dGVkKCksXG4gICAgbGFzdEVyYTogZXJhLFxuICAgIHJlc3RvcmVkSXNsYW5kczogQXJyYXkuZnJvbShyZXN0b3JlZElzbGFuZHMpLFxuICAgIGNvbGxlY3RlZEZyYWdtZW50czogd29ybGQuZnJhZ21lbnRzLmZpbHRlcigoZikgPT4gZi5jb2xsZWN0ZWQpLm1hcCgoZikgPT4gZi5pZCksXG4gIH0pKTtcblxuICBmdW5jdGlvbiByZWFkSW5wdXQoKTogUGxheWVySW5wdXRTdGF0ZSB7XG4gICAgbGV0IG1vdmVYID0gMDtcbiAgICBsZXQgbW92ZVogPSAwO1xuICAgIGlmIChrZXlzLmhhcygnS2V5QScpIHx8IGtleXMuaGFzKCdBcnJvd0xlZnQnKSkgbW92ZVggLT0gMTtcbiAgICBpZiAoa2V5cy5oYXMoJ0tleUQnKSB8fCBrZXlzLmhhcygnQXJyb3dSaWdodCcpKSBtb3ZlWCArPSAxO1xuICAgIGlmIChrZXlzLmhhcygnS2V5VycpIHx8IGtleXMuaGFzKCdBcnJvd1VwJykpIG1vdmVaIC09IDE7XG4gICAgaWYgKGtleXMuaGFzKCdLZXlTJykgfHwga2V5cy5oYXMoJ0Fycm93RG93bicpKSBtb3ZlWiArPSAxO1xuXG4gICAgLy8gSGFyZHdhcmUgR2FtZXBhZCBzdXBwb3J0XG4gICAgbGV0IGdwQXR0YWNrID0gZmFsc2U7XG4gICAgbGV0IGdwU3BpbiA9IGZhbHNlO1xuICAgIGxldCBncERvZGdlID0gZmFsc2U7XG4gICAgbGV0IGdwVHJhbnNmb3JtID0gZmFsc2U7XG4gICAgbGV0IGdwVGltZSA9IGZhbHNlO1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGZvciAoY29uc3QgZ3Agb2YgcGFkcykge1xuICAgICAgaWYgKCFncCkgY29udGludWU7XG4gICAgICBpZiAoTWF0aC5hYnMoZ3AuYXhlc1swXSA/PyAwKSA+IDAuMikgbW92ZVggKz0gZ3AuYXhlc1swXTtcbiAgICAgIGlmIChNYXRoLmFicyhncC5heGVzWzFdID8/IDApID4gMC4yKSBtb3ZlWiArPSBncC5heGVzWzFdO1xuICAgICAgaWYgKGdwLmJ1dHRvbnNbMl0/LnByZXNzZWQpIGdwQXR0YWNrID0gdHJ1ZTsgLy8gWCAvIFNxdWFyZVxuICAgICAgaWYgKGdwLmJ1dHRvbnNbM10/LnByZXNzZWQpIGdwU3BpbiA9IHRydWU7IC8vIFkgLyBUcmlhbmdsZVxuICAgICAgaWYgKGdwLmJ1dHRvbnNbMF0/LnByZXNzZWQpIGdwRG9kZ2UgPSB0cnVlOyAvLyBBIC8gQ3Jvc3NcbiAgICAgIGlmIChncC5idXR0b25zWzFdPy5wcmVzc2VkKSBncFRyYW5zZm9ybSA9IHRydWU7IC8vIEIgLyBDaXJjbGVcbiAgICAgIGlmIChncC5idXR0b25zWzRdPy5wcmVzc2VkIHx8IGdwLmJ1dHRvbnNbNV0/LnByZXNzZWQpIGdwVGltZSA9IHRydWU7XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjb25zdCByZXM6IFBsYXllcklucHV0U3RhdGUgPSB7XG4gICAgICBtb3ZlWDogVEhSRUUuTWF0aFV0aWxzLmNsYW1wKG1vdmVYLCAtMSwgMSksXG4gICAgICBtb3ZlWjogVEhSRUUuTWF0aFV0aWxzLmNsYW1wKG1vdmVaLCAtMSwgMSksXG4gICAgICBhdHRhY2tQcmVzc2VkOiBxdWV1ZWRBdHRhY2sgfHwgZ3BBdHRhY2ssXG4gICAgICBzcGluUHJlc3NlZDogcXVldWVkU3BpbiB8fCBncFNwaW4sXG4gICAgICBkb2RnZVByZXNzZWQ6IHF1ZXVlZERvZGdlIHx8IGdwRG9kZ2UsXG4gICAgICB0cmFuc2Zvcm1QcmVzc2VkOiBxdWV1ZWRUcmFuc2Zvcm0gfHwgZ3BUcmFuc2Zvcm0sXG4gICAgICB0aW1lU2hpZnRQcmVzc2VkOiBxdWV1ZWRUaW1lU2hpZnQgfHwgZ3BUaW1lLFxuICAgIH07XG4gICAgcXVldWVkQXR0YWNrID0gZmFsc2U7XG4gICAgcXVldWVkU3BpbiA9IGZhbHNlO1xuICAgIHF1ZXVlZERvZGdlID0gZmFsc2U7XG4gICAgcXVldWVkVHJhbnNmb3JtID0gZmFsc2U7XG4gICAgcXVldWVkVGltZVNoaWZ0ID0gZmFsc2U7XG4gICAgcmV0dXJuIHJlcztcbiAgfVxuXG4gIGZ1bmN0aW9uIHVwZGF0ZUh1ZCgpOiB2b2lkIHtcbiAgICBocEZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCAocGxheWVyLmhwIC8gcGxheWVyLm1heEhwKSAqIDEwMCl9JWA7XG4gICAgaHBUZXh0LnRleHRDb250ZW50ID0gYCR7TWF0aC5jZWlsKHBsYXllci5ocCl9LyR7cGxheWVyLm1heEhwfWA7XG4gICAgcnVuZUZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCAocGxheWVyLnJ1bmVFbmVyZ3kgLyBwbGF5ZXIubWF4UnVuZUVuZXJneSkgKiAxMDApfSVgO1xuICAgIHJ1bmVUZXh0LnRleHRDb250ZW50ID0gYCR7TWF0aC5mbG9vcihwbGF5ZXIucnVuZUVuZXJneSl9YDtcblxuICAgIGNvbnN0IGNvbGxlY3RlZENvdW50ID0gd29ybGQuZnJhZ21lbnRzLmZpbHRlcigoZikgPT4gZi5jb2xsZWN0ZWQpLmxlbmd0aDtcbiAgICBmcmFnQ291bnRFbC50ZXh0Q29udGVudCA9IGAke2NvbGxlY3RlZENvdW50fSAvICR7d29ybGQuZnJhZ21lbnRzLmxlbmd0aH1gO1xuICAgIGZyYWdQaXBzLmZvckVhY2goKHBpcCwgaWR4KSA9PiB7XG4gICAgICBwaXAuY2xhc3NMaXN0LnRvZ2dsZSgnY29sbGVjdGVkJywgQm9vbGVhbih3b3JsZC5mcmFnbWVudHNbaWR4XT8uY29sbGVjdGVkKSk7XG4gICAgfSk7XG5cbiAgICBpZiAoZXJhID09PSAncHJlc2VudCcpIHtcbiAgICAgIGVyYUJ0bi5jbGFzc0xpc3QucmVtb3ZlKCdwYXN0Jyk7XG4gICAgICBlcmFCdG4uY2xhc3NMaXN0LmFkZCgncHJlc2VudCcpO1xuICAgICAgZXJhTGFiZWwudGV4dENvbnRlbnQgPSAnXHU3M0ZFXHU1NzI4XHVGRjFBXHU1MThEXHU3NTFGXHUzMDZFXHU2NjQyXHU0RUUzJztcbiAgICB9IGVsc2Uge1xuICAgICAgZXJhQnRuLmNsYXNzTGlzdC5yZW1vdmUoJ3ByZXNlbnQnKTtcbiAgICAgIGVyYUJ0bi5jbGFzc0xpc3QuYWRkKCdwYXN0Jyk7XG4gICAgICBlcmFMYWJlbC50ZXh0Q29udGVudCA9ICdcdTkwNEVcdTUzQkJcdUZGMUFcdTVEMjlcdTU4Q0FcdTMwNkVcdTY2NDJcdTRFRTMnO1xuICAgIH1cblxuICAgIGNvbnN0IGlzbElkID0gd29ybGQuZ2V0SXNsYW5kQXQocGxheWVyLnBvcyk7XG4gICAgY29uc3QgaXNsRGVmID0gSVNMQU5EX0RFRlMuZmluZCgoZCkgPT4gZC5pZCA9PT0gaXNsSWQpO1xuICAgIGNvbnN0IGlzbE5hbWUgPSBpc2xEZWY/Lm5hbWVKYSA/PyAnXHU1OUNCXHUzMDdFXHUzMDhBXHUzMDZFXHU4MDU2XHU1N0RGJztcbiAgICBpZiAoY29sbGVjdGVkQ291bnQgPj0gd29ybGQuZnJhZ21lbnRzLmxlbmd0aCkge1xuICAgICAgb2JqZWN0aXZlVGV4dC50ZXh0Q29udGVudCA9IGAke2lzbE5hbWV9IFx1MjAxNSBcdTMwNTlcdTMwNzlcdTMwNjZcdTMwNkVcdTc3RjNcdTcyNDhcdTMwNENcdTYzQzNcdTMwNDRcdTMwMDFcdTRFMTZcdTc1NENcdTMwNkZcdTUxOERcdTc1MUZcdTMwNTdcdTMwNUZcdUZGMDFgO1xuICAgIH0gZWxzZSB7XG4gICAgICBvYmplY3RpdmVUZXh0LnRleHRDb250ZW50ID0gYCR7aXNsTmFtZX0gXHUyMDE1IFx1NjY0Mlx1MzA2RVx1NzdGM1x1NzI0OFx1MzA5Mlx1OTZDNlx1MzA4MVx1MzA4OFx1MzA0Nlx1RkYwOFx1NkI4Qlx1MzA4QSAke3dvcmxkLmZyYWdtZW50cy5sZW5ndGggLSBjb2xsZWN0ZWRDb3VudH1cdTMwNjRcdUZGMDlgO1xuICAgIH1cblxuICAgIC8vIENvbnRleHR1YWwgaW50ZXJhY3QgcHJvbXB0XG4gICAgbGV0IHByb21wdE1zZyA9ICcnO1xuICAgIGZvciAoY29uc3QgcCBvZiB3b3JsZC5waWxsYXJzKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChwbGF5ZXIucG9zLnggLSBwLmdyb3VwLnBvc2l0aW9uLngsIHBsYXllci5wb3MueiAtIHAuZ3JvdXAucG9zaXRpb24ueik7XG4gICAgICBpZiAoZCA8IDUuNikge1xuICAgICAgICBwcm9tcHRNc2cgPSBgW0VdICR7cC5sYWJlbH1cdTMwOTIke3AuaXNBY3RpdmF0ZWQgPyAnXHU2MjNCXHUzMDU5JyA6ICdcdTUyRDVcdTMwNEJcdTMwNTknfWA7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIXByb21wdE1zZykge1xuICAgICAgZm9yIChjb25zdCBzIG9mIHdvcmxkLnNocmluZXMpIHtcbiAgICAgICAgaWYgKHBsYXllci5wb3MuZGlzdGFuY2VUbyhzLnBvcykgPCA0LjYpIHtcbiAgICAgICAgICBwcm9tcHRNc2cgPSBzLnJlc3RvcmVkID8gYFtRXSBcdTY2NDJcdTRFRTNcdTMwOTJcdTUyMDdcdTMwOEFcdTY2RkZcdTMwNDhcdTMwOEJgIDogYFtFXSAke3MubmFtZUphfVx1MzA5Mlx1NEZFRVx1NUZBOVx1MzA1OVx1MzA4QmA7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHByb21wdE1zZykge1xuICAgICAgaW50ZXJhY3RQcm9tcHQudGV4dENvbnRlbnQgPSBwcm9tcHRNc2c7XG4gICAgICBpbnRlcmFjdFByb21wdC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGludGVyYWN0UHJvbXB0LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZWxhcHNlZCArPSBkdDtcblxuICAgIGlmICh0b2FzdFRpbWVyID4gMCkge1xuICAgICAgdG9hc3RUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0b2FzdFRpbWVyIDw9IDApIHRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9XG5cbiAgICBpZiAoc2NyZWVuID09PSAncGxheWluZycgJiYgIXBhdXNlZCkge1xuICAgICAgY29uc3QgaW5wdXQgPSByZWFkSW5wdXQoKTtcblxuICAgICAgaWYgKGlucHV0LnRyYW5zZm9ybVByZXNzZWQpIHRyaWdnZXJUZXJyYWluVHJhbnNmb3JtKCk7XG4gICAgICBpZiAoaW5wdXQudGltZVNoaWZ0UHJlc3NlZCkgc3dpdGNoRXJhKCk7XG5cbiAgICAgIC8vIEFkdmFuY2Uga2luZW1hdGljIHBpbGxhcnMgYmVmb3JlIHBoeXNpY3Mgc3RlcFxuICAgICAgd29ybGQudXBkYXRlKGR0LCBlbGFwc2VkLCBwbGF5ZXIucG9zKTtcbiAgICAgIHBoeXNpY3NXb3JsZC5zdGVwKCk7XG5cbiAgICAgIHBsYXllci51cGRhdGUoXG4gICAgICAgIGR0LFxuICAgICAgICBlbGFwc2VkLFxuICAgICAgICBjYW1ZYXcsXG4gICAgICAgIGlucHV0LFxuICAgICAgICAoX2tpbmQsIG5hbWVKYSkgPT4ge1xuICAgICAgICAgIGVuZW1pZXNEZWZlYXRlZCArPSAxO1xuICAgICAgICAgIHNjb3JlICs9IDUwO1xuICAgICAgICAgIHNob3dUb2FzdChgJHtuYW1lSmF9XHUzMDkyXHU2NDgzXHU3ODM0XHUzMDU3XHUzMDVGXHVGRjAxYCwgMS44KTtcbiAgICAgICAgfSxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIHBsYXllci5ocCA9IE1hdGgubWF4KDEwLCBwbGF5ZXIuaHAgLSAxNSk7XG4gICAgICAgICAgcGxheWVyLndhcnBUbygwLCAwLjE1LCA3LjgsIE1hdGguUEkpO1xuICAgICAgICAgIHNob3dUb2FzdCgnXHU5NkYyXHUzMDZFXHU2RDc3XHUzMDc4XHU4NDNEXHUzMDYxXHUzMDY2XHUzMDU3XHUzMDdFXHUzMDYzXHUzMDVGXHVGRjAxXHU4MDU2XHU1N0RGXHUzMDc4XHU2MjNCXHUzMDU1XHUzMDhDXHUzMDVGJywgMi42KTtcbiAgICAgICAgfSxcbiAgICAgICk7XG5cbiAgICAgIC8vIENoZWNrIFRpbWUgRnJhZ21lbnQgY29sbGVjdGlvblxuICAgICAgZm9yIChjb25zdCBmcmFnIG9mIHdvcmxkLmZyYWdtZW50cykge1xuICAgICAgICBpZiAoZnJhZy5jb2xsZWN0ZWQgfHwgIWZyYWcuZ3JvdXAudmlzaWJsZSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KHBsYXllci5wb3MueCAtIGZyYWcucG9zLngsIHBsYXllci5wb3MueiAtIGZyYWcucG9zLnopO1xuICAgICAgICBpZiAoZCA8IDEuODUgJiYgTWF0aC5hYnMocGxheWVyLnBvcy55IC0gZnJhZy5wb3MueSkgPCAyLjIpIHtcbiAgICAgICAgICBjb2xsZWN0RnJhZ21lbnQoZnJhZy5pZCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgZW5lbWllcy51cGRhdGUoZHQsIGVsYXBzZWQsIHBsYXllci5wb3MsIGVyYSwgcmVzdG9yZWRJc2xhbmRzLCAoZG1nLCBmcm9tUG9zKSA9PiB7XG4gICAgICAgIHBsYXllci50YWtlRGFtYWdlKGRtZywgZnJvbVBvcywgKCkgPT4ge1xuICAgICAgICAgIGxpdmVzID0gTWF0aC5tYXgoMCwgbGl2ZXMgLSAxKTtcbiAgICAgICAgICBzY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICAgIHVwZGF0ZVRvdWNoQ29udHJvbHMoZmFsc2UpO1xuICAgICAgICAgIGdhbWVvdmVyU2NyZWVuLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICB1cGRhdGVIdWQoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgd29ybGQudXBkYXRlKGR0LCBlbGFwc2VkLCBwbGF5ZXIucG9zKTtcbiAgICB9XG5cbiAgICB2ZngudXBkYXRlKGR0LCBjYW1lcmEsIHZpZXdwb3J0Vywgdmlld3BvcnRIKTtcbiAgICBpZiAoc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHZmeC5zeW5jRW5lbXlCYXJzKGVuZW1pZXMuZW5lbWllcywgY2FtZXJhLCB2aWV3cG9ydFcsIHZpZXdwb3J0SCk7XG4gICAgfVxuICAgIHN5bmNDYW1lcmEoZHQpO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0NhbWVyYShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgY29uc3QgYW5nID0gZWxhcHNlZCAqIDAuMjI7XG4gICAgICBjb25zdCByID0gMTYuNTtcbiAgICAgIGNhbWVyYS5wb3NpdGlvbi5zZXQoTWF0aC5zaW4oYW5nKSAqIHIsIDguMiwgTWF0aC5jb3MoYW5nKSAqIHIgLSAyLjApO1xuICAgICAgY2FtZXJhLmxvb2tBdCgwLCAxLjQsIC0xLjUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGRlc2lyZWRUYXJnZXQgPSBuZXcgVEhSRUUuVmVjdG9yMyhwbGF5ZXIucG9zLngsIHBsYXllci5wb3MueSArIDEuMzUsIHBsYXllci5wb3Mueik7XG4gICAgY2FtTG9va1RhcmdldC5sZXJwKGRlc2lyZWRUYXJnZXQsIE1hdGgubWluKDEsIGR0ICogMTIpKTtcblxuICAgIGNvbnN0IGhvcml6ID0gTWF0aC5jb3MoY2FtUGl0Y2gpICogY2FtRGlzdDtcbiAgICBjb25zdCB2ZXJ0ID0gTWF0aC5zaW4oY2FtUGl0Y2gpICogY2FtRGlzdDtcbiAgICBjb25zdCBkZXNpcmVkQ2FtID0gbmV3IFRIUkVFLlZlY3RvcjMoXG4gICAgICBjYW1Mb29rVGFyZ2V0LnggKyBNYXRoLnNpbihjYW1ZYXcpICogaG9yaXosXG4gICAgICBjYW1Mb29rVGFyZ2V0LnkgKyB2ZXJ0LFxuICAgICAgY2FtTG9va1RhcmdldC56ICsgTWF0aC5jb3MoY2FtWWF3KSAqIGhvcml6LFxuICAgICk7XG4gICAgY2FtZXJhLnBvc2l0aW9uLmxlcnAoZGVzaXJlZENhbSwgTWF0aC5taW4oMSwgZHQgKiAxNCkpO1xuICAgIGNhbWVyYS5sb29rQXQoY2FtTG9va1RhcmdldCk7XG4gIH1cblxuICBmdW5jdGlvbiBidWlsZFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuLFxuICAgICAgZXJhLFxuICAgICAgc2NvcmUsXG4gICAgICBsaXZlcyxcbiAgICAgIGhwOiBNYXRoLmNlaWwocGxheWVyLmhwKSxcbiAgICAgIG1heEhwOiBwbGF5ZXIubWF4SHAsXG4gICAgICBydW5lRW5lcmd5OiBNYXRoLmZsb29yKHBsYXllci5ydW5lRW5lcmd5KSxcbiAgICAgIGZyYWdtZW50c0NvbGxlY3RlZDogd29ybGQuZnJhZ21lbnRzLmZpbHRlcigoZikgPT4gZi5jb2xsZWN0ZWQpLmxlbmd0aCxcbiAgICAgIHRvdGFsRnJhZ21lbnRzOiB3b3JsZC5mcmFnbWVudHMubGVuZ3RoLFxuICAgICAgcmVzdG9yZWRJc2xhbmRzOiBBcnJheS5mcm9tKHJlc3RvcmVkSXNsYW5kcyksXG4gICAgICBjdXJyZW50SXNsYW5kOiB3b3JsZC5nZXRJc2xhbmRBdChwbGF5ZXIucG9zKSxcbiAgICAgIGVuZW1pZXNEZWZlYXRlZCxcbiAgICAgIHRpbWVDb21wYXNzQXR0dW5lZCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBOdW1iZXIocGxheWVyLnBvcy54LnRvRml4ZWQoMikpLFxuICAgICAgICB5OiBOdW1iZXIocGxheWVyLnBvcy55LnRvRml4ZWQoMikpLFxuICAgICAgICB6OiBOdW1iZXIocGxheWVyLnBvcy56LnRvRml4ZWQoMikpLFxuICAgICAgICB5YXc6IE51bWJlcihwbGF5ZXIueWF3LnRvRml4ZWQoMikpLFxuICAgICAgICBjb21ib1N0ZXA6IHBsYXllci5jb21ib1N0ZXAsXG4gICAgICAgIGlzRG9kZ2luZzogcGxheWVyLmlzRG9kZ2luZyxcbiAgICAgICAgaXNTcGlubmluZzogcGxheWVyLmlzU3Bpbm5pbmcsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gYnVpbGRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyAoMSAvIDYwKSkpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHN0ZXBTaW11bGF0aW9uKDEgLyA2MCk7XG4gICAgICB9XG4gICAgICBjb21wb3Nlci5yZW5kZXIoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgd2FycFRvKHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpIHtcbiAgICAgIHBsYXllci53YXJwVG8oeCwgeSwgeik7XG4gICAgICBjYW1Mb29rVGFyZ2V0LnNldCh4LCB5ICsgMS4zNSwgeik7XG4gICAgfSxcbiAgICBzZXRFcmEobmV4dDogRXJhKSB7XG4gICAgICBzd2l0Y2hFcmEobmV4dCk7XG4gICAgfSxcbiAgICBjb2xsZWN0RnJhZ21lbnQoaWQ6IG51bWJlcikge1xuICAgICAgY29sbGVjdEZyYWdtZW50KGlkKTtcbiAgICB9LFxuICB9O1xuXG4gIC8vIE1haW4gQW5pbWF0aW9uIExvb3BcbiAgY29uc3QgdGltZXIgPSBuZXcgVEhSRUUuVGltZXIoKTtcbiAgY29uc3QgYW5pbWF0ZSA9IChub3c6IG51bWJlcik6IHZvaWQgPT4ge1xuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZShhbmltYXRlKTtcbiAgICB0aW1lci51cGRhdGUobm93KTtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCB0aW1lci5nZXREZWx0YSgpKSk7XG4gICAgc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgIGNvbXBvc2VyLnJlbmRlcigpO1xuICB9O1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoYW5pbWF0ZSk7XG59XG5cbmJvb3RzdHJhcCgpLmNhdGNoKChlcnIpID0+IHtcbiAgY29uc29sZS5lcnJvcignRmFpbGVkIHRvIGJvb3RzdHJhcCBcdTY2NDJcdTMwOTJcdTUyM0JcdTMwODBcdTlCNTRcdTVDMEVcdTdEMDBcdTg4NEM6JywgZXJyKTtcbn0pO1xuIiwgImltcG9ydCB0eXBlIHsgRXJhLCBJc2xhbmRJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNhdmVEYXRhIHtcbiAgc2NoZW1hVmVyc2lvbjogbnVtYmVyO1xuICBiZXN0U2NvcmU6IG51bWJlcjtcbiAgbXV0ZWQ6IGJvb2xlYW47XG4gIGxhc3RFcmE6IEVyYTtcbiAgcmVzdG9yZWRJc2xhbmRzOiBJc2xhbmRJZFtdO1xuICBjb2xsZWN0ZWRGcmFnbWVudHM6IG51bWJlcltdO1xufVxuXG5jb25zdCBERUZBVUxUX1NBVkU6IFNhdmVEYXRhID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICBiZXN0U2NvcmU6IDAsXG4gIG11dGVkOiBmYWxzZSxcbiAgbGFzdEVyYTogJ3Bhc3QnLFxuICByZXN0b3JlZElzbGFuZHM6IFtdLFxuICBjb2xsZWN0ZWRGcmFnbWVudHM6IFtdLFxufTtcblxuY29uc3QgbWVtRmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgdW5rbm93bj4oKTtcblxuZnVuY3Rpb24gcmVhZExvY2FsRmFsbGJhY2soa2V5OiBzdHJpbmcpOiB1bmtub3duIHwgbnVsbCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKGtleSk7XG4gICAgcmV0dXJuIHJhdyA/IEpTT04ucGFyc2UocmF3KSA6IG51bGw7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBtZW1GYWxsYmFjay5nZXQoa2V5KSA/PyBudWxsO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxGYWxsYmFjayhrZXk6IHN0cmluZywgdmFsOiB1bmtub3duKTogdm9pZCB7XG4gIG1lbUZhbGxiYWNrLnNldChrZXksIHZhbCk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgSlNPTi5zdHJpbmdpZnkodmFsKSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgXHUyMDE0IGluLW1lbW9yeSBmYWxsYmFjayBhbHJlYWR5IHVwZGF0ZWQuXG4gIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTYXZlRGF0YSgpOiBQcm9taXNlPFNhdmVEYXRhPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgbGV0IHJhdzogdW5rbm93biA9IG51bGw7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIHJhdyA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHN0b3JhZ2UuZ2V0PFNhdmVEYXRhPignY2hyb25pY2xlX3NhdmVfdjEnLCBERUZBVUxUX1NBVkUpLFxuICAgICAgICBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA1MDApKSxcbiAgICAgIF0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmF3ID0gbnVsbDtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgcmF3ID0gcmVhZExvY2FsRmFsbGJhY2soJ2Nocm9uaWNsZV9zYXZlX3YxJyk7XG4gIH1cblxuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiB7IC4uLkRFRkFVTFRfU0FWRSwgcmVzdG9yZWRJc2xhbmRzOiBbXSwgY29sbGVjdGVkRnJhZ21lbnRzOiBbXSB9O1xuICB9XG4gIGNvbnN0IG9iaiA9IHJhdyBhcyBQYXJ0aWFsPFNhdmVEYXRhPjtcbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIGJlc3RTY29yZTogdHlwZW9mIG9iai5iZXN0U2NvcmUgPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShvYmouYmVzdFNjb3JlKSA/IG9iai5iZXN0U2NvcmUgOiAwLFxuICAgIG11dGVkOiBCb29sZWFuKG9iai5tdXRlZCksXG4gICAgbGFzdEVyYTogb2JqLmxhc3RFcmEgPT09ICdwcmVzZW50JyA/ICdwcmVzZW50JyA6ICdwYXN0JyxcbiAgICByZXN0b3JlZElzbGFuZHM6IEFycmF5LmlzQXJyYXkob2JqLnJlc3RvcmVkSXNsYW5kcykgPyBvYmoucmVzdG9yZWRJc2xhbmRzIDogW10sXG4gICAgY29sbGVjdGVkRnJhZ21lbnRzOiBBcnJheS5pc0FycmF5KG9iai5jb2xsZWN0ZWRGcmFnbWVudHMpID8gb2JqLmNvbGxlY3RlZEZyYWdtZW50cyA6IFtdLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVByb2dyZXNzKGRhdGE6IFNhdmVEYXRhKTogdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2UpIHtcbiAgICBzdG9yYWdlLnNldCgnY2hyb25pY2xlX3NhdmVfdjEnLCBkYXRhKS5jYXRjaCgoKSA9PiB7fSk7XG4gIH0gZWxzZSB7XG4gICAgd3JpdGVMb2NhbEZhbGxiYWNrKCdjaHJvbmljbGVfc2F2ZV92MScsIGRhdGEpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKGdldFNuYXBzaG90OiAoKSA9PiBTYXZlRGF0YSk6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZSgoKSA9PiAoeyBjaHJvbmljbGVfc2F2ZV92MTogZ2V0U25hcHNob3QoKSB9KSwgeyBpbnRlcnZhbE1zOiAxMDAwMCB9KTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVUb3VjaENvbnRyb2xzKFxuICBwbGF5aW5nOiBib29sZWFuLFxuICBvbkxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZCxcbik6IHZvaWQge1xuICBpZiAoIXBsYXlpbmcpIHtcbiAgICB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMobnVsbCk7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyh7XG4gICAgZHBhZDogJ3dhc2QnLFxuICAgIGE6IHsgbGFiZWw6ICdcdTU2REVcdTkwN0YnLCBrZXk6ICdTcGFjZScgfSxcbiAgICBiOiB7IGxhYmVsOiAnXHU2NUFDXHUzMDhBJywga2V5OiAnSicgfSxcbiAgICB4OiB7IGxhYmVsOiAnXHU1NkRFXHU4RUUyJywga2V5OiAnSycgfSxcbiAgICB5OiB7IGxhYmVsOiAnXHU1OTA5XHU1RjYyJywga2V5OiAnRScgfSxcbiAgICBsb29rOiBvbkxvb2ssXG4gIH0pO1xufVxuIiwgImV4cG9ydCB0eXBlIFNmeElkID1cbiAgfCAnc2xhc2gxJ1xuICB8ICdzbGFzaDInXG4gIHwgJ3NsYXNoMydcbiAgfCAnc3BpbidcbiAgfCAnZG9kZ2UnXG4gIHwgJ2hpdCdcbiAgfCAnaHVydCdcbiAgfCAncnVuZV9zaGlmdCdcbiAgfCAndGltZV9zaGlmdCdcbiAgfCAnZnJhZ21lbnRfZ2V0J1xuICB8ICdyZXN0b3JlX2NoaW1lJ1xuICB8ICd1aV9jbGljayc7XG5cbmNvbnN0IFNGWF9GSUxFUzogU2Z4SWRbXSA9IFtcbiAgJ3NsYXNoMScsXG4gICdzbGFzaDInLFxuICAnc2xhc2gzJyxcbiAgJ3NwaW4nLFxuICAnZG9kZ2UnLFxuICAnaGl0JyxcbiAgJ2h1cnQnLFxuICAncnVuZV9zaGlmdCcsXG4gICd0aW1lX3NoaWZ0JyxcbiAgJ2ZyYWdtZW50X2dldCcsXG4gICdyZXN0b3JlX2NoaW1lJyxcbiAgJ3VpX2NsaWNrJyxcbl07XG5cbmV4cG9ydCBjbGFzcyBTb3VuZE1hbmFnZXIge1xuICBwcml2YXRlIGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2Z4QnVmZmVycyA9IG5ldyBNYXA8U2Z4SWQsIEF1ZGlvQnVmZmVyPigpO1xuICBwcml2YXRlIGJnbUVsOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxvYWRpbmdTdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbE11dGVkID0gZmFsc2UpIHtcbiAgICB0aGlzLm11dGVkID0gaW5pdGlhbE11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgaWYgKHRoaXMuYmdtRWwpIHtcbiAgICAgIHRoaXMuYmdtRWwubXV0ZWQgPSBtdXRlZDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLnNldE11dGVkKCF0aGlzLm11dGVkKTtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2soKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudW5sb2NrZWQpIHJldHVybjtcbiAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcblxuICAgIGNvbnN0IEF1ZGlvQ3R4ID0gd2luZG93LkF1ZGlvQ29udGV4dCB8fCAod2luZG93IGFzIHVua25vd24gYXMgeyB3ZWJraXRBdWRpb0NvbnRleHQ6IHR5cGVvZiBBdWRpb0NvbnRleHQgfSkud2Via2l0QXVkaW9Db250ZXh0O1xuICAgIGlmIChBdWRpb0N0eCAmJiAhdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMuY3R4ID0gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmN0eCAmJiB0aGlzLmN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRoaXMuY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMubG9hZGluZ1N0YXJ0ZWQpIHtcbiAgICAgIHRoaXMubG9hZGluZ1N0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5wcmVsb2FkU2Z4KCk7XG4gICAgICB0aGlzLnN0YXJ0QmdtKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmJnbUVsICYmIHRoaXMuYmdtRWwucGF1c2VkKSB7XG4gICAgICB0aGlzLmJnbUVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBwcmVsb2FkU2Z4KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIFNGWF9GSUxFUy5tYXAoYXN5bmMgKGlkKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYGFzc2V0cy9hdWRpby8ke2lkfS53YXZgKTtcbiAgICAgICAgICBpZiAoIXJlcy5vaykgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IGFyciA9IGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgICAgICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCB0aGlzLmN0eC5kZWNvZGVBdWRpb0RhdGEoYXJyKTtcbiAgICAgICAgICB0aGlzLnNmeEJ1ZmZlcnMuc2V0KGlkLCBidWYpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBJZ25vcmUgYXVkaW8gZGVjb2RlIGZhaWx1cmVzIGluIGhlYWRsZXNzIG1vZGVcbiAgICAgICAgfVxuICAgICAgfSksXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKCdhc3NldHMvYXVkaW8vYmdtX2FkdmVudHVyZS5tcDMnKTtcbiAgICAgIGF1ZGlvLmxvb3AgPSB0cnVlO1xuICAgICAgYXVkaW8udm9sdW1lID0gMC4yODtcbiAgICAgIGF1ZGlvLm11dGVkID0gdGhpcy5tdXRlZDtcbiAgICAgIHRoaXMuYmdtRWwgPSBhdWRpbztcbiAgICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgaWYgYXVkaW8gcGxheWJhY2sgYmxvY2tlZFxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGlkOiBTZnhJZCwgdm9sdW1lID0gMC41NSwgcGl0Y2hKaXR0ZXIgPSAwLjA2KTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQgfHwgIXRoaXMuY3R4KSByZXR1cm47XG4gICAgY29uc3QgYnVmID0gdGhpcy5zZnhCdWZmZXJzLmdldChpZCk7XG4gICAgaWYgKCFidWYpIHJldHVybjtcbiAgICBpZiAodGhpcy5jdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0aGlzLmN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICAgIGNvbnN0IHNyYyA9IHRoaXMuY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIHNyYy5idWZmZXIgPSBidWY7XG4gICAgc3JjLnBsYXliYWNrUmF0ZS52YWx1ZSA9IDEgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIHBpdGNoSml0dGVyO1xuICAgIGNvbnN0IGdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgZ2Fpbi5nYWluLnZhbHVlID0gdm9sdW1lO1xuICAgIHNyYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgc3JjLnN0YXJ0KCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgdHlwZSB7IEZsb2F0aW5nRGFtYWdlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBNZXNoRWZmZWN0IHtcbiAgbWVzaDogVEhSRUUuTWVzaDtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIHVwZGF0ZTogKHQ6IG51bWJlciwgZHQ6IG51bWJlcikgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBhcnRpY2xlIHtcbiAgbWVzaDogVEhSRUUuTWVzaDtcbiAgdmVsOiBUSFJFRS5WZWN0b3IzO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFZmeE1hbmFnZXIge1xuICBwcml2YXRlIHNjZW5lOiBUSFJFRS5TY2VuZTtcbiAgcHJpdmF0ZSBmeExheWVyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlZmZlY3RzOiBNZXNoRWZmZWN0W10gPSBbXTtcbiAgcHJpdmF0ZSBwYXJ0aWNsZXM6IFBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBwb3B1cHM6IEZsb2F0aW5nRGFtYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBzaGFyZWRTcGhlcmVHZW8gPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC4xMSwgOCwgNik7XG4gIHByaXZhdGUgc2hhcmVkUmluZ0dlbyA9IG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMC41NSwgMS4wLCAzMik7XG5cbiAgY29uc3RydWN0b3Ioc2NlbmU6IFRIUkVFLlNjZW5lLCBmeExheWVyOiBIVE1MRWxlbWVudCkge1xuICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICB0aGlzLmZ4TGF5ZXIgPSBmeExheWVyO1xuICB9XG5cbiAgcHVibGljIHNwYXduU2xhc2hBcmMocG9zOiBUSFJFRS5WZWN0b3IzLCB5YXc6IG51bWJlciwgY29tYm9TdGVwOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjb2xvciA9IGNvbWJvU3RlcCA9PT0gMyA/IDB4ZmZlMDY2IDogMHg1N2U2ZmY7XG4gICAgY29uc3QgcmFkaXVzID0gY29tYm9TdGVwID09PSAzID8gMi41IDogMi4wO1xuICAgIGNvbnN0IGFyYyA9IG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkocmFkaXVzICogMC41NSwgcmFkaXVzLCAyNCwgMSwgLU1hdGguUEkgKiAwLjQ1LCBNYXRoLlBJICogMC45KTtcbiAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgY29sb3IsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjkyLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICB9KTtcbiAgICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2goYXJjLCBtYXQpO1xuICAgIG1lc2gucG9zaXRpb24uc2V0KHBvcy54LCBwb3MueSArIDAuOTUsIHBvcy56KTtcbiAgICAvLyBPcmllbnQgcmluZyBob3Jpem9udGFsbHkgYW5kIHRpbHQgc2xpZ2h0bHkgcGVyIGNvbWJvIHN0ZXBcbiAgICBtZXNoLnJvdGF0aW9uLm9yZGVyID0gJ1lYWic7XG4gICAgbWVzaC5yb3RhdGlvbi55ID0geWF3IC0gTWF0aC5QSSAvIDI7XG4gICAgbWVzaC5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDIgKyAoY29tYm9TdGVwID09PSAxID8gMC4yMiA6IGNvbWJvU3RlcCA9PT0gMiA/IC0wLjI1IDogMC4wNSk7XG4gICAgbWVzaC5yb3RhdGlvbi56ID0gY29tYm9TdGVwID09PSAyID8gTWF0aC5QSSAqIDAuMTUgOiAwO1xuICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuXG4gICAgdGhpcy5lZmZlY3RzLnB1c2goe1xuICAgICAgbWVzaCxcbiAgICAgIGxpZmU6IDAuMjIsXG4gICAgICBtYXhMaWZlOiAwLjIyLFxuICAgICAgdXBkYXRlOiAodCkgPT4ge1xuICAgICAgICBjb25zdCBzID0gMC44NSArIHQgKiAwLjQ1O1xuICAgICAgICBtZXNoLnNjYWxlLnNldChzLCBzLCBzKTtcbiAgICAgICAgbWVzaC5yb3RhdGlvbi56ICs9IDAuMTI7XG4gICAgICAgIG1hdC5vcGFjaXR5ID0gKDEgLSB0KSAqIDAuOTI7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNwYXduU3BpbldhdmUocG9zOiBUSFJFRS5WZWN0b3IzKTogdm9pZCB7XG4gICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDZlZjNmZixcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuOSxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgICAgYmxlbmRpbmc6IFRIUkVFLkFkZGl0aXZlQmxlbmRpbmcsXG4gICAgfSk7XG4gICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKHRoaXMuc2hhcmVkUmluZ0dlby5jbG9uZSgpLCBtYXQpO1xuICAgIG1lc2gucG9zaXRpb24uc2V0KHBvcy54LCBwb3MueSArIDAuNywgcG9zLnopO1xuICAgIG1lc2gucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBtZXNoLnNjYWxlLnNldFNjYWxhcigxLjEpO1xuICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuXG4gICAgLy8gU2Vjb25kYXJ5IGdvbGRlbiBpbm5lciByaW5nXG4gICAgY29uc3QgbWF0MiA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhmZmUwNjYsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjg1LFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICB9KTtcbiAgICBjb25zdCBtZXNoMiA9IG5ldyBUSFJFRS5NZXNoKHRoaXMuc2hhcmVkUmluZ0dlby5jbG9uZSgpLCBtYXQyKTtcbiAgICBtZXNoMi5wb3NpdGlvbi5zZXQocG9zLngsIHBvcy55ICsgMS4wNSwgcG9zLnopO1xuICAgIG1lc2gyLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgbWVzaDIuc2NhbGUuc2V0U2NhbGFyKDAuOCk7XG4gICAgdGhpcy5zY2VuZS5hZGQobWVzaDIpO1xuXG4gICAgdGhpcy5lZmZlY3RzLnB1c2goe1xuICAgICAgbWVzaCxcbiAgICAgIGxpZmU6IDAuNDIsXG4gICAgICBtYXhMaWZlOiAwLjQyLFxuICAgICAgdXBkYXRlOiAodCkgPT4ge1xuICAgICAgICBjb25zdCBzID0gMS4wICsgdCAqIDMuMjtcbiAgICAgICAgbWVzaC5zY2FsZS5zZXQocywgcywgcyk7XG4gICAgICAgIG1lc2gucm90YXRpb24ueiArPSAwLjI1O1xuICAgICAgICBtYXQub3BhY2l0eSA9ICgxIC0gdCkgKiAwLjk7XG4gICAgICB9LFxuICAgIH0pO1xuICAgIHRoaXMuZWZmZWN0cy5wdXNoKHtcbiAgICAgIG1lc2g6IG1lc2gyLFxuICAgICAgbGlmZTogMC4zNixcbiAgICAgIG1heExpZmU6IDAuMzYsXG4gICAgICB1cGRhdGU6ICh0KSA9PiB7XG4gICAgICAgIGNvbnN0IHMgPSAwLjggKyB0ICogMi44O1xuICAgICAgICBtZXNoMi5zY2FsZS5zZXQocywgcywgcyk7XG4gICAgICAgIG1lc2gyLnJvdGF0aW9uLnogLT0gMC4zO1xuICAgICAgICBtYXQyLm9wYWNpdHkgPSAoMSAtIHQpICogMC44NTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc3Bhd25QdWxzZVJpbmcocG9zOiBUSFJFRS5WZWN0b3IzLCBjb2xvciA9IDB4NTdlNmZmLCBtYXhTY2FsZSA9IDQuMiwgZHVyID0gMC41NSk6IHZvaWQge1xuICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcixcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuOTIsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICAgIGJsZW5kaW5nOiBUSFJFRS5BZGRpdGl2ZUJsZW5kaW5nLFxuICAgIH0pO1xuICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh0aGlzLnNoYXJlZFJpbmdHZW8uY2xvbmUoKSwgbWF0KTtcbiAgICBtZXNoLnBvc2l0aW9uLnNldChwb3MueCwgcG9zLnkgKyAwLjE4LCBwb3Mueik7XG4gICAgbWVzaC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuICAgIHRoaXMuZWZmZWN0cy5wdXNoKHtcbiAgICAgIG1lc2gsXG4gICAgICBsaWZlOiBkdXIsXG4gICAgICBtYXhMaWZlOiBkdXIsXG4gICAgICB1cGRhdGU6ICh0KSA9PiB7XG4gICAgICAgIGNvbnN0IHMgPSAwLjQgKyB0ICogbWF4U2NhbGU7XG4gICAgICAgIG1lc2guc2NhbGUuc2V0KHMsIHMsIHMpO1xuICAgICAgICBtYXQub3BhY2l0eSA9ICgxIC0gdCkgKiAwLjkyO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzcGF3bkJ1cnN0KHBvczogVEhSRUUuVmVjdG9yMywgY29sb3IgPSAweDU3ZTZmZiwgY291bnQgPSAxMCwgc3BlZWQgPSA1LjApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yLFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC45NSxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKHRoaXMuc2hhcmVkU3BoZXJlR2VvLCBtYXQpO1xuICAgICAgbWVzaC5wb3NpdGlvbi5jb3B5KHBvcyk7XG4gICAgICBjb25zdCBhID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3QgdXAgPSAxLjUgKyBNYXRoLnJhbmRvbSgpICogc3BlZWQgKiAwLjc7XG4gICAgICBjb25zdCBzcGQgPSAoMC40ICsgTWF0aC5yYW5kb20oKSAqIDAuOCkgKiBzcGVlZDtcbiAgICAgIGNvbnN0IHZlbCA9IG5ldyBUSFJFRS5WZWN0b3IzKE1hdGguY29zKGEpICogc3BkLCB1cCwgTWF0aC5zaW4oYSkgKiBzcGQpO1xuICAgICAgdGhpcy5zY2VuZS5hZGQobWVzaCk7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHsgbWVzaCwgdmVsLCBsaWZlOiAwLjQ4LCBtYXhMaWZlOiAwLjQ4IH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzcGF3bkRhbWFnZVBvcHVwKHdvcmxkUG9zOiBUSFJFRS5WZWN0b3IzLCB0ZXh0OiBzdHJpbmcsIGNvbG9yID0gJyNmZmU1ODgnKTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBlbC5jbGFzc05hbWUgPSAnZG1nLXBvcCc7XG4gICAgZWwudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIGVsLnN0eWxlLmNvbG9yID0gY29sb3I7XG4gICAgdGhpcy5meExheWVyLmFwcGVuZENoaWxkKGVsKTtcbiAgICB0aGlzLnBvcHVwcy5wdXNoKHtcbiAgICAgIGVsLFxuICAgICAgd29ybGRQb3M6IHdvcmxkUG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuNSwgMS41LCAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjUpKSxcbiAgICAgIGxpZmU6IDAuNzUsXG4gICAgICBtYXhMaWZlOiAwLjc1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyLCBjYW1lcmE6IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhLCB3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmVmZmVjdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGZ4ID0gdGhpcy5lZmZlY3RzW2ldO1xuICAgICAgZngubGlmZSAtPSBkdDtcbiAgICAgIGlmIChmeC5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5zY2VuZS5yZW1vdmUoZngubWVzaCk7XG4gICAgICAgIGZ4Lm1lc2guZ2VvbWV0cnkuZGlzcG9zZSgpO1xuICAgICAgICAoZngubWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NYXRlcmlhbCkuZGlzcG9zZSgpO1xuICAgICAgICB0aGlzLmVmZmVjdHMuc3BsaWNlKGksIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgdCA9IDEgLSBmeC5saWZlIC8gZngubWF4TGlmZTtcbiAgICAgICAgZngudXBkYXRlKHQsIGR0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLnNjZW5lLnJlbW92ZShwLm1lc2gpO1xuICAgICAgICAocC5tZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1hdGVyaWFsKS5kaXNwb3NlKCk7XG4gICAgICAgIHRoaXMucGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAudmVsLnkgLT0gMTIgKiBkdDtcbiAgICAgICAgcC5tZXNoLnBvc2l0aW9uLmFkZFNjYWxlZFZlY3RvcihwLnZlbCwgZHQpO1xuICAgICAgICBjb25zdCByYXRpbyA9IHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgICAgcC5tZXNoLnNjYWxlLnNldFNjYWxhcihyYXRpbyk7XG4gICAgICAgIChwLm1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwpLm9wYWNpdHkgPSByYXRpbztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBwcm9qZWN0ZWQgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBvcHVwcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcG9wID0gdGhpcy5wb3B1cHNbaV07XG4gICAgICBwb3AubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwb3AubGlmZSA8PSAwKSB7XG4gICAgICAgIHBvcC5lbC5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy5wb3B1cHMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHBvcC53b3JsZFBvcy55ICs9IGR0ICogMS4zO1xuICAgICAgcHJvamVjdGVkLmNvcHkocG9wLndvcmxkUG9zKS5wcm9qZWN0KGNhbWVyYSk7XG4gICAgICBpZiAocHJvamVjdGVkLnogPiAxKSB7XG4gICAgICAgIHBvcC5lbC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcG9wLmVsLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xuICAgICAgICBjb25zdCB4ID0gKHByb2plY3RlZC54ICogMC41ICsgMC41KSAqIHdpZHRoO1xuICAgICAgICBjb25zdCB5ID0gKC1wcm9qZWN0ZWQueSAqIDAuNSArIDAuNSkgKiBoZWlnaHQ7XG4gICAgICAgIHBvcC5lbC5zdHlsZS5sZWZ0ID0gYCR7eH1weGA7XG4gICAgICAgIHBvcC5lbC5zdHlsZS50b3AgPSBgJHt5fXB4YDtcbiAgICAgICAgcG9wLmVsLnN0eWxlLm9wYWNpdHkgPSBTdHJpbmcoTWF0aC5taW4oMSwgKHBvcC5saWZlIC8gcG9wLm1heExpZmUpICogMS42KSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGNsZWFyUG9wdXBzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBvcHVwcykgcC5lbC5yZW1vdmUoKTtcbiAgICB0aGlzLnBvcHVwcyA9IFtdO1xuICAgIGZvciAoY29uc3QgZWwgb2YgdGhpcy5lbmVteUJhcnMudmFsdWVzKCkpIGVsLnJlbW92ZSgpO1xuICAgIHRoaXMuZW5lbXlCYXJzLmNsZWFyKCk7XG4gIH1cblxuICBwcml2YXRlIGVuZW15QmFycyA9IG5ldyBNYXA8c3RyaW5nLCBIVE1MRGl2RWxlbWVudD4oKTtcblxuICBwdWJsaWMgc3luY0VuZW15QmFycyhcbiAgICBlbmVtaWVzOiBBcnJheTx7IGlkOiBzdHJpbmc7IG5hbWVKYTogc3RyaW5nOyBocDogbnVtYmVyOyBtYXhIcDogbnVtYmVyOyBwb3M6IFRIUkVFLlZlY3RvcjM7IGtpbmQ6IHN0cmluZzsgc3RhdGU6IHN0cmluZzsgZ3JvdXA6IFRIUkVFLkdyb3VwIH0+LFxuICAgIGNhbWVyYTogVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBoZWlnaHQ6IG51bWJlcixcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgcHJvamVjdGVkID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgZW5lbWllcykge1xuICAgICAgY29uc3Qgc2hvdyA9IGUuc3RhdGUgIT09ICdkZWFkJyAmJiBlLmdyb3VwLnZpc2libGUgJiYgKGUuaHAgPCBlLm1heEhwIHx8IGUua2luZCA9PT0gJ2Jvc3MnKTtcbiAgICAgIGxldCBlbCA9IHRoaXMuZW5lbXlCYXJzLmdldChlLmlkKTtcbiAgICAgIGlmICghc2hvdykge1xuICAgICAgICBpZiAoZWwpIGVsLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKCFlbCkge1xuICAgICAgICBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBlbC5jbGFzc05hbWUgPSAnZW5lbXktaHAtd3JhcCc7XG4gICAgICAgIGVsLmlubmVySFRNTCA9IGA8ZGl2IGNsYXNzPVwiZW5lbXktaHAtbmFtZVwiPiR7ZS5uYW1lSmF9PC9kaXY+PGRpdiBjbGFzcz1cImVuZW15LWhwLXRyYWNrXCI+PGRpdiBjbGFzcz1cImVuZW15LWhwLWZpbGxcIj48L2Rpdj48L2Rpdj5gO1xuICAgICAgICB0aGlzLmZ4TGF5ZXIuYXBwZW5kQ2hpbGQoZWwpO1xuICAgICAgICB0aGlzLmVuZW15QmFycy5zZXQoZS5pZCwgZWwpO1xuICAgICAgfVxuICAgICAgY29uc3QgaGVhZEggPSBlLmtpbmQgPT09ICdib3NzJyA/IDMuNSA6IGUua2luZCA9PT0gJ2dvbGVtJyA/IDIuNiA6IDEuNTtcbiAgICAgIHByb2plY3RlZC5zZXQoZS5wb3MueCwgZS5wb3MueSArIGhlYWRILCBlLnBvcy56KS5wcm9qZWN0KGNhbWVyYSk7XG4gICAgICBpZiAocHJvamVjdGVkLnogPiAxIHx8IHByb2plY3RlZC56IDwgLTEpIHtcbiAgICAgICAgZWwuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGVsLnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gICAgICAgIGVsLnN0eWxlLmxlZnQgPSBgJHsocHJvamVjdGVkLnggKiAwLjUgKyAwLjUpICogd2lkdGh9cHhgO1xuICAgICAgICBlbC5zdHlsZS50b3AgPSBgJHsoLXByb2plY3RlZC55ICogMC41ICsgMC41KSAqIGhlaWdodH1weGA7XG4gICAgICAgIGNvbnN0IGZpbGwgPSBlbC5xdWVyeVNlbGVjdG9yKCcuZW5lbXktaHAtZmlsbCcpIGFzIEhUTUxFbGVtZW50O1xuICAgICAgICBpZiAoZmlsbCkgZmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIChlLmhwIC8gZS5tYXhIcCkgKiAxMDApfSVgO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IEdMVEZMb2FkZXIgfSBmcm9tICd0aHJlZS9hZGRvbnMvbG9hZGVycy9HTFRGTG9hZGVyLmpzJztcbmltcG9ydCB0eXBlIFJBUElFUiBmcm9tICdAZGltZm9yZ2UvcmFwaWVyM2QtY29tcGF0JztcbmltcG9ydCB0eXBlIHtcbiAgQ3J1bWJsZVRpbGUsXG4gIEVyYSxcbiAgSXNsYW5kRGVmLFxuICBJc2xhbmRJZCxcbiAgUnVuZVBpbGxhcixcbiAgU2hyaW5lLFxuICBUaW1lRnJhZ21lbnQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIExvYWRlZE1vZGVscyB7XG4gIGhlcm86IFRIUkVFLkdyb3VwO1xuICBnb2xlbTogVEhSRUUuR3JvdXA7XG4gIGJlZXRsZTogVEhSRUUuR3JvdXA7XG4gIHdpc3A6IFRIUkVFLkdyb3VwO1xuICBzaHJpbmU6IFRIUkVFLkdyb3VwO1xuICB0YWJsZXQ6IFRIUkVFLkdyb3VwO1xuICB3aW5kbWlsbDogVEhSRUUuR3JvdXA7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgTG9hZGVkVGV4dHVyZXMge1xuICBncmFzc0NvbG9yOiBUSFJFRS5UZXh0dXJlO1xuICBncmFzc05vcm1hbDogVEhSRUUuVGV4dHVyZTtcbiAgZ3Jhc3NSb3VnaDogVEhSRUUuVGV4dHVyZTtcbiAgcnVpbkNvbG9yOiBUSFJFRS5UZXh0dXJlO1xuICBydWluTm9ybWFsOiBUSFJFRS5UZXh0dXJlO1xuICBydWluUm91Z2g6IFRIUkVFLlRleHR1cmU7XG4gIHJ1bmVDb2xvcjogVEhSRUUuVGV4dHVyZTtcbiAgcnVuZU5vcm1hbDogVEhSRUUuVGV4dHVyZTtcbiAgcnVuZVJvdWdoOiBUSFJFRS5UZXh0dXJlO1xuICBjbGlmZkNvbG9yOiBUSFJFRS5UZXh0dXJlO1xuICB3b29kQ29sb3I6IFRIUkVFLlRleHR1cmU7XG59XG5cbmV4cG9ydCBjb25zdCBJU0xBTkRfREVGUzogSXNsYW5kRGVmW10gPSBbXG4gIHsgaWQ6ICdzYW5jdHVhcnknLCBuYW1lSmE6ICdcdTU5Q0JcdTMwN0VcdTMwOEFcdTMwNkVcdTgwNTZcdTU3REYnLCBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAsIDApLCByYWRpdXM6IDExLjUsIGZsb29yWTogMCB9LFxuICB7IGlkOiAnd2luZG1pbGwnLCBuYW1lSmE6ICdcdTk4QThcdThFQ0FcdTMwNkVcdTkwN0FcdThERTFcdTVDRjYnLCBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKDI3LCAwLjUsIC0yKSwgcmFkaXVzOiAxMS4wLCBmbG9vclk6IDAuNSB9LFxuICB7IGlkOiAnc2t5Z2FyZGVuJywgbmFtZUphOiAnXHU2NjFGXHU4OThCXHUzMDZFXHU3QTdBXHU0RTJEXHU1RUFEXHU1NzEyJywgY2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMygtMjgsIDEuMiwgLTIpLCByYWRpdXM6IDExLjUsIGZsb29yWTogMS4yIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gbm9ybWFsaXplTW9kZWwocmF3OiBUSFJFRS5Hcm91cCwgdGFyZ2V0SGVpZ2h0OiBudW1iZXIpOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IHdyYXBwZXIgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3QgY2xvbmUgPSByYXcuY2xvbmUodHJ1ZSk7XG4gIGNsb25lLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICBpZiAoKG9iaiBhcyBUSFJFRS5NZXNoKS5pc01lc2gpIHtcbiAgICAgIGNvbnN0IG0gPSBvYmogYXMgVEhSRUUuTWVzaDtcbiAgICAgIG0uY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBtLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIH1cbiAgfSk7XG4gIHdyYXBwZXIuYWRkKGNsb25lKTtcbiAgY29uc3QgYm94ID0gbmV3IFRIUkVFLkJveDMoKS5zZXRGcm9tT2JqZWN0KHdyYXBwZXIpO1xuICBjb25zdCBzaXplID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgYm94LmdldFNpemUoc2l6ZSk7XG4gIGlmIChzaXplLnkgPiAwLjAwMSkge1xuICAgIGNvbnN0IHMgPSB0YXJnZXRIZWlnaHQgLyBzaXplLnk7XG4gICAgY2xvbmUuc2NhbGUubXVsdGlwbHlTY2FsYXIocyk7XG4gIH1cbiAgY29uc3QgYm94MiA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdCh3cmFwcGVyKTtcbiAgY2xvbmUucG9zaXRpb24ueSAtPSBib3gyLm1pbi55O1xuICByZXR1cm4gd3JhcHBlcjtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRBbGxBc3NldHMoKTogUHJvbWlzZTx7IG1vZGVsczogTG9hZGVkTW9kZWxzOyB0ZXh0dXJlczogTG9hZGVkVGV4dHVyZXMgfT4ge1xuICBjb25zdCBnbHRmTG9hZGVyID0gbmV3IEdMVEZMb2FkZXIoKTtcbiAgY29uc3QgdGV4TG9hZGVyID0gbmV3IFRIUkVFLlRleHR1cmVMb2FkZXIoKTtcblxuICBjb25zdCBsb2FkVGV4ID0gYXN5bmMgKHBhdGg6IHN0cmluZywgaXNDb2xvcjogYm9vbGVhbiwgcmVwZWF0ID0gMyk6IFByb21pc2U8VEhSRUUuVGV4dHVyZT4gPT4ge1xuICAgIGNvbnN0IHQgPSBhd2FpdCB0ZXhMb2FkZXIubG9hZEFzeW5jKHBhdGgpO1xuICAgIHQud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB0LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgdC5yZXBlYXQuc2V0KHJlcGVhdCwgcmVwZWF0KTtcbiAgICBpZiAoaXNDb2xvcikge1xuICAgICAgdC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgfVxuICAgIHJldHVybiB0O1xuICB9O1xuXG4gIGNvbnN0IFtcbiAgICBoZXJvR2x0ZixcbiAgICBnb2xlbUdsdGYsXG4gICAgYmVldGxlR2x0ZixcbiAgICB3aXNwR2x0ZixcbiAgICBzaHJpbmVHbHRmLFxuICAgIHRhYmxldEdsdGYsXG4gICAgd2luZG1pbGxHbHRmLFxuICAgIGdyYXNzQ29sb3IsXG4gICAgZ3Jhc3NOb3JtYWwsXG4gICAgZ3Jhc3NSb3VnaCxcbiAgICBydWluQ29sb3IsXG4gICAgcnVpbk5vcm1hbCxcbiAgICBydWluUm91Z2gsXG4gICAgcnVuZUNvbG9yLFxuICAgIHJ1bmVOb3JtYWwsXG4gICAgcnVuZVJvdWdoLFxuICAgIGNsaWZmQ29sb3IsXG4gICAgd29vZENvbG9yLFxuICBdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgIGdsdGZMb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2hlcm8uZ2xiJyksXG4gICAgZ2x0ZkxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvZ29sZW0uZ2xiJyksXG4gICAgZ2x0ZkxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvYmVldGxlLmdsYicpLFxuICAgIGdsdGZMb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL3dpc3AuZ2xiJyksXG4gICAgZ2x0ZkxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvc2hyaW5lLmdsYicpLFxuICAgIGdsdGZMb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL3RhYmxldC5nbGInKSxcbiAgICBnbHRmTG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy93aW5kbWlsbC5nbGInKSxcbiAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvZ3Jhc3NfcHJlc2VudC5wbmcnLCB0cnVlLCA0KSxcbiAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvZ3Jhc3NfcHJlc2VudF9ub3JtYWwucG5nJywgZmFsc2UsIDQpLFxuICAgIGxvYWRUZXgoJ2Fzc2V0cy90ZXh0dXJlcy9ncmFzc19wcmVzZW50X3JvdWdobmVzcy5wbmcnLCBmYWxzZSwgNCksXG4gICAgbG9hZFRleCgnYXNzZXRzL3RleHR1cmVzL3J1aW5fc3RvbmUucG5nJywgdHJ1ZSwgNCksXG4gICAgbG9hZFRleCgnYXNzZXRzL3RleHR1cmVzL3J1aW5fc3RvbmVfbm9ybWFsLnBuZycsIGZhbHNlLCA0KSxcbiAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvcnVpbl9zdG9uZV9yb3VnaG5lc3MucG5nJywgZmFsc2UsIDQpLFxuICAgIGxvYWRUZXgoJ2Fzc2V0cy90ZXh0dXJlcy9ydW5lX3BpbGxhci5wbmcnLCB0cnVlLCAxKSxcbiAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvcnVuZV9waWxsYXJfbm9ybWFsLnBuZycsIGZhbHNlLCAxKSxcbiAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvcnVuZV9waWxsYXJfcm91Z2huZXNzLnBuZycsIGZhbHNlLCAxKSxcbiAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvY2xpZmZfcm9jay5wbmcnLCB0cnVlLCAzKSxcbiAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvc3Rvcnlib29rX3dvb2QucG5nJywgdHJ1ZSwgMiksXG4gIF0pO1xuXG4gIHJldHVybiB7XG4gICAgbW9kZWxzOiB7XG4gICAgICBoZXJvOiBoZXJvR2x0Zi5zY2VuZSxcbiAgICAgIGdvbGVtOiBnb2xlbUdsdGYuc2NlbmUsXG4gICAgICBiZWV0bGU6IGJlZXRsZUdsdGYuc2NlbmUsXG4gICAgICB3aXNwOiB3aXNwR2x0Zi5zY2VuZSxcbiAgICAgIHNocmluZTogc2hyaW5lR2x0Zi5zY2VuZSxcbiAgICAgIHRhYmxldDogdGFibGV0R2x0Zi5zY2VuZSxcbiAgICAgIHdpbmRtaWxsOiB3aW5kbWlsbEdsdGYuc2NlbmUsXG4gICAgfSxcbiAgICB0ZXh0dXJlczoge1xuICAgICAgZ3Jhc3NDb2xvcixcbiAgICAgIGdyYXNzTm9ybWFsLFxuICAgICAgZ3Jhc3NSb3VnaCxcbiAgICAgIHJ1aW5Db2xvcixcbiAgICAgIHJ1aW5Ob3JtYWwsXG4gICAgICBydWluUm91Z2gsXG4gICAgICBydW5lQ29sb3IsXG4gICAgICBydW5lTm9ybWFsLFxuICAgICAgcnVuZVJvdWdoLFxuICAgICAgY2xpZmZDb2xvcixcbiAgICAgIHdvb2RDb2xvcixcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgY2xhc3MgR2FtZVdvcmxkIHtcbiAgcHVibGljIHNjZW5lOiBUSFJFRS5TY2VuZTtcbiAgcHVibGljIHJhcGllcjogdHlwZW9mIFJBUElFUjtcbiAgcHVibGljIHBoeXNpY3NXb3JsZDogUkFQSUVSLldvcmxkO1xuICBwdWJsaWMgbW9kZWxzOiBMb2FkZWRNb2RlbHM7XG4gIHB1YmxpYyB0ZXh0dXJlczogTG9hZGVkVGV4dHVyZXM7XG5cbiAgcHVibGljIGhlbWlMaWdodCE6IFRIUkVFLkhlbWlzcGhlcmVMaWdodDtcbiAgcHVibGljIGRpckxpZ2h0ITogVEhSRUUuRGlyZWN0aW9uYWxMaWdodDtcblxuICBwdWJsaWMgcGlsbGFyczogUnVuZVBpbGxhcltdID0gW107XG4gIHB1YmxpYyBjcnVtYmxlVGlsZXM6IENydW1ibGVUaWxlW10gPSBbXTtcbiAgcHVibGljIHNocmluZXM6IFNocmluZVtdID0gW107XG4gIHB1YmxpYyBmcmFnbWVudHM6IFRpbWVGcmFnbWVudFtdID0gW107XG5cbiAgcHJpdmF0ZSBwYXN0VG9wTWF0ITogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgcHJlc2VudFRvcE1hdCE6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBwcml2YXRlIGNsaWZmTWF0ITogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgd29vZE1hdCE6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBwcml2YXRlIHJ1bmVNYXQhOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcblxuICBwcml2YXRlIGlzbGFuZFRvcE1lc2hlczogVEhSRUUuTWVzaFtdID0gW107XG4gIHByaXZhdGUgcHJlc2VudE9ubHlPYmplY3RzOiBBcnJheTx7IG1lc2g6IFRIUkVFLk9iamVjdDNEOyBjb2xsaWRlcj86IFJBUElFUi5Db2xsaWRlciB9PiA9IFtdO1xuICBwcml2YXRlIHBhc3RPbmx5T2JqZWN0czogQXJyYXk8eyBtZXNoOiBUSFJFRS5PYmplY3QzRDsgY29sbGlkZXI/OiBSQVBJRVIuQ29sbGlkZXIgfT4gPSBbXTtcbiAgcHJpdmF0ZSBwcmVzZW50Rm9saWFnZTogVEhSRUUuR3JvdXBbXSA9IFtdO1xuICBwcml2YXRlIHdpbmRtaWxsQmxhZGVzOiBUSFJFRS5PYmplY3QzRCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNsb3VkUHVmZnM6IEFycmF5PHsgbWVzaDogVEhSRUUuT2JqZWN0M0Q7IGJhc2VQb3M6IFRIUkVFLlZlY3RvcjM7IHNwZWVkOiBudW1iZXI7IHBoYXNlOiBudW1iZXIgfT4gPSBbXTtcbiAgcHJpdmF0ZSBkdXN0TW90ZXMhOiBUSFJFRS5Qb2ludHM7XG5cbiAgcHJpdmF0ZSBlcmFCbGVuZCA9IDA7IC8vIDAgPSBwYXN0LCAxID0gcHJlc2VudFxuICBwcml2YXRlIHRhcmdldEVyYTogRXJhID0gJ3Bhc3QnO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIHNjZW5lOiBUSFJFRS5TY2VuZSxcbiAgICByYXBpZXI6IHR5cGVvZiBSQVBJRVIsXG4gICAgcGh5c2ljc1dvcmxkOiBSQVBJRVIuV29ybGQsXG4gICAgbW9kZWxzOiBMb2FkZWRNb2RlbHMsXG4gICAgdGV4dHVyZXM6IExvYWRlZFRleHR1cmVzLFxuICApIHtcbiAgICB0aGlzLnNjZW5lID0gc2NlbmU7XG4gICAgdGhpcy5yYXBpZXIgPSByYXBpZXI7XG4gICAgdGhpcy5waHlzaWNzV29ybGQgPSBwaHlzaWNzV29ybGQ7XG4gICAgdGhpcy5tb2RlbHMgPSBtb2RlbHM7XG4gICAgdGhpcy50ZXh0dXJlcyA9IHRleHR1cmVzO1xuICAgIHRoaXMuaW5pdE1hdGVyaWFscygpO1xuICAgIHRoaXMuaW5pdExpZ2h0aW5nQW5kU2t5KCk7XG4gICAgdGhpcy5idWlsZEFyY2hpcGVsYWdvKCk7XG4gIH1cblxuICBwcml2YXRlIGluaXRNYXRlcmlhbHMoKTogdm9pZCB7XG4gICAgdGhpcy5wYXN0VG9wTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogdGhpcy50ZXh0dXJlcy5ydWluQ29sb3IsXG4gICAgICBub3JtYWxNYXA6IHRoaXMudGV4dHVyZXMucnVpbk5vcm1hbCxcbiAgICAgIG5vcm1hbFNjYWxlOiBuZXcgVEhSRUUuVmVjdG9yMigwLjM1LCAwLjM1KSxcbiAgICAgIHJvdWdobmVzczogMC44NixcbiAgICAgIG1ldGFsbmVzczogMC4wNCxcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHhlZmUyY2UpLFxuICAgIH0pO1xuXG4gICAgdGhpcy5wcmVzZW50VG9wTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogdGhpcy50ZXh0dXJlcy5ncmFzc0NvbG9yLFxuICAgICAgbm9ybWFsTWFwOiB0aGlzLnRleHR1cmVzLmdyYXNzTm9ybWFsLFxuICAgICAgbm9ybWFsU2NhbGU6IG5ldyBUSFJFRS5WZWN0b3IyKDAuMjgsIDAuMjgpLFxuICAgICAgcm91Z2huZXNzOiAwLjg0LFxuICAgICAgbWV0YWxuZXNzOiAwLjAyLFxuICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweGY3ZmZlOCksXG4gICAgfSk7XG5cbiAgICB0aGlzLmNsaWZmTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogdGhpcy50ZXh0dXJlcy5jbGlmZkNvbG9yLFxuICAgICAgcm91Z2huZXNzOiAwLjkyLFxuICAgICAgbWV0YWxuZXNzOiAwLjAzLFxuICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweGU2Y2NiOCksXG4gICAgfSk7XG5cbiAgICB0aGlzLndvb2RNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiB0aGlzLnRleHR1cmVzLndvb2RDb2xvcixcbiAgICAgIHJvdWdobmVzczogMC43MixcbiAgICAgIG1ldGFsbmVzczogMC4wOCxcbiAgICB9KTtcblxuICAgIHRoaXMucnVuZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IHRoaXMudGV4dHVyZXMucnVuZUNvbG9yLFxuICAgICAgbm9ybWFsTWFwOiB0aGlzLnRleHR1cmVzLnJ1bmVOb3JtYWwsXG4gICAgICByb3VnaG5lc3NNYXA6IHRoaXMudGV4dHVyZXMucnVuZVJvdWdoLFxuICAgICAgcm91Z2huZXNzOiAwLjU1LFxuICAgICAgbWV0YWxuZXNzOiAwLjIsXG4gICAgICBlbWlzc2l2ZTogbmV3IFRIUkVFLkNvbG9yKDB4MTM2YTdhKSxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjUsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGluaXRMaWdodGluZ0FuZFNreSgpOiB2b2lkIHtcbiAgICB0aGlzLnNjZW5lLmJhY2tncm91bmQgPSBuZXcgVEhSRUUuQ29sb3IoMHhkOTliNzIpO1xuICAgIHRoaXMuc2NlbmUuZm9nID0gbmV3IFRIUkVFLkZvZ0V4cDIoMHhkOTliNzIsIDAuMDA4Mik7XG5cbiAgICB0aGlzLmhlbWlMaWdodCA9IG5ldyBUSFJFRS5IZW1pc3BoZXJlTGlnaHQoMHhmZmRmYjgsIDB4NWM0NzY4LCAxLjU1KTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmhlbWlMaWdodCk7XG5cbiAgICB0aGlzLmRpckxpZ2h0ID0gbmV3IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQoMHhmZmU0YmQsIDIuOCk7XG4gICAgdGhpcy5kaXJMaWdodC5wb3NpdGlvbi5zZXQoMjIsIDM0LCAxOCk7XG4gICAgdGhpcy5kaXJMaWdodC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5tYXBTaXplLnNldCgyMDQ4LCAyMDQ4KTtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5jYW1lcmEubmVhciA9IDI7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLmZhciA9IDExMDtcbiAgICBjb25zdCBkID0gMzI7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLmxlZnQgPSAtZDtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5jYW1lcmEucmlnaHQgPSBkO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS50b3AgPSBkO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS5ib3R0b20gPSAtZDtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5iaWFzID0gLTAuMDAwNTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmRpckxpZ2h0KTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmRpckxpZ2h0LnRhcmdldCk7XG4gIH1cblxuICBwcml2YXRlIGFkZFN0YXRpY0JveChcbiAgICBwb3M6IFRIUkVFLlZlY3RvcjMsXG4gICAgc2l6ZTogVEhSRUUuVmVjdG9yMyxcbiAgICBtYXQ6IFRIUkVFLk1hdGVyaWFsLFxuICApOiB7IG1lc2g6IFRIUkVFLk1lc2g7IGNvbGxpZGVyOiBSQVBJRVIuQ29sbGlkZXIgfSB7XG4gICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KHNpemUueCwgc2l6ZS55LCBzaXplLnopO1xuICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChnZW8sIG1hdCk7XG4gICAgbWVzaC5wb3NpdGlvbi5jb3B5KHBvcyk7XG4gICAgbWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBtZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuXG4gICAgY29uc3QgcmIgPSB0aGlzLnBoeXNpY3NXb3JsZC5jcmVhdGVSaWdpZEJvZHkoXG4gICAgICB0aGlzLnJhcGllci5SaWdpZEJvZHlEZXNjLmZpeGVkKCkuc2V0VHJhbnNsYXRpb24ocG9zLngsIHBvcy55LCBwb3MueiksXG4gICAgKTtcbiAgICBjb25zdCBjb2xEZXNjID0gdGhpcy5yYXBpZXIuQ29sbGlkZXJEZXNjLmN1Ym9pZChzaXplLnggKiAwLjUsIHNpemUueSAqIDAuNSwgc2l6ZS56ICogMC41KTtcbiAgICBjb25zdCBjb2xsaWRlciA9IHRoaXMucGh5c2ljc1dvcmxkLmNyZWF0ZUNvbGxpZGVyKGNvbERlc2MsIHJiKTtcbiAgICByZXR1cm4geyBtZXNoLCBjb2xsaWRlciB9O1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRJc2xhbmRQbGF0Zm9ybSh4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCByYWRpdXM6IG51bWJlciwgdGhpY2tuZXNzID0gMy4yLCBpc01haW4gPSB0cnVlKTogdm9pZCB7XG4gICAgLy8gVG9wIHBsYXlhYmxlIHN1cmZhY2Ugc2xhYiB3aXRoIHNlYW0tZnJlZSBwbGFuYXIgVVZzXG4gICAgY29uc3QgdG9wSCA9IDAuNjtcbiAgICBjb25zdCB0b3BHZW8gPSBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeShyYWRpdXMsIHJhZGl1cyAqIDAuOTgsIHRvcEgsIDMyKTtcbiAgICBjb25zdCBwb3NBdHRyID0gdG9wR2VvLmF0dHJpYnV0ZXMucG9zaXRpb247XG4gICAgY29uc3QgdXZBdHRyID0gdG9wR2VvLmF0dHJpYnV0ZXMudXY7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwb3NBdHRyLmNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHZ4ID0gcG9zQXR0ci5nZXRYKGkpO1xuICAgICAgY29uc3QgdnkgPSBwb3NBdHRyLmdldFkoaSk7XG4gICAgICBjb25zdCB2eiA9IHBvc0F0dHIuZ2V0WihpKTtcbiAgICAgIGlmICh2eSA+IDApIHtcbiAgICAgICAgdXZBdHRyLnNldFhZKGksIHZ4ICogMC4wOCArIDAuNSwgdnogKiAwLjA4ICsgMC41KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHV2QXR0ci5zZXRYWShpLCB2eCAqIDAuMDggKyAwLjUsIHZ5ICogMC4yNSArIDAuNSk7XG4gICAgICB9XG4gICAgfVxuICAgIHV2QXR0ci5uZWVkc1VwZGF0ZSA9IHRydWU7XG5cbiAgICBjb25zdCB0b3BNZXNoID0gbmV3IFRIUkVFLk1lc2godG9wR2VvLCB0aGlzLnBhc3RUb3BNYXQpO1xuICAgIHRvcE1lc2gucG9zaXRpb24uc2V0KHgsIHkgLSB0b3BIICogMC41LCB6KTtcbiAgICB0b3BNZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRvcE1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgdGhpcy5zY2VuZS5hZGQodG9wTWVzaCk7XG4gICAgdGhpcy5pc2xhbmRUb3BNZXNoZXMucHVzaCh0b3BNZXNoKTtcblxuICAgIC8vIFRhcGVyZWQgZmxvYXRpbmcgaXNsYW5kIHJvY2t5IHVuZGVyYmVsbHlcbiAgICBjb25zdCB1bmRlckdlbyA9IG5ldyBUSFJFRS5Db25lR2VvbWV0cnkocmFkaXVzICogMC45NCwgdGhpY2tuZXNzICogMi4yLCAxNik7XG4gICAgY29uc3QgdW5kZXJNZXNoID0gbmV3IFRIUkVFLk1lc2godW5kZXJHZW8sIHRoaXMuY2xpZmZNYXQpO1xuICAgIHVuZGVyTWVzaC5yb3RhdGlvbi54ID0gTWF0aC5QSTtcbiAgICB1bmRlck1lc2gucG9zaXRpb24uc2V0KHgsIHkgLSB0b3BIIC0gdGhpY2tuZXNzICogMS4xLCB6KTtcbiAgICB1bmRlck1lc2gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgdW5kZXJNZXNoLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHVuZGVyTWVzaCk7XG5cbiAgICAvLyBSYXBpZXIgY3lsaW5kZXIgY29sbGlkZXIgYWxpZ25lZCBzbyB0b3AgZmFjZSBzaXRzIGF0IGV4YWN0IGB5YFxuICAgIGNvbnN0IHJiID0gdGhpcy5waHlzaWNzV29ybGQuY3JlYXRlUmlnaWRCb2R5KFxuICAgICAgdGhpcy5yYXBpZXIuUmlnaWRCb2R5RGVzYy5maXhlZCgpLnNldFRyYW5zbGF0aW9uKHgsIHkgLSB0b3BIICogMC41LCB6KSxcbiAgICApO1xuICAgIGNvbnN0IGNvbCA9IHRoaXMucmFwaWVyLkNvbGxpZGVyRGVzYy5jeWxpbmRlcih0b3BIICogMC41LCByYWRpdXMpO1xuICAgIHRoaXMucGh5c2ljc1dvcmxkLmNyZWF0ZUNvbGxpZGVyKGNvbCwgcmIpO1xuXG4gICAgaWYgKGlzTWFpbikge1xuICAgICAgLy8gRGVjb3JhdGl2ZSBzdG9yeWJvb2sgc3RvbmUgdHJpbSByaW0gYXJvdW5kIHBlcmltZXRlciAod2l0aCBnYXBzIGF0IGJyaWRnZSBleGl0cylcbiAgICAgIHRoaXMuYWRkRm9saWFnZUNsdXN0ZXIoeCwgeSwgeiwgcmFkaXVzKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFkZEZvbGlhZ2VDbHVzdGVyKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIGN6OiBudW1iZXIsIHJhZGl1czogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdHJ1bmtNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg2YjQyMjYsIHJvdWdobmVzczogMC44NSB9KTtcbiAgICBjb25zdCBsZWFmTWF0UHJlc2VudCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDRjYTY1Yiwgcm91Z2huZXNzOiAwLjc1IH0pO1xuICAgIGNvbnN0IGJsb3Nzb21NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmQxNjYsIHJvdWdobmVzczogMC42IH0pO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChpIC8gNikgKiBNYXRoLlBJICogMiArIDAuNDU7XG4gICAgICAvLyBMZWF2ZSBjbGVhciBjb3JyaWRvcnMgYWxvbmcgY2FyZGluYWwgYnJpZGdlIGRpcmVjdGlvbnNcbiAgICAgIGlmIChNYXRoLmFicyhNYXRoLnNpbihhbmcpKSA8IDAuMzUgfHwgTWF0aC5hYnMoTWF0aC5jb3MoYW5nKSkgPCAwLjM1KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGRpc3QgPSByYWRpdXMgKiAwLjc4O1xuICAgICAgY29uc3QgdHggPSBjeCArIE1hdGguY29zKGFuZykgKiBkaXN0O1xuICAgICAgY29uc3QgdHogPSBjeiArIE1hdGguc2luKGFuZykgKiBkaXN0O1xuXG4gICAgICBjb25zdCB0cmVlR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgIHRyZWVHcm91cC5wb3NpdGlvbi5zZXQodHgsIGN5LCB0eik7XG4gICAgICBjb25zdCB0cnVuayA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMTgsIDAuMjgsIDEuNCwgOCksIHRydW5rTWF0KTtcbiAgICAgIHRydW5rLnBvc2l0aW9uLnkgPSAwLjc7XG4gICAgICB0cnVuay5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIHRyZWVHcm91cC5hZGQodHJ1bmspO1xuXG4gICAgICBjb25zdCBjYW5vcHkxID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDAuOTUsIDEyLCAxMCksIGxlYWZNYXRQcmVzZW50KTtcbiAgICAgIGNhbm9weTEucG9zaXRpb24ueSA9IDEuODU7XG4gICAgICBjYW5vcHkxLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgdHJlZUdyb3VwLmFkZChjYW5vcHkxKTtcblxuICAgICAgY29uc3QgY2Fub3B5MiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjY1LCAxMCwgOCksIGxlYWZNYXRQcmVzZW50KTtcbiAgICAgIGNhbm9weTIucG9zaXRpb24uc2V0KDAuNDIsIDIuMSwgMC4yNSk7XG4gICAgICBjYW5vcHkyLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgdHJlZUdyb3VwLmFkZChjYW5vcHkyKTtcblxuICAgICAgLy8gVGlueSBnb2xkZW4gYmxvc3NvbXNcbiAgICAgIGNvbnN0IGZsb3dlciA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjE2LCA4LCA2KSwgYmxvc3NvbU1hdCk7XG4gICAgICBmbG93ZXIucG9zaXRpb24uc2V0KC0wLjM1LCAxLjUsIDAuNDUpO1xuICAgICAgdHJlZUdyb3VwLmFkZChmbG93ZXIpO1xuXG4gICAgICB0aGlzLnNjZW5lLmFkZCh0cmVlR3JvdXApO1xuICAgICAgdGhpcy5wcmVzZW50Rm9saWFnZS5wdXNoKHRyZWVHcm91cCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZGRSdW5lUGlsbGFyKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgaXNsYW5kOiBJc2xhbmRJZCxcbiAgICBsYWJlbDogc3RyaW5nLFxuICAgIGJhc2VQb3M6IFRIUkVFLlZlY3RvcjMsXG4gICAgcmFpc2VkT2Zmc2V0OiBUSFJFRS5WZWN0b3IzLFxuICAgIHNpemU6IFRIUkVFLlZlY3RvcjMsXG4gICAgaW5pdGlhbGx5UmFpc2VkID0gZmFsc2UsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgY29uc3QgcHJvZyA9IGluaXRpYWxseVJhaXNlZCA/IDEgOiAwO1xuICAgIGNvbnN0IGN1clBvcyA9IGJhc2VQb3MuY2xvbmUoKS5hZGRTY2FsZWRWZWN0b3IocmFpc2VkT2Zmc2V0LCBwcm9nKTtcbiAgICBncm91cC5wb3NpdGlvbi5jb3B5KGN1clBvcyk7XG5cbiAgICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KHNpemUueCwgc2l6ZS55LCBzaXplLnopLCB0aGlzLnJ1bmVNYXQuY2xvbmUoKSk7XG4gICAgbWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBtZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIGdyb3VwLmFkZChtZXNoKTtcblxuICAgIC8vIEx1bWlub3VzIHRvcCBydW5lIHJpbmcgaW5kaWNhdG9yIHNvIHBsYXllcnMgaW1tZWRpYXRlbHkgc3BvdCB0cmFuc2Zvcm1hYmxlIHRlcnJhaW5cbiAgICBjb25zdCByaW5nR2VvID0gbmV3IFRIUkVFLlJpbmdHZW9tZXRyeShNYXRoLm1pbihzaXplLngsIHNpemUueikgKiAwLjI4LCBNYXRoLm1pbihzaXplLngsIHNpemUueikgKiAwLjQyLCAyNCk7XG4gICAgY29uc3QgcmluZ01hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHg1N2U2ZmYsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjg1LFxuICAgIH0pO1xuICAgIGNvbnN0IHJpbmdNZXNoID0gbmV3IFRIUkVFLk1lc2gocmluZ0dlbywgcmluZ01hdCk7XG4gICAgcmluZ01lc2gucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICByaW5nTWVzaC5wb3NpdGlvbi55ID0gc2l6ZS55ICogMC41ICsgMC4wMztcbiAgICBncm91cC5hZGQocmluZ01lc2gpO1xuICAgIHRoaXMuc2NlbmUuYWRkKGdyb3VwKTtcblxuICAgIGNvbnN0IHJiID0gdGhpcy5waHlzaWNzV29ybGQuY3JlYXRlUmlnaWRCb2R5KFxuICAgICAgdGhpcy5yYXBpZXIuUmlnaWRCb2R5RGVzYy5raW5lbWF0aWNQb3NpdGlvbkJhc2VkKCkuc2V0VHJhbnNsYXRpb24oY3VyUG9zLngsIGN1clBvcy55LCBjdXJQb3MueiksXG4gICAgKTtcbiAgICBjb25zdCBjb2xsaWRlciA9IHRoaXMucGh5c2ljc1dvcmxkLmNyZWF0ZUNvbGxpZGVyKFxuICAgICAgdGhpcy5yYXBpZXIuQ29sbGlkZXJEZXNjLmN1Ym9pZChzaXplLnggKiAwLjUsIHNpemUueSAqIDAuNSwgc2l6ZS56ICogMC41KSxcbiAgICAgIHJiLFxuICAgICk7XG5cbiAgICB0aGlzLnBpbGxhcnMucHVzaCh7XG4gICAgICBpZCxcbiAgICAgIGlzbGFuZCxcbiAgICAgIGxhYmVsLFxuICAgICAgZ3JvdXAsXG4gICAgICByaW5nTWVzaCxcbiAgICAgIGJvZHk6IHJiLFxuICAgICAgY29sbGlkZXIsXG4gICAgICBiYXNlUG9zLFxuICAgICAgcmFpc2VkT2Zmc2V0LFxuICAgICAgaGFsZkV4dGVudHM6IHNpemUuY2xvbmUoKS5tdWx0aXBseVNjYWxhcigwLjUpLFxuICAgICAgaXNBY3RpdmF0ZWQ6IGluaXRpYWxseVJhaXNlZCxcbiAgICAgIHByb2dyZXNzOiBwcm9nLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRDcnVtYmxlVGlsZShpZDogc3RyaW5nLCBwb3M6IFRIUkVFLlZlY3RvcjMsIHNpemU6IFRIUkVFLlZlY3RvcjMpOiB2b2lkIHtcbiAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiB0aGlzLnRleHR1cmVzLnJ1aW5Db2xvcixcbiAgICAgIHJvdWdobmVzczogMC44NSxcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHhkMjljNzIpLFxuICAgIH0pO1xuICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoc2l6ZS54LCBzaXplLnksIHNpemUueiksIG1hdCk7XG4gICAgbWVzaC5wb3NpdGlvbi5jb3B5KHBvcyk7XG4gICAgbWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBtZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuXG4gICAgY29uc3QgY3JhY2tNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZmY3YjJlLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjQ1LFxuICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICB9KTtcbiAgICBjb25zdCBjcmFja01lc2ggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeShzaXplLnggKiAwLjg4LCBzaXplLnogKiAwLjg4KSwgY3JhY2tNYXQpO1xuICAgIGNyYWNrTWVzaC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIGNyYWNrTWVzaC5wb3NpdGlvbi5zZXQocG9zLngsIHBvcy55ICsgc2l6ZS55ICogMC41ICsgMC4wMjUsIHBvcy56KTtcbiAgICB0aGlzLnNjZW5lLmFkZChjcmFja01lc2gpO1xuXG4gICAgY29uc3QgcmIgPSB0aGlzLnBoeXNpY3NXb3JsZC5jcmVhdGVSaWdpZEJvZHkoXG4gICAgICB0aGlzLnJhcGllci5SaWdpZEJvZHlEZXNjLmZpeGVkKCkuc2V0VHJhbnNsYXRpb24ocG9zLngsIHBvcy55LCBwb3MueiksXG4gICAgKTtcbiAgICBjb25zdCBjb2xsaWRlciA9IHRoaXMucGh5c2ljc1dvcmxkLmNyZWF0ZUNvbGxpZGVyKFxuICAgICAgdGhpcy5yYXBpZXIuQ29sbGlkZXJEZXNjLmN1Ym9pZChzaXplLnggKiAwLjUsIHNpemUueSAqIDAuNSwgc2l6ZS56ICogMC41KSxcbiAgICAgIHJiLFxuICAgICk7XG5cbiAgICB0aGlzLmNydW1ibGVUaWxlcy5wdXNoKHtcbiAgICAgIGlkLFxuICAgICAgbWVzaCxcbiAgICAgIGNyYWNrTWVzaCxcbiAgICAgIGNvbGxpZGVyLFxuICAgICAgYmFzZVBvczogcG9zLmNsb25lKCksXG4gICAgICBoYWxmRXh0ZW50czogc2l6ZS5jbG9uZSgpLm11bHRpcGx5U2NhbGFyKDAuNSksXG4gICAgICBzdGF0ZTogJ3NvbGlkJyxcbiAgICAgIHRpbWVyOiAwLFxuICAgIH0pO1xuICAgIC8vIENydW1ibGUgaGF6YXJkcyBiZWxvbmcgdG8gdGhlIFJ1aW5lZCBQYXN0OyBpbiBQcmVzZW50IHRoZXkgaGlkZSBzbyB0aGUgc29saWQgUHJlc2VudCBicmlkZ2Ugc2hpbmVzXG4gICAgdGhpcy5wYXN0T25seU9iamVjdHMucHVzaCh7IG1lc2ggfSk7XG4gICAgdGhpcy5wYXN0T25seU9iamVjdHMucHVzaCh7IG1lc2g6IGNyYWNrTWVzaCwgY29sbGlkZXIgfSk7XG4gIH1cblxuICBwcml2YXRlIGFkZFByZXNlbnRCcmlkZ2UocG9zOiBUSFJFRS5WZWN0b3IzLCBzaXplOiBUSFJFRS5WZWN0b3IzKTogdm9pZCB7XG4gICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogdGhpcy50ZXh0dXJlcy53b29kQ29sb3IsXG4gICAgICByb3VnaG5lc3M6IDAuNixcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgxZjVmNmIpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuMzUsXG4gICAgfSk7XG4gICAgY29uc3QgeyBtZXNoLCBjb2xsaWRlciB9ID0gdGhpcy5hZGRTdGF0aWNCb3gocG9zLCBzaXplLCBtYXQpO1xuICAgIC8vIERlY29yYXRpdmUgc2lkZSBnbG93IHJhaWxzXG4gICAgY29uc3QgcmFpbE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmZTA3ZCwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuOCB9KTtcbiAgICBjb25zdCByYWlsTCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShzaXplLngsIDAuMTIsIDAuMTIpLCByYWlsTWF0KTtcbiAgICByYWlsTC5wb3NpdGlvbi5zZXQoMCwgc2l6ZS55ICogMC41ICsgMC4xOCwgc2l6ZS56ICogMC40NSk7XG4gICAgY29uc3QgcmFpbFIgPSByYWlsTC5jbG9uZSgpO1xuICAgIHJhaWxSLnBvc2l0aW9uLnogPSAtc2l6ZS56ICogMC40NTtcbiAgICBtZXNoLmFkZChyYWlsTCwgcmFpbFIpO1xuXG4gICAgdGhpcy5wcmVzZW50T25seU9iamVjdHMucHVzaCh7IG1lc2gsIGNvbGxpZGVyIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRTaHJpbmUoaWQ6IElzbGFuZElkLCBuYW1lSmE6IHN0cmluZywgcG9zOiBUSFJFRS5WZWN0b3IzKTogdm9pZCB7XG4gICAgY29uc3QgZ3JvdXAgPSBub3JtYWxpemVNb2RlbCh0aGlzLm1vZGVscy5zaHJpbmUsIDMuMik7XG4gICAgZ3JvdXAucG9zaXRpb24uY29weShwb3MpO1xuICAgIHRoaXMuc2NlbmUuYWRkKGdyb3VwKTtcblxuICAgIC8vIFRhbGwgc29mdCBsaWdodCBiZWFjb24gY29sdW1uIGFib3ZlIHNocmluZVxuICAgIGNvbnN0IGJlYWNvbkdlbyA9IG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMTgsIDAuMzgsIDcuMiwgMTYsIDEsIHRydWUpO1xuICAgIGNvbnN0IGJlYWNvbk1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHg1N2U2ZmYsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuMTQsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICB9KTtcbiAgICBjb25zdCBiZWFjb25NZXNoID0gbmV3IFRIUkVFLk1lc2goYmVhY29uR2VvLCBiZWFjb25NYXQpO1xuICAgIGJlYWNvbk1lc2gucG9zaXRpb24uc2V0KDAsIDYuMiwgMCk7XG4gICAgZ3JvdXAuYWRkKGJlYWNvbk1lc2gpO1xuXG4gICAgdGhpcy5zaHJpbmVzLnB1c2goe1xuICAgICAgaWQsXG4gICAgICBuYW1lSmEsXG4gICAgICBwb3M6IHBvcy5jbG9uZSgpLFxuICAgICAgcmVzdG9yZWQ6IGZhbHNlLFxuICAgICAgZ3JvdXAsXG4gICAgICBiZWFjb25NZXNoLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRGcmFnbWVudChcbiAgICBpZDogbnVtYmVyLFxuICAgIGlzbGFuZDogSXNsYW5kSWQsXG4gICAgbmFtZUphOiBzdHJpbmcsXG4gICAgcG9zOiBUSFJFRS5WZWN0b3IzLFxuICAgIGVyYVZpc2liaWxpdHk6ICdib3RoJyB8IEVyYSA9ICdib3RoJyxcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZ3JvdXAgPSBub3JtYWxpemVNb2RlbCh0aGlzLm1vZGVscy50YWJsZXQsIDEuMTUpO1xuICAgIGdyb3VwLnBvc2l0aW9uLmNvcHkocG9zKTtcbiAgICB0aGlzLnNjZW5lLmFkZChncm91cCk7XG5cbiAgICBjb25zdCBhdXJhR2VvID0gbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjQ1LCAwLjcyLCAyNCk7XG4gICAgY29uc3QgYXVyYU1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogZXJhVmlzaWJpbGl0eSA9PT0gJ3ByZXNlbnQnID8gMHhmZmUwNjYgOiAweDU3ZTZmZixcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuNzUsXG4gICAgfSk7XG4gICAgY29uc3QgYXVyYU1lc2ggPSBuZXcgVEhSRUUuTWVzaChhdXJhR2VvLCBhdXJhTWF0KTtcbiAgICBhdXJhTWVzaC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIGF1cmFNZXNoLnBvc2l0aW9uLnkgPSAwLjA1O1xuICAgIGdyb3VwLmFkZChhdXJhTWVzaCk7XG5cbiAgICB0aGlzLmZyYWdtZW50cy5wdXNoKHtcbiAgICAgIGlkLFxuICAgICAgaXNsYW5kLFxuICAgICAgbmFtZUphLFxuICAgICAgcG9zOiBwb3MuY2xvbmUoKSxcbiAgICAgIGVyYVZpc2liaWxpdHksXG4gICAgICBjb2xsZWN0ZWQ6IGZhbHNlLFxuICAgICAgZ3JvdXAsXG4gICAgICBhdXJhTWVzaCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRBcmNoaXBlbGFnbygpOiB2b2lkIHtcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyBJU0xBTkQgMTogU2FuY3R1YXJ5IElzbGUgKDAsIDAsIDApXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgdGhpcy5hZGRJc2xhbmRQbGF0Zm9ybSgwLCAwLCAwLCAxMS41LCAzLjYsIHRydWUpO1xuICAgIHRoaXMuYWRkU2hyaW5lKCdzYW5jdHVhcnknLCAnXHU1OUNCXHUzMDdFXHUzMDhBXHUzMDZFXHU2NjQyXHUzMDZFXHU3OTZEXHU1OEM3JywgbmV3IFRIUkVFLlZlY3RvcjMoMCwgMCwgLTIuNSkpO1xuXG4gICAgLy8gTm9ydGggUnVuZSBCcmlkZ2UgLT4gU2FuY3R1YXJ5IE92ZXJsb29rICgwLCAwLjQsIC0xOS41KVxuICAgIHRoaXMuYWRkUnVuZVBpbGxhcihcbiAgICAgICdwaWxsYXJfc2FuY3R1YXJ5X25vcnRoJyxcbiAgICAgICdzYW5jdHVhcnknLFxuICAgICAgJ1x1NTMxN1x1MzA2RVx1NTNFNFx1NEVFM1x1NkE0QicsXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygwLCAtMS45LCAtMTMuMiksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygwLCAyLjAsIDApLFxuICAgICAgbmV3IFRIUkVFLlZlY3RvcjMoMy42LCAwLjgsIDQuNCksXG4gICAgICBmYWxzZSxcbiAgICApO1xuICAgIHRoaXMuYWRkSXNsYW5kUGxhdGZvcm0oMCwgMC40LCAtMjAuMCwgNC44LCAyLjIsIGZhbHNlKTtcbiAgICB0aGlzLmFkZEZyYWdtZW50KDEsICdzYW5jdHVhcnknLCAnXHU1OUNCXHUzMDdFXHUzMDhBXHUzMDZFXHU3N0YzXHU3MjQ4JywgbmV3IFRIUkVFLlZlY3RvcjMoMCwgMC40LCAtMjAuNSksICdib3RoJyk7XG5cbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyBFQVNUIENST1NTSU5HIC0+IElTTEFORCAyOiBXaW5kbWlsbCBSdWlucyBJc2xlICgyNywgMC41LCAtMilcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICB0aGlzLmFkZFJ1bmVQaWxsYXIoXG4gICAgICAncGlsbGFyX2Vhc3RfYnJpZGdlJyxcbiAgICAgICdzYW5jdHVhcnknLFxuICAgICAgJ1x1Njc3MVx1MzA2RVx1MzBFQlx1MzBGQ1x1MzBGM1x1NkE0QicsXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygxMi44LCAtMS44LCAtMS41KSxcbiAgICAgIG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuOSwgMCksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygzLjQsIDAuOCwgMy4yKSxcbiAgICAgIGZhbHNlLFxuICAgICk7XG4gICAgLy8gUGFzdC1lcmEgY3J1bWJsaW5nIHN0ZXBwaW5nIHN0b25lcyBhY3Jvc3MgZ2FwIChkb2RnZSByb2xsIGFjcm9zcyEpXG4gICAgdGhpcy5hZGRDcnVtYmxlVGlsZSgnY3J1bWJsZV9lMScsIG5ldyBUSFJFRS5WZWN0b3IzKDE1LjQsIDAuMTUsIC0xLjUpLCBuZXcgVEhSRUUuVmVjdG9yMygyLjIsIDAuNSwgMi42KSk7XG4gICAgdGhpcy5hZGRDcnVtYmxlVGlsZSgnY3J1bWJsZV9lMicsIG5ldyBUSFJFRS5WZWN0b3IzKDE3LjgsIDAuMywgLTEuNSksIG5ldyBUSFJFRS5WZWN0b3IzKDIuMiwgMC41LCAyLjYpKTtcbiAgICAvLyBTb2xpZCBQcmVzZW50LWVyYSB0aW1iZXIgYnJpZGdlIG92ZXIgdGhlIHNhbWUgZ2FwIVxuICAgIHRoaXMuYWRkUHJlc2VudEJyaWRnZShuZXcgVEhSRUUuVmVjdG9yMygxNi41LCAwLjI1LCAtMS41KSwgbmV3IFRIUkVFLlZlY3RvcjMoNS4yLCAwLjQ1LCAzLjApKTtcblxuICAgIHRoaXMuYWRkSXNsYW5kUGxhdGZvcm0oMjcsIDAuNSwgLTIsIDExLjAsIDMuOCwgdHJ1ZSk7XG5cbiAgICAvLyBXaW5kbWlsbCBUb3dlciBMYW5kbWFya1xuICAgIGNvbnN0IG1pbGwgPSBub3JtYWxpemVNb2RlbCh0aGlzLm1vZGVscy53aW5kbWlsbCwgOC4yKTtcbiAgICBtaWxsLnBvc2l0aW9uLnNldCgzMi41LCAwLjUsIC01LjUpO1xuICAgIG1pbGwucm90YXRpb24ueSA9IC0wLjU7XG4gICAgdGhpcy5zY2VuZS5hZGQobWlsbCk7XG4gICAgdGhpcy53aW5kbWlsbEJsYWRlcyA9IG1pbGwuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9CbGFkZXMnKSA/PyBudWxsO1xuXG4gICAgLy8gU3RlcHBlZCBSdW5lIFBpbGxhcnMgbGVhZGluZyB1cCB0byBFbGV2YXRlZCBXaW5kbWlsbCBUZXJyYWNlXG4gICAgdGhpcy5hZGRSdW5lUGlsbGFyKFxuICAgICAgJ3BpbGxhcl9taWxsXzEnLFxuICAgICAgJ3dpbmRtaWxsJyxcbiAgICAgICdcdTk4QThcdThFQ0FcdTMwNkVcdTc3RjNcdTZCQjVcdTMwRkJcdTU4RjEnLFxuICAgICAgbmV3IFRIUkVFLlZlY3RvcjMoMjMuMiwgLTAuOCwgLTkuOCksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjg1LCAwKSxcbiAgICAgIG5ldyBUSFJFRS5WZWN0b3IzKDMuMCwgMi40LCAzLjApLFxuICAgICAgZmFsc2UsXG4gICAgKTtcbiAgICB0aGlzLmFkZFJ1bmVQaWxsYXIoXG4gICAgICAncGlsbGFyX21pbGxfMicsXG4gICAgICAnd2luZG1pbGwnLFxuICAgICAgJ1x1OThBOFx1OEVDQVx1MzA2RVx1NzdGM1x1NkJCNVx1MzBGQlx1NUYxMCcsXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygyNi4yLCAwLjIsIC0xMi42KSxcbiAgICAgIG5ldyBUSFJFRS5WZWN0b3IzKDAsIDIuMCwgMCksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygzLjAsIDIuNiwgMy4wKSxcbiAgICAgIGZhbHNlLFxuICAgICk7XG4gICAgLy8gRWxldmF0ZWQgV2luZG1pbGwgVGVycmFjZVxuICAgIHRoaXMuYWRkSXNsYW5kUGxhdGZvcm0oMzAuNSwgMy4xLCAtMTQuMiwgNC42LCAyLjQsIGZhbHNlKTtcbiAgICB0aGlzLmFkZFNocmluZSgnd2luZG1pbGwnLCAnXHU5OEE4XHU4RUNBXHU1Q0Y2XHUzMDZFXHU3OTZEXHU1OEM3JywgbmV3IFRIUkVFLlZlY3RvcjMoMzEuNSwgMy4xLCAtMTUuNSkpO1xuICAgIHRoaXMuYWRkRnJhZ21lbnQoMiwgJ3dpbmRtaWxsJywgJ1x1OThBOFx1OEE2MFx1MzA3Rlx1MzA2RVx1NzdGM1x1NzI0OCcsIG5ldyBUSFJFRS5WZWN0b3IzKDI5LjAsIDMuMSwgLTEzLjUpLCAnYm90aCcpO1xuXG4gICAgLy8gU291dGhlcm4gR2FyZGVuIElzbGV0IChyZXF1aXJlcyBQcmVzZW50LWVyYSBWaW5lL1dvb2QgQnJpZGdlISlcbiAgICB0aGlzLmFkZFByZXNlbnRCcmlkZ2UobmV3IFRIUkVFLlZlY3RvcjMoMjcsIDAuNSwgMTAuOCksIG5ldyBUSFJFRS5WZWN0b3IzKDMuMiwgMC40NSwgNS4yKSk7XG4gICAgdGhpcy5hZGRJc2xhbmRQbGF0Zm9ybSgyNywgMC42LCAxNy4wLCA0LjQsIDIuMiwgZmFsc2UpO1xuICAgIHRoaXMuYWRkRnJhZ21lbnQoMywgJ3dpbmRtaWxsJywgJ1x1ODJCRFx1NTQzOVx1MzA0RFx1MzA2RVx1NzdGM1x1NzI0OCcsIG5ldyBUSFJFRS5WZWN0b3IzKDI3LCAwLjYsIDE3LjUpLCAnYm90aCcpO1xuXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgLy8gV0VTVCBDUk9TU0lORyAtPiBJU0xBTkQgMzogU3RhcmxpZ2h0IFNreSBHYXJkZW4gKC0yOCwgMS4yLCAtMilcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICB0aGlzLmFkZFJ1bmVQaWxsYXIoXG4gICAgICAncGlsbGFyX3dlc3RfYnJpZGdlJyxcbiAgICAgICdzYW5jdHVhcnknLFxuICAgICAgJ1x1ODk3Rlx1MzA2RVx1MzBFQlx1MzBGQ1x1MzBGM1x1NkE0QicsXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygtMTIuOCwgLTEuNywgLTEuNSksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygwLCAyLjAsIDApLFxuICAgICAgbmV3IFRIUkVFLlZlY3RvcjMoMy40LCAwLjgsIDMuMiksXG4gICAgICBmYWxzZSxcbiAgICApO1xuICAgIHRoaXMuYWRkQ3J1bWJsZVRpbGUoJ2NydW1ibGVfdzEnLCBuZXcgVEhSRUUuVmVjdG9yMygtMTUuNSwgMC42NSwgLTEuNSksIG5ldyBUSFJFRS5WZWN0b3IzKDIuMywgMC41LCAyLjYpKTtcbiAgICB0aGlzLmFkZENydW1ibGVUaWxlKCdjcnVtYmxlX3cyJywgbmV3IFRIUkVFLlZlY3RvcjMoLTE4LjAsIDAuOSwgLTEuNSksIG5ldyBUSFJFRS5WZWN0b3IzKDIuMywgMC41LCAyLjYpKTtcbiAgICB0aGlzLmFkZFByZXNlbnRCcmlkZ2UobmV3IFRIUkVFLlZlY3RvcjMoLTE2LjgsIDAuODUsIC0xLjUpLCBuZXcgVEhSRUUuVmVjdG9yMyg1LjQsIDAuNDUsIDMuMCkpO1xuXG4gICAgdGhpcy5hZGRJc2xhbmRQbGF0Zm9ybSgtMjgsIDEuMiwgLTIsIDExLjUsIDQuMCwgdHJ1ZSk7XG5cbiAgICAvLyBOb3J0aCBHYXplYm8gb24gU2t5IEdhcmRlblxuICAgIHRoaXMuYWRkUnVuZVBpbGxhcihcbiAgICAgICdwaWxsYXJfc2t5X25vcnRoJyxcbiAgICAgICdza3lnYXJkZW4nLFxuICAgICAgJ1x1NjYxRlx1ODk4Qlx1MzA2RVx1NkE0Qlx1NjdGMScsXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygtMjgsIC0xLjIsIC0xNC4yKSxcbiAgICAgIG5ldyBUSFJFRS5WZWN0b3IzKDAsIDIuNSwgMCksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygzLjQsIDEuMiwgMy44KSxcbiAgICAgIGZhbHNlLFxuICAgICk7XG4gICAgdGhpcy5hZGRJc2xhbmRQbGF0Zm9ybSgtMjgsIDEuNiwgLTIwLjUsIDQuNCwgMi4yLCBmYWxzZSk7XG4gICAgdGhpcy5hZGRGcmFnbWVudCg0LCAnc2t5Z2FyZGVuJywgJ1x1NjYxRlx1NUM1MVx1MzA2RVx1NzdGM1x1NzI0OCcsIG5ldyBUSFJFRS5WZWN0b3IzKC0yOCwgMS42LCAtMjAuOCksICdib3RoJyk7XG5cbiAgICAvLyBHcmFuZCBDaHJvbm9zIEFsdGFyIG9uIGZhciB3ZXN0ZXJuIHRlcnJhY2VcbiAgICB0aGlzLmFkZFN0YXRpY0JveChuZXcgVEhSRUUuVmVjdG9yMygtMzkuNSwgMS4yLCAtMiksIG5ldyBUSFJFRS5WZWN0b3IzKDQuMCwgMC41LCAzLjQpLCB0aGlzLnJ1bmVNYXQpO1xuICAgIHRoaXMuYWRkSXNsYW5kUGxhdGZvcm0oLTQ1LjUsIDEuNiwgLTIsIDUuMiwgMi42LCBmYWxzZSk7XG4gICAgdGhpcy5hZGRTaHJpbmUoJ3NreWdhcmRlbicsICdcdTY2MUZcdTg5OEJcdTMwNkVcdTU5MjdcdTc5NkRcdTU4QzcnLCBuZXcgVEhSRUUuVmVjdG9yMygtNDYuOCwgMS42LCAtMikpO1xuICAgIHRoaXMuYWRkRnJhZ21lbnQoNSwgJ3NreWdhcmRlbicsICdcdTYwQTBcdTRFNDVcdTMwNkVcdTc3RjNcdTcyNDgnLCBuZXcgVEhSRUUuVmVjdG9yMygtNDQuMCwgMS42LCAtMiksICdib3RoJyk7XG5cbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAvLyBERUNPUkFUSVZFIEZMT0FUSU5HIENMT1VEUyAmIERVU1QgTU9URVNcbiAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICBjb25zdCBjbG91ZE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhmZmY3ZWEsXG4gICAgICByb3VnaG5lc3M6IDAuOTUsXG4gICAgICBtZXRhbG5lc3M6IDAuMCxcbiAgICB9KTtcbiAgICBjb25zdCBjbG91ZEdlbyA9IG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgxLCAxMiwgMTApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjI7IGkrKykge1xuICAgICAgY29uc3QgY2cgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgIGNvbnN0IGFuZyA9IChpIC8gMjIpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBkaXN0ID0gMjggKyAoaSAlIDQpICogMTQ7XG4gICAgICBjb25zdCBiYXNlUG9zID0gbmV3IFRIUkVFLlZlY3RvcjMoTWF0aC5jb3MoYW5nKSAqIGRpc3QsIC02IC0gKGkgJSAzKSAqIDMuNSwgTWF0aC5zaW4oYW5nKSAqIGRpc3QgKiAwLjgpO1xuICAgICAgY2cucG9zaXRpb24uY29weShiYXNlUG9zKTtcbiAgICAgIGZvciAobGV0IHAgPSAwOyBwIDwgMzsgcCsrKSB7XG4gICAgICAgIGNvbnN0IHB1ZmYgPSBuZXcgVEhSRUUuTWVzaChjbG91ZEdlbywgY2xvdWRNYXQpO1xuICAgICAgICBwdWZmLnBvc2l0aW9uLnNldCgocCAtIDEpICogMi4xLCBwID09PSAxID8gMC41NSA6IDAsIChwICUgMikgKiAwLjYpO1xuICAgICAgICBwdWZmLnNjYWxlLnNldCgyLjQgKyAocCA9PT0gMSA/IDAuOCA6IDApLCAxLjMsIDEuOSk7XG4gICAgICAgIGNnLmFkZChwdWZmKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2NlbmUuYWRkKGNnKTtcbiAgICAgIHRoaXMuY2xvdWRQdWZmcy5wdXNoKHsgbWVzaDogY2csIGJhc2VQb3MsIHNwZWVkOiAwLjI1ICsgKGkgJSAzKSAqIDAuMSwgcGhhc2U6IGkgKiAxLjEgfSk7XG4gICAgfVxuXG4gICAgLy8gRmxvYXRpbmcgZ29sZGVuL2N5YW4gZHVzdCBtb3Rlc1xuICAgIGNvbnN0IG1vdGVDb3VudCA9IDE2MDtcbiAgICBjb25zdCBtb3RlUG9zID0gbmV3IEZsb2F0MzJBcnJheShtb3RlQ291bnQgKiAzKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1vdGVDb3VudDsgaSsrKSB7XG4gICAgICBtb3RlUG9zW2kgKiAzXSA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDk1O1xuICAgICAgbW90ZVBvc1tpICogMyArIDFdID0gMC41ICsgTWF0aC5yYW5kb20oKSAqIDExO1xuICAgICAgbW90ZVBvc1tpICogMyArIDJdID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNDg7XG4gICAgfVxuICAgIGNvbnN0IG1vdGVHZW8gPSBuZXcgVEhSRUUuQnVmZmVyR2VvbWV0cnkoKTtcbiAgICBtb3RlR2VvLnNldEF0dHJpYnV0ZSgncG9zaXRpb24nLCBuZXcgVEhSRUUuQnVmZmVyQXR0cmlidXRlKG1vdGVQb3MsIDMpKTtcbiAgICBjb25zdCBtb3RlTWF0ID0gbmV3IFRIUkVFLlBvaW50c01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGZmZThhMyxcbiAgICAgIHNpemU6IDAuMjIsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuNzIsXG4gICAgfSk7XG4gICAgdGhpcy5kdXN0TW90ZXMgPSBuZXcgVEhSRUUuUG9pbnRzKG1vdGVHZW8sIG1vdGVNYXQpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuZHVzdE1vdGVzKTtcblxuICAgIHRoaXMuYXBwbHlFcmFWaXNpYmlsaXR5KHRoaXMudGFyZ2V0RXJhKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRFcmEoZXJhOiBFcmEpOiB2b2lkIHtcbiAgICB0aGlzLnRhcmdldEVyYSA9IGVyYTtcbiAgICB0aGlzLmFwcGx5RXJhVmlzaWJpbGl0eShlcmEpO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseUVyYVZpc2liaWxpdHkoZXJhOiBFcmEpOiB2b2lkIHtcbiAgICBjb25zdCBpc1ByZXNlbnQgPSBlcmEgPT09ICdwcmVzZW50JztcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5pc2xhbmRUb3BNZXNoZXMpIHtcbiAgICAgIG0ubWF0ZXJpYWwgPSBpc1ByZXNlbnQgPyB0aGlzLnByZXNlbnRUb3BNYXQgOiB0aGlzLnBhc3RUb3BNYXQ7XG4gICAgfVxuICAgIGZvciAoY29uc3QgZiBvZiB0aGlzLnByZXNlbnRGb2xpYWdlKSB7XG4gICAgICBmLnZpc2libGUgPSBpc1ByZXNlbnQ7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaXRlbSBvZiB0aGlzLnByZXNlbnRPbmx5T2JqZWN0cykge1xuICAgICAgaXRlbS5tZXNoLnZpc2libGUgPSBpc1ByZXNlbnQ7XG4gICAgICBpZiAoaXRlbS5jb2xsaWRlcikgaXRlbS5jb2xsaWRlci5zZXRFbmFibGVkKGlzUHJlc2VudCk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaXRlbSBvZiB0aGlzLnBhc3RPbmx5T2JqZWN0cykge1xuICAgICAgaXRlbS5tZXNoLnZpc2libGUgPSAhaXNQcmVzZW50O1xuICAgICAgaWYgKGl0ZW0uY29sbGlkZXIpIGl0ZW0uY29sbGlkZXIuc2V0RW5hYmxlZCghaXNQcmVzZW50KTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBmcmFnIG9mIHRoaXMuZnJhZ21lbnRzKSB7XG4gICAgICBpZiAoZnJhZy5jb2xsZWN0ZWQpIHtcbiAgICAgICAgZnJhZy5ncm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgICB9IGVsc2UgaWYgKGZyYWcuZXJhVmlzaWJpbGl0eSA9PT0gJ2JvdGgnKSB7XG4gICAgICAgIGZyYWcuZ3JvdXAudmlzaWJsZSA9IHRydWU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmcmFnLmdyb3VwLnZpc2libGUgPSBmcmFnLmVyYVZpc2liaWxpdHkgPT09IGVyYTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0SXNsYW5kQXQocG9zOiBUSFJFRS5WZWN0b3IzKTogSXNsYW5kSWQge1xuICAgIGxldCBiZXN0OiBJc2xhbmRJZCA9ICdzYW5jdHVhcnknO1xuICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgZGVmIG9mIElTTEFORF9ERUZTKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChwb3MueCAtIGRlZi5jZW50ZXIueCwgcG9zLnogLSBkZWYuY2VudGVyLnopO1xuICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3QgPSBkZWYuaWQ7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyLCBlbGFwc2VkOiBudW1iZXIsIHBsYXllclBvczogVEhSRUUuVmVjdG9yMyk6IHZvaWQge1xuICAgIC8vIFNtb290aGx5IGJsZW5kIHNreSwgZm9nLCBhbmQgbGlnaHRpbmcgYmV0d2VlbiBQYXN0ICh3YXJtIGFtYmVyIHR3aWxpZ2h0KSAmIFByZXNlbnQgKHN1bm55IG1lYWRvdylcbiAgICBjb25zdCBnb2FsID0gdGhpcy50YXJnZXRFcmEgPT09ICdwcmVzZW50JyA/IDEgOiAwO1xuICAgIHRoaXMuZXJhQmxlbmQgKz0gKGdvYWwgLSB0aGlzLmVyYUJsZW5kKSAqIE1hdGgubWluKDEsIGR0ICogNC41KTtcblxuICAgIGNvbnN0IHBhc3RTa3kgPSBuZXcgVEhSRUUuQ29sb3IoMHhjOTg4NmIpO1xuICAgIGNvbnN0IHByZXNlbnRTa3kgPSBuZXcgVEhSRUUuQ29sb3IoMHg4OGNjZjIpO1xuICAgIGNvbnN0IHNreSA9IHBhc3RTa3kubGVycChwcmVzZW50U2t5LCB0aGlzLmVyYUJsZW5kKTtcbiAgICAodGhpcy5zY2VuZS5iYWNrZ3JvdW5kIGFzIFRIUkVFLkNvbG9yKS5jb3B5KHNreSk7XG4gICAgKHRoaXMuc2NlbmUuZm9nIGFzIFRIUkVFLkZvZ0V4cDIpLmNvbG9yLmNvcHkoc2t5KTtcblxuICAgIGNvbnN0IHBhc3RTdW4gPSBuZXcgVEhSRUUuQ29sb3IoMHhmZmJlODgpO1xuICAgIGNvbnN0IHByZXNlbnRTdW4gPSBuZXcgVEhSRUUuQ29sb3IoMHhmZmY0ZDQpO1xuICAgIHRoaXMuZGlyTGlnaHQuY29sb3IuY29weShwYXN0U3VuKS5sZXJwKHByZXNlbnRTdW4sIHRoaXMuZXJhQmxlbmQpO1xuICAgIHRoaXMuZGlyTGlnaHQuaW50ZW5zaXR5ID0gMi40ICsgdGhpcy5lcmFCbGVuZCAqIDAuODU7XG5cbiAgICBjb25zdCBwYXN0SGVtaVNreSA9IG5ldyBUSFJFRS5Db2xvcigweGYyYjU5MSk7XG4gICAgY29uc3QgcHJlc2VudEhlbWlTa3kgPSBuZXcgVEhSRUUuQ29sb3IoMHhkMmYwZmYpO1xuICAgIHRoaXMuaGVtaUxpZ2h0LmNvbG9yLmNvcHkocGFzdEhlbWlTa3kpLmxlcnAocHJlc2VudEhlbWlTa3ksIHRoaXMuZXJhQmxlbmQpO1xuICAgIHRoaXMuaGVtaUxpZ2h0LmludGVuc2l0eSA9IDEuNDUgKyB0aGlzLmVyYUJsZW5kICogMC40O1xuXG4gICAgLy8gRm9sbG93IHBsYXllciBsb29zZWx5IHdpdGggZGlyZWN0aW9uYWwgc2hhZG93IGZydXN0dW0gc28gc2hhZG93cyBzdGF5IGNyaXNwIGFjcm9zcyBhbGwgMyBpc2xhbmRzXG4gICAgdGhpcy5kaXJMaWdodC5wb3NpdGlvbi5zZXQocGxheWVyUG9zLnggKyAyMiwgMzQsIHBsYXllclBvcy56ICsgMTgpO1xuICAgIHRoaXMuZGlyTGlnaHQudGFyZ2V0LnBvc2l0aW9uLnNldChwbGF5ZXJQb3MueCwgMCwgcGxheWVyUG9zLnopO1xuICAgIHRoaXMuZGlyTGlnaHQudGFyZ2V0LnVwZGF0ZU1hdHJpeFdvcmxkKCk7XG5cbiAgICAvLyBBbmltYXRlIFJ1bmUgUGlsbGFycyBzbW9vdGhseVxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBpbGxhcnMpIHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IHAuaXNBY3RpdmF0ZWQgPyAxIDogMDtcbiAgICAgIGlmIChNYXRoLmFicyhwLnByb2dyZXNzIC0gdGFyZ2V0KSA+IDAuMDAxKSB7XG4gICAgICAgIGNvbnN0IGRpciA9IHRhcmdldCA+IHAucHJvZ3Jlc3MgPyAxIDogLTE7XG4gICAgICAgIHAucHJvZ3Jlc3MgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAocC5wcm9ncmVzcyArIGRpciAqIGR0ICogMS45LCAwLCAxKTtcbiAgICAgICAgY29uc3QgZWFzZWQgPSBwLnByb2dyZXNzICogcC5wcm9ncmVzcyAqICgzIC0gMiAqIHAucHJvZ3Jlc3MpO1xuICAgICAgICBjb25zdCBwb3MgPSBwLmJhc2VQb3MuY2xvbmUoKS5hZGRTY2FsZWRWZWN0b3IocC5yYWlzZWRPZmZzZXQsIGVhc2VkKTtcbiAgICAgICAgcC5ncm91cC5wb3NpdGlvbi5jb3B5KHBvcyk7XG4gICAgICAgIHAuYm9keS5zZXROZXh0S2luZW1hdGljVHJhbnNsYXRpb24oeyB4OiBwb3MueCwgeTogcG9zLnksIHo6IHBvcy56IH0pO1xuICAgICAgfVxuICAgICAgLy8gUHVsc2UgdG9wIHJ1bmUgcmluZ1xuICAgICAgcC5yaW5nTWVzaC5yb3RhdGlvbi56ID0gZWxhcHNlZCAqIChwLmlzQWN0aXZhdGVkID8gMS40IDogMC40NSk7XG4gICAgICBjb25zdCByTWF0ID0gcC5yaW5nTWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgICAgIHJNYXQuY29sb3Iuc2V0SGV4KHAuaXNBY3RpdmF0ZWQgPyAweGZmZTA2NiA6IDB4NTdlNmZmKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgQ3J1bWJsaW5nIFBhc3QgVGlsZXNcbiAgICBpZiAodGhpcy50YXJnZXRFcmEgPT09ICdwYXN0Jykge1xuICAgICAgZm9yIChjb25zdCB0aWxlIG9mIHRoaXMuY3J1bWJsZVRpbGVzKSB7XG4gICAgICAgIGlmICh0aWxlLnN0YXRlID09PSAnc29saWQnKSB7XG4gICAgICAgICAgY29uc3Qgb25UaWxlID1cbiAgICAgICAgICAgIE1hdGguYWJzKHBsYXllclBvcy54IC0gdGlsZS5iYXNlUG9zLngpIDwgdGlsZS5oYWxmRXh0ZW50cy54ICsgMC4zNSAmJlxuICAgICAgICAgICAgTWF0aC5hYnMocGxheWVyUG9zLnogLSB0aWxlLmJhc2VQb3MueikgPCB0aWxlLmhhbGZFeHRlbnRzLnogKyAwLjM1ICYmXG4gICAgICAgICAgICBNYXRoLmFicyhwbGF5ZXJQb3MueSAtICh0aWxlLmJhc2VQb3MueSArIHRpbGUuaGFsZkV4dGVudHMueSkpIDwgMC44NTtcbiAgICAgICAgICBpZiAob25UaWxlKSB7XG4gICAgICAgICAgICB0aWxlLnN0YXRlID0gJ3NoYWtpbmcnO1xuICAgICAgICAgICAgdGlsZS50aW1lciA9IDAuOTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodGlsZS5zdGF0ZSA9PT0gJ3NoYWtpbmcnKSB7XG4gICAgICAgICAgdGlsZS50aW1lciAtPSBkdDtcbiAgICAgICAgICB0aWxlLm1lc2gucG9zaXRpb24ueCA9IHRpbGUuYmFzZVBvcy54ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDQ4KSAqIDAuMDg7XG4gICAgICAgICAgdGlsZS5tZXNoLnBvc2l0aW9uLnogPSB0aWxlLmJhc2VQb3MueiArIE1hdGguY29zKGVsYXBzZWQgKiA0MikgKiAwLjA4O1xuICAgICAgICAgICh0aWxlLmNyYWNrTWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCkub3BhY2l0eSA9IDAuOTtcbiAgICAgICAgICBpZiAodGlsZS50aW1lciA8PSAwKSB7XG4gICAgICAgICAgICB0aWxlLnN0YXRlID0gJ2ZhbGxlbic7XG4gICAgICAgICAgICB0aWxlLnRpbWVyID0gMy4yO1xuICAgICAgICAgICAgdGlsZS5jb2xsaWRlci5zZXRFbmFibGVkKGZhbHNlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodGlsZS5zdGF0ZSA9PT0gJ2ZhbGxlbicpIHtcbiAgICAgICAgICB0aWxlLnRpbWVyIC09IGR0O1xuICAgICAgICAgIHRpbGUubWVzaC5wb3NpdGlvbi55IC09IGR0ICogOS4wO1xuICAgICAgICAgIHRpbGUuY3JhY2tNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgICBpZiAodGlsZS50aW1lciA8PSAwKSB7XG4gICAgICAgICAgICB0aWxlLnN0YXRlID0gJ3NvbGlkJztcbiAgICAgICAgICAgIHRpbGUubWVzaC5wb3NpdGlvbi5jb3B5KHRpbGUuYmFzZVBvcyk7XG4gICAgICAgICAgICB0aWxlLmNyYWNrTWVzaC52aXNpYmxlID0gdHJ1ZTtcbiAgICAgICAgICAgICh0aWxlLmNyYWNrTWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCkub3BhY2l0eSA9IDAuNDU7XG4gICAgICAgICAgICB0aWxlLmNvbGxpZGVyLnNldEVuYWJsZWQodHJ1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZSBTaHJpbmVzXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc2hyaW5lcykge1xuICAgICAgY29uc3Qgb3V0ZXIgPSBzLmdyb3VwLmdldE9iamVjdEJ5TmFtZSgnUGl2b3RfUmluZ091dGVyJyk7XG4gICAgICBjb25zdCBpbm5lciA9IHMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9SaW5nSW5uZXInKTtcbiAgICAgIGNvbnN0IGNyeXMgPSBzLmdyb3VwLmdldE9iamVjdEJ5TmFtZSgnUGl2b3RfQ3J5c3RhbCcpO1xuICAgICAgY29uc3Qgc3BkID0gcy5yZXN0b3JlZCA/IDEuOCA6IDAuNztcbiAgICAgIGlmIChvdXRlcikgb3V0ZXIucm90YXRpb24ueSA9IGVsYXBzZWQgKiBzcGQ7XG4gICAgICBpZiAoaW5uZXIpIGlubmVyLnJvdGF0aW9uLnggPSBlbGFwc2VkICogc3BkICogMS4zO1xuICAgICAgaWYgKGNyeXMpIHtcbiAgICAgICAgY3J5cy5yb3RhdGlvbi55ID0gLWVsYXBzZWQgKiBzcGQgKiAxLjE7XG4gICAgICAgIGNyeXMucG9zaXRpb24ueSA9IDIuMjUgKyBNYXRoLnNpbihlbGFwc2VkICogMi40KSAqIDAuMTQ7XG4gICAgICB9XG4gICAgICAocy5iZWFjb25NZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKS5vcGFjaXR5ID0gcy5yZXN0b3JlZCA/IDAuMzAgOiAwLjE0O1xuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgRnJhZ21lbnRzXG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMuZnJhZ21lbnRzKSB7XG4gICAgICBpZiAoZi5jb2xsZWN0ZWQgfHwgIWYuZ3JvdXAudmlzaWJsZSkgY29udGludWU7XG4gICAgICBjb25zdCB0YWIgPSBmLmdyb3VwLmdldE9iamVjdEJ5TmFtZSgnUGl2b3RfVGFibGV0Jyk7XG4gICAgICBpZiAodGFiKSB7XG4gICAgICAgIHRhYi5yb3RhdGlvbi55ID0gZWxhcHNlZCAqIDEuNSArIGYuaWQ7XG4gICAgICAgIHRhYi5wb3NpdGlvbi55ID0gMC43MiArIE1hdGguc2luKGVsYXBzZWQgKiAyLjYgKyBmLmlkKSAqIDAuMTY7XG4gICAgICB9XG4gICAgICBmLmF1cmFNZXNoLnJvdGF0aW9uLnogPSBlbGFwc2VkICogMS4yO1xuICAgIH1cblxuICAgIC8vIFNwaW4gV2luZG1pbGwgQmxhZGVzXG4gICAgaWYgKHRoaXMud2luZG1pbGxCbGFkZXMpIHtcbiAgICAgIHRoaXMud2luZG1pbGxCbGFkZXMucm90YXRpb24ueSA9IGVsYXBzZWQgKiAodGhpcy50YXJnZXRFcmEgPT09ICdwcmVzZW50JyA/IDEuMTUgOiAwLjM1KTtcbiAgICB9XG5cbiAgICAvLyBEcmlmdCBDbG91ZHMgJiBEdXN0XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2xvdWRQdWZmcykge1xuICAgICAgYy5tZXNoLnBvc2l0aW9uLnkgPSBjLmJhc2VQb3MueSArIE1hdGguc2luKGVsYXBzZWQgKiBjLnNwZWVkICsgYy5waGFzZSkgKiAwLjY1O1xuICAgIH1cbiAgICB0aGlzLmR1c3RNb3Rlcy5yb3RhdGlvbi55ID0gZWxhcHNlZCAqIDAuMDE1O1xuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHR5cGUgeyBFbmVteUVudGl0eSwgRW5lbXlLaW5kLCBFcmEsIElzbGFuZElkLCBQcm9qZWN0aWxlIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBJU0xBTkRfREVGUywgTG9hZGVkTW9kZWxzLCBub3JtYWxpemVNb2RlbCB9IGZyb20gJy4vd29ybGQnO1xuaW1wb3J0IHR5cGUgeyBWZnhNYW5hZ2VyIH0gZnJvbSAnLi92ZngnO1xuaW1wb3J0IHR5cGUgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuL2F1ZGlvJztcblxuaW50ZXJmYWNlIEVuZW15U3Bhd25TcGVjIHtcbiAgaWQ6IHN0cmluZztcbiAga2luZDogRW5lbXlLaW5kO1xuICBpc2xhbmQ6IElzbGFuZElkO1xuICBuYW1lSmE6IHN0cmluZztcbiAgcG9zOiBUSFJFRS5WZWN0b3IzO1xufVxuXG5jb25zdCBTUEFXTl9TUEVDUzogRW5lbXlTcGF3blNwZWNbXSA9IFtcbiAgeyBpZDogJ2JlZXRsZV9zMScsIGtpbmQ6ICdiZWV0bGUnLCBpc2xhbmQ6ICdzYW5jdHVhcnknLCBuYW1lSmE6ICdcdTZCNkZcdThFQ0FcdTc1MzJcdTg2NkInLCBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKDUuNiwgMCwgLTIuNSkgfSxcbiAgeyBpZDogJ2JlZXRsZV93MScsIGtpbmQ6ICdiZWV0bGUnLCBpc2xhbmQ6ICd3aW5kbWlsbCcsIG5hbWVKYTogJ1x1NkI2Rlx1OEVDQVx1NzUzMlx1ODY2QicsIHBvczogbmV3IFRIUkVFLlZlY3RvcjMoMjIuNSwgMC41LCAyLjUpIH0sXG4gIHsgaWQ6ICdiZWV0bGVfdzInLCBraW5kOiAnYmVldGxlJywgaXNsYW5kOiAnd2luZG1pbGwnLCBuYW1lSmE6ICdcdTZCNkZcdThFQ0FcdTc1MzJcdTg2NkInLCBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKDI5LjgsIDAuNSwgMy4yKSB9LFxuICB7IGlkOiAnZ29sZW1fdzEnLCBraW5kOiAnZ29sZW0nLCBpc2xhbmQ6ICd3aW5kbWlsbCcsIG5hbWVKYTogJ1x1NkI2QVx1MzA3Rlx1MzA2RVx1NUNBOVx1NTE3NScsIHBvczogbmV3IFRIUkVFLlZlY3RvcjMoMjYuNSwgMC41LCAtNS4wKSB9LFxuICB7IGlkOiAnd2lzcF9nMScsIGtpbmQ6ICd3aXNwJywgaXNsYW5kOiAnc2t5Z2FyZGVuJywgbmFtZUphOiAnXHU1RjcxXHUzMDZFXHU2QjhCXHU5N0ZGJywgcG9zOiBuZXcgVEhSRUUuVmVjdG9yMygtMjQuMiwgMS4yLCA0LjApIH0sXG4gIHsgaWQ6ICd3aXNwX2cyJywga2luZDogJ3dpc3AnLCBpc2xhbmQ6ICdza3lnYXJkZW4nLCBuYW1lSmE6ICdcdTVGNzFcdTMwNkVcdTZCOEJcdTk3RkYnLCBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC0yNS4yLCAxLjIsIC02LjUpIH0sXG4gIHsgaWQ6ICdib3NzX2cxJywga2luZDogJ2Jvc3MnLCBpc2xhbmQ6ICdza3lnYXJkZW4nLCBuYW1lSmE6ICdcdTVCODhcdThCNzdcdTVERThcdTUxNzVcdTMwRkJcdTMwQUZcdTMwRURcdTMwQ0VcdTMwQjknLCBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC0zMy4wLCAxLjIsIC0yLjApIH0sXG5dO1xuXG5leHBvcnQgY2xhc3MgRW5lbXlNYW5hZ2VyIHtcbiAgcHVibGljIGVuZW1pZXM6IEVuZW15RW50aXR5W10gPSBbXTtcbiAgcHVibGljIHByb2plY3RpbGVzOiBQcm9qZWN0aWxlW10gPSBbXTtcbiAgcHJpdmF0ZSBzY2VuZTogVEhSRUUuU2NlbmU7XG4gIHByaXZhdGUgbW9kZWxzOiBMb2FkZWRNb2RlbHM7XG4gIHByaXZhdGUgdmZ4OiBWZnhNYW5hZ2VyO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZE1hbmFnZXI7XG5cbiAgY29uc3RydWN0b3Ioc2NlbmU6IFRIUkVFLlNjZW5lLCBtb2RlbHM6IExvYWRlZE1vZGVscywgdmZ4OiBWZnhNYW5hZ2VyLCBzb3VuZDogU291bmRNYW5hZ2VyKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMubW9kZWxzID0gbW9kZWxzO1xuICAgIHRoaXMudmZ4ID0gdmZ4O1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLnNwYXduQWxsKCk7XG4gIH1cblxuICBwdWJsaWMgc3Bhd25BbGwoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgdGhpcy5zY2VuZS5yZW1vdmUoZS5ncm91cCk7XG4gICAgICB0aGlzLnNjZW5lLnJlbW92ZShlLnRlbGVncmFwaE1lc2gpO1xuICAgICAgdGhpcy5zY2VuZS5yZW1vdmUoZS50ZWxlZ3JhcGhJbm5lcik7XG4gICAgfVxuICAgIHRoaXMuZW5lbWllcyA9IFtdO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnByb2plY3RpbGVzKSB7XG4gICAgICB0aGlzLnNjZW5lLnJlbW92ZShwLm1lc2gpO1xuICAgIH1cbiAgICB0aGlzLnByb2plY3RpbGVzID0gW107XG5cbiAgICBmb3IgKGNvbnN0IHNwZWMgb2YgU1BBV05fU1BFQ1MpIHtcbiAgICAgIHRoaXMuZW5lbWllcy5wdXNoKHRoaXMuY3JlYXRlRW5lbXkoc3BlYykpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRW5lbXkoc3BlYzogRW5lbXlTcGF3blNwZWMpOiBFbmVteUVudGl0eSB7XG4gICAgbGV0IHJhdyA9IHRoaXMubW9kZWxzLmJlZXRsZTtcbiAgICBsZXQgaGVpZ2h0ID0gMC45NTtcbiAgICBsZXQgbWF4SHAgPSA2NTtcbiAgICBsZXQgc3BlZWQgPSAzLjU7XG4gICAgbGV0IGFnZ3JvUmFuZ2UgPSAxMC41O1xuICAgIGxldCBhdHRhY2tSYW5nZSA9IDIuNDtcbiAgICBsZXQgcmFkaXVzID0gMC43O1xuXG4gICAgaWYgKHNwZWMua2luZCA9PT0gJ3dpc3AnKSB7XG4gICAgICByYXcgPSB0aGlzLm1vZGVscy53aXNwO1xuICAgICAgaGVpZ2h0ID0gMS40NTtcbiAgICAgIG1heEhwID0gNzU7XG4gICAgICBzcGVlZCA9IDMuMDtcbiAgICAgIGFnZ3JvUmFuZ2UgPSAxMy4wO1xuICAgICAgYXR0YWNrUmFuZ2UgPSA4LjU7XG4gICAgICByYWRpdXMgPSAwLjY1O1xuICAgIH0gZWxzZSBpZiAoc3BlYy5raW5kID09PSAnZ29sZW0nKSB7XG4gICAgICByYXcgPSB0aGlzLm1vZGVscy5nb2xlbTtcbiAgICAgIGhlaWdodCA9IDIuNDU7XG4gICAgICBtYXhIcCA9IDE0MDtcbiAgICAgIHNwZWVkID0gMi40O1xuICAgICAgYWdncm9SYW5nZSA9IDExLjA7XG4gICAgICBhdHRhY2tSYW5nZSA9IDMuMTtcbiAgICAgIHJhZGl1cyA9IDEuMDU7XG4gICAgfSBlbHNlIGlmIChzcGVjLmtpbmQgPT09ICdib3NzJykge1xuICAgICAgcmF3ID0gdGhpcy5tb2RlbHMuZ29sZW07XG4gICAgICBoZWlnaHQgPSAzLjM7XG4gICAgICBtYXhIcCA9IDI2MDtcbiAgICAgIHNwZWVkID0gMi44O1xuICAgICAgYWdncm9SYW5nZSA9IDEzLjU7XG4gICAgICBhdHRhY2tSYW5nZSA9IDMuODtcbiAgICAgIHJhZGl1cyA9IDEuMzU7XG4gICAgfVxuXG4gICAgY29uc3QgZ3JvdXAgPSBub3JtYWxpemVNb2RlbChyYXcsIGhlaWdodCk7XG4gICAgZ3JvdXAucG9zaXRpb24uY29weShzcGVjLnBvcyk7XG4gICAgdGhpcy5zY2VuZS5hZGQoZ3JvdXApO1xuXG4gICAgLy8gQm9zcyBnb2xkZW4tYW1iZXIgY3Jvd24gdGludCBvbiBnbG93aW5nIGNvcmUgJiBleWVzIG9ubHlcbiAgICBpZiAoc3BlYy5raW5kID09PSAnYm9zcycpIHtcbiAgICAgIGdyb3VwLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgICAgaWYgKChvYmogYXMgVEhSRUUuTWVzaCkuaXNNZXNoKSB7XG4gICAgICAgICAgY29uc3QgbSA9IChvYmogYXMgVEhSRUUuTWVzaCkubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gICAgICAgICAgaWYgKG0gJiYgKG0uZW1pc3NpdmUuciArIG0uZW1pc3NpdmUuZyArIG0uZW1pc3NpdmUuYikgPiAwLjIpIHtcbiAgICAgICAgICAgIGNvbnN0IGNsb25lZCA9IG0uY2xvbmUoKTtcbiAgICAgICAgICAgIGNsb25lZC5lbWlzc2l2ZS5zZXRIZXgoMHhmZjlhMmUpO1xuICAgICAgICAgICAgY2xvbmVkLmNvbG9yLnNldEhleCgweGZmYzg1Nyk7XG4gICAgICAgICAgICAob2JqIGFzIFRIUkVFLk1lc2gpLm1hdGVyaWFsID0gY2xvbmVkO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgdGVsZVJhZGl1cyA9IHNwZWMua2luZCA9PT0gJ2Jvc3MnID8gNC4yIDogc3BlYy5raW5kID09PSAnZ29sZW0nID8gMy4yIDogMS44O1xuICAgIGNvbnN0IG91dGVyR2VvID0gbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSh0ZWxlUmFkaXVzICogMC44NiwgdGVsZVJhZGl1cywgMzIpO1xuICAgIGNvbnN0IG91dGVyTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGZmM2Q1YSxcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuNzgsXG4gICAgfSk7XG4gICAgY29uc3QgdGVsZWdyYXBoTWVzaCA9IG5ldyBUSFJFRS5NZXNoKG91dGVyR2VvLCBvdXRlck1hdCk7XG4gICAgdGVsZWdyYXBoTWVzaC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIHRlbGVncmFwaE1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRlbGVncmFwaE1lc2gpO1xuXG4gICAgY29uc3QgaW5uZXJHZW8gPSBuZXcgVEhSRUUuQ2lyY2xlR2VvbWV0cnkodGVsZVJhZGl1cywgMzIpO1xuICAgIGNvbnN0IGlubmVyTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGZmNWEzNixcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuMjgsXG4gICAgfSk7XG4gICAgY29uc3QgdGVsZWdyYXBoSW5uZXIgPSBuZXcgVEhSRUUuTWVzaChpbm5lckdlbywgaW5uZXJNYXQpO1xuICAgIHRlbGVncmFwaElubmVyLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgdGVsZWdyYXBoSW5uZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRlbGVncmFwaElubmVyKTtcblxuICAgIHJldHVybiB7XG4gICAgICBpZDogc3BlYy5pZCxcbiAgICAgIGtpbmQ6IHNwZWMua2luZCxcbiAgICAgIGlzbGFuZDogc3BlYy5pc2xhbmQsXG4gICAgICBuYW1lSmE6IHNwZWMubmFtZUphLFxuICAgICAgZ3JvdXAsXG4gICAgICBocDogbWF4SHAsXG4gICAgICBtYXhIcCxcbiAgICAgIHBvczogc3BlYy5wb3MuY2xvbmUoKSxcbiAgICAgIGhvbWVQb3M6IHNwZWMucG9zLmNsb25lKCksXG4gICAgICB2ZWw6IG5ldyBUSFJFRS5WZWN0b3IzKCksXG4gICAgICB5YXc6IDAsXG4gICAgICByYWRpdXMsXG4gICAgICBzcGVlZCxcbiAgICAgIGFnZ3JvUmFuZ2UsXG4gICAgICBhdHRhY2tSYW5nZSxcbiAgICAgIHN0YXRlOiAnaWRsZScsXG4gICAgICBzdGF0ZVRpbWVyOiAwLFxuICAgICAgYXR0YWNrQ29vbGRvd246IDAuNixcbiAgICAgIGhpdEZsYXNoVGltZXI6IDAsXG4gICAgICB0ZWxlZ3JhcGhNZXNoLFxuICAgICAgdGVsZWdyYXBoSW5uZXIsXG4gICAgICBjaGFyZ2VEaXI6IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAsIDEpLFxuICAgICAgYXR0YWNrRGVhbHQ6IGZhbHNlLFxuICAgICAgZGVhdGhUaW1lcjogMCxcbiAgICAgIHJlc3Bhd25UaW1lcjogMCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGRhbWFnZUVuZW15KFxuICAgIGVuZW15OiBFbmVteUVudGl0eSxcbiAgICBhbW91bnQ6IG51bWJlcixcbiAgICBrbm9ja0RpcjogVEhSRUUuVmVjdG9yMyxcbiAgICBrbm9ja1NwZWVkOiBudW1iZXIsXG4gICk6IGJvb2xlYW4ge1xuICAgIGlmIChlbmVteS5zdGF0ZSA9PT0gJ2RlYWQnKSByZXR1cm4gZmFsc2U7XG4gICAgZW5lbXkuaHAgPSBNYXRoLm1heCgwLCBlbmVteS5ocCAtIGFtb3VudCk7XG4gICAgZW5lbXkuaGl0Rmxhc2hUaW1lciA9IDAuMTQ7XG4gICAgZW5lbXkudmVsLnggPSBrbm9ja0Rpci54ICoga25vY2tTcGVlZDtcbiAgICBlbmVteS52ZWwueiA9IGtub2NrRGlyLnogKiBrbm9ja1NwZWVkO1xuXG4gICAgdGhpcy52Znguc3Bhd25CdXJzdChlbmVteS5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMC45LCAwKSksIDB4ZmZlMDY2LCA4LCA0LjUpO1xuICAgIHRoaXMudmZ4LnNwYXduRGFtYWdlUG9wdXAoZW5lbXkucG9zLCBgJHtNYXRoLnJvdW5kKGFtb3VudCl9YCwgYW1vdW50ID49IDM4ID8gJyNmZmRmNmInIDogJyNmZmZmZmYnKTtcblxuICAgIGlmIChlbmVteS5ocCA8PSAwKSB7XG4gICAgICBlbmVteS5zdGF0ZSA9ICdkZWFkJztcbiAgICAgIGVuZW15LmRlYXRoVGltZXIgPSAwLjU1O1xuICAgICAgZW5lbXkucmVzcGF3blRpbWVyID0gZW5lbXkua2luZCA9PT0gJ2Jvc3MnID8gOTk5OSA6IDIyLjA7XG4gICAgICBlbmVteS50ZWxlZ3JhcGhNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIGVuZW15LnRlbGVncmFwaElubmVyLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIHRoaXMudmZ4LnNwYXduUHVsc2VSaW5nKGVuZW15LnBvcywgMHg1N2U2ZmYsIDMuMCwgMC41KTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAoZW5lbXkua2luZCAhPT0gJ2Jvc3MnICYmIGVuZW15LnN0YXRlICE9PSAnd2luZHVwJykge1xuICAgICAgZW5lbXkuc3RhdGUgPSAnc3RhZ2dlcic7XG4gICAgICBlbmVteS5zdGF0ZVRpbWVyID0gMC4yNDtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShcbiAgICBkdDogbnVtYmVyLFxuICAgIGVsYXBzZWQ6IG51bWJlcixcbiAgICBwbGF5ZXJQb3M6IFRIUkVFLlZlY3RvcjMsXG4gICAgZXJhOiBFcmEsXG4gICAgcmVzdG9yZWRJc2xhbmRzOiBTZXQ8SXNsYW5kSWQ+LFxuICAgIG9uSGl0UGxheWVyOiAoZG1nOiBudW1iZXIsIGZyb21Qb3M6IFRIUkVFLlZlY3RvcjMpID0+IHZvaWQsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHRtcERpciA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG5cbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBpZiAoZS5zdGF0ZSA9PT0gJ2RlYWQnKSB7XG4gICAgICAgIGlmIChlLmRlYXRoVGltZXIgPiAwKSB7XG4gICAgICAgICAgZS5kZWF0aFRpbWVyIC09IGR0O1xuICAgICAgICAgIGNvbnN0IHMgPSBNYXRoLm1heCgwLjAxLCBlLmRlYXRoVGltZXIgLyAwLjU1KTtcbiAgICAgICAgICBlLmdyb3VwLnNjYWxlLnNldFNjYWxhcihzKTtcbiAgICAgICAgICBlLmdyb3VwLnJvdGF0aW9uLnkgKz0gZHQgKiAxMDtcbiAgICAgICAgICBpZiAoZS5kZWF0aFRpbWVyIDw9IDApIHtcbiAgICAgICAgICAgIGUuZ3JvdXAudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChlLmtpbmQgIT09ICdib3NzJykge1xuICAgICAgICAgIGUucmVzcGF3blRpbWVyIC09IGR0O1xuICAgICAgICAgIGlmIChlLnJlc3Bhd25UaW1lciA8PSAwICYmIGVyYSA9PT0gJ3Bhc3QnKSB7XG4gICAgICAgICAgICBlLmhwID0gZS5tYXhIcDtcbiAgICAgICAgICAgIGUucG9zLmNvcHkoZS5ob21lUG9zKTtcbiAgICAgICAgICAgIGUuZ3JvdXAucG9zaXRpb24uY29weShlLnBvcyk7XG4gICAgICAgICAgICBlLmdyb3VwLnNjYWxlLnNldFNjYWxhcigxKTtcbiAgICAgICAgICAgIGUuZ3JvdXAudmlzaWJsZSA9IHRydWU7XG4gICAgICAgICAgICBlLnN0YXRlID0gJ2lkbGUnO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgdGhpcyBpc2xhbmQgaXMgcmVzdG9yZWQgYW5kIHdlIGFyZSBpbiB0aGUgc3VubnkgUHJlc2VudCwgbm9uLWJvc3MgY29ycnVwdGVkIGZvZXMgc2x1bWJlciBwZWFjZWZ1bGx5XG4gICAgICBjb25zdCBjYWxtZWQgPSBlcmEgPT09ICdwcmVzZW50JyAmJiByZXN0b3JlZElzbGFuZHMuaGFzKGUuaXNsYW5kKSAmJiBlLmtpbmQgIT09ICdib3NzJztcbiAgICAgIGlmIChjYWxtZWQpIHtcbiAgICAgICAgZS5ncm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgIGUudGVsZWdyYXBoTWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgIGUudGVsZWdyYXBoSW5uZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGUuZ3JvdXAudmlzaWJsZSA9IHRydWU7XG5cbiAgICAgIC8vIEhpdCBmbGFzaCB2aXN1YWxcbiAgICAgIGlmIChlLmhpdEZsYXNoVGltZXIgPiAwKSB7XG4gICAgICAgIGUuaGl0Rmxhc2hUaW1lciAtPSBkdDtcbiAgICAgICAgY29uc3Qgc2MgPSAxICsgTWF0aC5zaW4oZS5oaXRGbGFzaFRpbWVyICogMzUpICogMC4wODtcbiAgICAgICAgZS5ncm91cC5zY2FsZS5zZXQoc2MsIDEgLyBzYywgc2MpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZS5ncm91cC5zY2FsZS5zZXRTY2FsYXIoMSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEtub2NrYmFjayBkYW1waW5nXG4gICAgICBlLnBvcy54ICs9IGUudmVsLnggKiBkdDtcbiAgICAgIGUucG9zLnogKz0gZS52ZWwueiAqIGR0O1xuICAgICAgZS52ZWwubXVsdGlwbHlTY2FsYXIoTWF0aC5tYXgoMCwgMSAtIGR0ICogOCkpO1xuXG4gICAgICAvLyBLZWVwIGVuZW15IHNhZmVseSBpbnNpZGUgaXRzIGhvbWUgaXNsYW5kXG4gICAgICBjb25zdCBpc2wgPSBJU0xBTkRfREVGUy5maW5kKChkKSA9PiBkLmlkID09PSBlLmlzbGFuZCk7XG4gICAgICBpZiAoaXNsKSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZS5wb3MueCAtIGlzbC5jZW50ZXIueDtcbiAgICAgICAgY29uc3QgZHogPSBlLnBvcy56IC0gaXNsLmNlbnRlci56O1xuICAgICAgICBjb25zdCBkaXN0RnJvbUNlbnRlciA9IE1hdGguaHlwb3QoZHgsIGR6KTtcbiAgICAgICAgY29uc3QgbWF4UiA9IGlzbC5yYWRpdXMgLSAxLjM7XG4gICAgICAgIGlmIChkaXN0RnJvbUNlbnRlciA+IG1heFIgJiYgZGlzdEZyb21DZW50ZXIgPiAwLjAwMSkge1xuICAgICAgICAgIGUucG9zLnggPSBpc2wuY2VudGVyLnggKyAoZHggLyBkaXN0RnJvbUNlbnRlcikgKiBtYXhSO1xuICAgICAgICAgIGUucG9zLnogPSBpc2wuY2VudGVyLnogKyAoZHogLyBkaXN0RnJvbUNlbnRlcikgKiBtYXhSO1xuICAgICAgICB9XG4gICAgICAgIGUucG9zLnkgPSBpc2wuZmxvb3JZO1xuICAgICAgfVxuXG4gICAgICBpZiAoZS5hdHRhY2tDb29sZG93biA+IDApIGUuYXR0YWNrQ29vbGRvd24gLT0gZHQ7XG5cbiAgICAgIGNvbnN0IGRpc3RUb1BsYXllciA9IGUucG9zLmRpc3RhbmNlVG8ocGxheWVyUG9zKTtcbiAgICAgIGNvbnN0IHNhbWVIZWlnaHQgPSBNYXRoLmFicyhwbGF5ZXJQb3MueSAtIGUucG9zLnkpIDwgMy4wO1xuXG4gICAgICBpZiAoZS5zdGF0ZSA9PT0gJ2lkbGUnKSB7XG4gICAgICAgIGlmIChkaXN0VG9QbGF5ZXIgPCBlLmFnZ3JvUmFuZ2UgJiYgc2FtZUhlaWdodCkge1xuICAgICAgICAgIGUuc3RhdGUgPSAnY2hhc2UnO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIEdlbnRsZSBwYXRyb2wgYm9iXG4gICAgICAgICAgZS55YXcgKz0gZHQgKiAwLjU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5zdGF0ZSA9PT0gJ2NoYXNlJykge1xuICAgICAgICBpZiAoZGlzdFRvUGxheWVyID4gZS5hZ2dyb1JhbmdlICogMS40NSB8fCAhc2FtZUhlaWdodCkge1xuICAgICAgICAgIGUuc3RhdGUgPSAnaWRsZSc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdG1wRGlyLnN1YlZlY3RvcnMocGxheWVyUG9zLCBlLnBvcyk7XG4gICAgICAgICAgdG1wRGlyLnkgPSAwO1xuICAgICAgICAgIGlmICh0bXBEaXIubGVuZ3RoU3EoKSA+IDAuMDAxKSB7XG4gICAgICAgICAgICB0bXBEaXIubm9ybWFsaXplKCk7XG4gICAgICAgICAgICBlLnlhdyA9IE1hdGguYXRhbjIodG1wRGlyLngsIHRtcERpci56KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGRpc3RUb1BsYXllciA8PSBlLmF0dGFja1JhbmdlICYmIGUuYXR0YWNrQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgICAgZS5zdGF0ZSA9ICd3aW5kdXAnO1xuICAgICAgICAgICAgZS5zdGF0ZVRpbWVyID0gZS5raW5kID09PSAnYmVldGxlJyA/IDAuNjUgOiBlLmtpbmQgPT09ICd3aXNwJyA/IDAuODUgOiAwLjk1O1xuICAgICAgICAgICAgZS5jaGFyZ2VEaXIuY29weSh0bXBEaXIpO1xuICAgICAgICAgICAgZS5hdHRhY2tEZWFsdCA9IGZhbHNlO1xuICAgICAgICAgICAgZS50ZWxlZ3JhcGhNZXNoLnZpc2libGUgPSB0cnVlO1xuICAgICAgICAgICAgZS50ZWxlZ3JhcGhJbm5lci52aXNpYmxlID0gdHJ1ZTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGRpc3RUb1BsYXllciA+IGUuYXR0YWNrUmFuZ2UgKiAwLjg1KSB7XG4gICAgICAgICAgICBlLnBvcy54ICs9IHRtcERpci54ICogZS5zcGVlZCAqIGR0O1xuICAgICAgICAgICAgZS5wb3MueiArPSB0bXBEaXIueiAqIGUuc3BlZWQgKiBkdDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5zdGF0ZSA9PT0gJ3N0YWdnZXInKSB7XG4gICAgICAgIGUuc3RhdGVUaW1lciAtPSBkdDtcbiAgICAgICAgZS50ZWxlZ3JhcGhNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgZS50ZWxlZ3JhcGhJbm5lci52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgIGlmIChlLnN0YXRlVGltZXIgPD0gMCkge1xuICAgICAgICAgIGUuc3RhdGUgPSAnY2hhc2UnO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGUuc3RhdGUgPT09ICd3aW5kdXAnKSB7XG4gICAgICAgIGUuc3RhdGVUaW1lciAtPSBkdDtcbiAgICAgICAgY29uc3QgdG90YWxXaW5kdXAgPSBlLmtpbmQgPT09ICdiZWV0bGUnID8gMC42NSA6IGUua2luZCA9PT0gJ3dpc3AnID8gMC44NSA6IDAuOTU7XG4gICAgICAgIGNvbnN0IHBjdCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCgxIC0gZS5zdGF0ZVRpbWVyIC8gdG90YWxXaW5kdXAsIDAuMDUsIDEpO1xuXG4gICAgICAgIC8vIFRlbGVncmFwaCB2aXN1YWxzXG4gICAgICAgIGNvbnN0IHRlbGVQb3MgPSBlLmtpbmQgPT09ICdiZWV0bGUnXG4gICAgICAgICAgPyBlLnBvcy5jbG9uZSgpLmFkZFNjYWxlZFZlY3RvcihlLmNoYXJnZURpciwgMS4zNSlcbiAgICAgICAgICA6IGUucG9zLmNsb25lKCk7XG4gICAgICAgIGUudGVsZWdyYXBoTWVzaC5wb3NpdGlvbi5zZXQodGVsZVBvcy54LCBlLnBvcy55ICsgMC4wNiwgdGVsZVBvcy56KTtcbiAgICAgICAgZS50ZWxlZ3JhcGhJbm5lci5wb3NpdGlvbi5zZXQodGVsZVBvcy54LCBlLnBvcy55ICsgMC4wNSwgdGVsZVBvcy56KTtcbiAgICAgICAgZS50ZWxlZ3JhcGhJbm5lci5zY2FsZS5zZXRTY2FsYXIocGN0KTtcblxuICAgICAgICBpZiAoZS5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgICBlLnRlbGVncmFwaE1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICAgIGUudGVsZWdyYXBoSW5uZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICAgIGUuc3RhdGUgPSAnYXR0YWNrJztcbiAgICAgICAgICBlLnN0YXRlVGltZXIgPSBlLmtpbmQgPT09ICdiZWV0bGUnID8gMC4yOCA6IDAuMjU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5zdGF0ZSA9PT0gJ2F0dGFjaycpIHtcbiAgICAgICAgZS5zdGF0ZVRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoZS5raW5kID09PSAnYmVldGxlJykge1xuICAgICAgICAgIGUucG9zLnggKz0gZS5jaGFyZ2VEaXIueCAqIDExLjUgKiBkdDtcbiAgICAgICAgICBlLnBvcy56ICs9IGUuY2hhcmdlRGlyLnogKiAxMS41ICogZHQ7XG4gICAgICAgICAgaWYgKCFlLmF0dGFja0RlYWx0ICYmIGUucG9zLmRpc3RhbmNlVG8ocGxheWVyUG9zKSA8IDEuNTUpIHtcbiAgICAgICAgICAgIGUuYXR0YWNrRGVhbHQgPSB0cnVlO1xuICAgICAgICAgICAgb25IaXRQbGF5ZXIoMTQsIGUucG9zKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoZS5raW5kID09PSAnd2lzcCcpIHtcbiAgICAgICAgICBpZiAoIWUuYXR0YWNrRGVhbHQpIHtcbiAgICAgICAgICAgIGUuYXR0YWNrRGVhbHQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5zcGF3bldpc3BCb2x0KGUucG9zLCBwbGF5ZXJQb3MpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBHb2xlbSAvIEJvc3MgQW9FIHNsYW1cbiAgICAgICAgICBpZiAoIWUuYXR0YWNrRGVhbHQpIHtcbiAgICAgICAgICAgIGUuYXR0YWNrRGVhbHQgPSB0cnVlO1xuICAgICAgICAgICAgY29uc3Qgc2xhbVIgPSBlLmtpbmQgPT09ICdib3NzJyA/IDQuMyA6IDMuMztcbiAgICAgICAgICAgIHRoaXMudmZ4LnNwYXduUHVsc2VSaW5nKGUucG9zLCAweGZmNGI2ZSwgc2xhbVIsIDAuNDIpO1xuICAgICAgICAgICAgdGhpcy52Znguc3Bhd25CdXJzdChlLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAwLjMsIDApKSwgMHhmZjdiNDcsIDEyLCA1LjUpO1xuICAgICAgICAgICAgY29uc3QgaG9yaXpEaXN0ID0gTWF0aC5oeXBvdChwbGF5ZXJQb3MueCAtIGUucG9zLngsIHBsYXllclBvcy56IC0gZS5wb3Mueik7XG4gICAgICAgICAgICBpZiAoaG9yaXpEaXN0IDw9IHNsYW1SICYmIE1hdGguYWJzKHBsYXllclBvcy55IC0gZS5wb3MueSkgPCAyLjIpIHtcbiAgICAgICAgICAgICAgb25IaXRQbGF5ZXIoZS5raW5kID09PSAnYm9zcycgPyAyNCA6IDE4LCBlLnBvcyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGUuc3RhdGVUaW1lciA8PSAwKSB7XG4gICAgICAgICAgZS5zdGF0ZSA9ICdyZWNvdmVyJztcbiAgICAgICAgICBlLnN0YXRlVGltZXIgPSBlLmtpbmQgPT09ICdib3NzJyA/IDAuNjUgOiAwLjk7XG4gICAgICAgICAgZS5hdHRhY2tDb29sZG93biA9IGUua2luZCA9PT0gJ2Jvc3MnID8gMS4xIDogMS40NTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLnN0YXRlID09PSAncmVjb3ZlcicpIHtcbiAgICAgICAgZS5zdGF0ZVRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoZS5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgICBlLnN0YXRlID0gJ2NoYXNlJztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBBcHBseSB0cmFuc2Zvcm0gJiBiZXNwb2tlIHBpdm90IGFuaW1hdGlvbnMgcGVyIGVuZW15IGtpbmRcbiAgICAgIGUuZ3JvdXAucG9zaXRpb24uY29weShlLnBvcyk7XG4gICAgICBlLmdyb3VwLnJvdGF0aW9uLnkgPSBlLnlhdztcblxuICAgICAgaWYgKGUua2luZCA9PT0gJ2JlZXRsZScpIHtcbiAgICAgICAgY29uc3QgZ2VhciA9IGUuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9HZWFyJyk7XG4gICAgICAgIGlmIChnZWFyKSBnZWFyLnJvdGF0aW9uLnogPSBlbGFwc2VkICogKGUuc3RhdGUgPT09ICd3aW5kdXAnID8gMTQgOiA0KTtcbiAgICAgIH0gZWxzZSBpZiAoZS5raW5kID09PSAnd2lzcCcpIHtcbiAgICAgICAgY29uc3QgYm9keSA9IGUuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9Cb2R5Jyk7XG4gICAgICAgIGNvbnN0IHJpbmdBID0gZS5ncm91cC5nZXRPYmplY3RCeU5hbWUoJ1Bpdm90X1JpbmdBJyk7XG4gICAgICAgIGNvbnN0IHJpbmdCID0gZS5ncm91cC5nZXRPYmplY3RCeU5hbWUoJ1Bpdm90X1JpbmdCJyk7XG4gICAgICAgIGlmIChib2R5KSBib2R5LnBvc2l0aW9uLnkgPSAwLjk1ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDMuMCArIGUucG9zLngpICogMC4xNDtcbiAgICAgICAgaWYgKHJpbmdBKSByaW5nQS5yb3RhdGlvbi55ID0gZWxhcHNlZCAqIDIuMjtcbiAgICAgICAgaWYgKHJpbmdCKSByaW5nQi5yb3RhdGlvbi54ID0gZWxhcHNlZCAqIDIuNjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGFybUwgPSBlLmdyb3VwLmdldE9iamVjdEJ5TmFtZSgnUGl2b3RfQXJtTCcpO1xuICAgICAgICBjb25zdCBhcm1SID0gZS5ncm91cC5nZXRPYmplY3RCeU5hbWUoJ1Bpdm90X0FybVInKTtcbiAgICAgICAgY29uc3QgcmFpc2UgPSBlLnN0YXRlID09PSAnd2luZHVwJyA/IC0yLjEgOiBlLnN0YXRlID09PSAnYXR0YWNrJyA/IDAuNyA6IE1hdGguc2luKGVsYXBzZWQgKiAzKSAqIDAuMTg7XG4gICAgICAgIGlmIChhcm1MKSBhcm1MLnJvdGF0aW9uLnggPSByYWlzZTtcbiAgICAgICAgaWYgKGFybVIpIGFybVIucm90YXRpb24ueCA9IHJhaXNlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBXaXNwIFByb2plY3RpbGVzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucHJvamVjdGlsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnByb2plY3RpbGVzW2ldO1xuICAgICAgcC5saWZlIC09IGR0O1xuICAgICAgcC5wb3MuYWRkU2NhbGVkVmVjdG9yKHAudmVsLCBkdCk7XG4gICAgICBwLm1lc2gucG9zaXRpb24uY29weShwLnBvcyk7XG4gICAgICBwLm1lc2gucm90YXRpb24ueSArPSBkdCAqIDg7XG5cbiAgICAgIGNvbnN0IHBsYXllckNlbnRlciA9IHBsYXllclBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAwLjg1LCAwKSk7XG4gICAgICBpZiAocC5wb3MuZGlzdGFuY2VUbyhwbGF5ZXJDZW50ZXIpIDwgcC5yYWRpdXMgKyAwLjU1KSB7XG4gICAgICAgIG9uSGl0UGxheWVyKHAuZGFtYWdlLCBwLnBvcyk7XG4gICAgICAgIHAubGlmZSA9IDA7XG4gICAgICB9XG5cbiAgICAgIGlmIChwLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLnNjZW5lLnJlbW92ZShwLm1lc2gpO1xuICAgICAgICBwLm1lc2guZ2VvbWV0cnkuZGlzcG9zZSgpO1xuICAgICAgICAocC5tZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1hdGVyaWFsKS5kaXNwb3NlKCk7XG4gICAgICAgIHRoaXMucHJvamVjdGlsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25XaXNwQm9sdChmcm9tUG9zOiBUSFJFRS5WZWN0b3IzLCB0YXJnZXRQb3M6IFRIUkVFLlZlY3RvcjMpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydCA9IGZyb21Qb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMS4wLCAwKSk7XG4gICAgY29uc3QgZGlyID0gdGFyZ2V0UG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAuODUsIDApKS5zdWIoc3RhcnQpLm5vcm1hbGl6ZSgpO1xuICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC4yNiwgMSksXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhjODZiZmYgfSksXG4gICAgKTtcbiAgICBtZXNoLnBvc2l0aW9uLmNvcHkoc3RhcnQpO1xuICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuICAgIHRoaXMucHJvamVjdGlsZXMucHVzaCh7XG4gICAgICBtZXNoLFxuICAgICAgcG9zOiBzdGFydCxcbiAgICAgIHZlbDogZGlyLm11bHRpcGx5U2NhbGFyKDEwLjUpLFxuICAgICAgbGlmZTogMi4yLFxuICAgICAgZGFtYWdlOiAxNCxcbiAgICAgIHJhZGl1czogMC4zLFxuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHR5cGUgUkFQSUVSIGZyb20gJ0BkaW1mb3JnZS9yYXBpZXIzZC1jb21wYXQnO1xuaW1wb3J0IHsgbm9ybWFsaXplTW9kZWwgfSBmcm9tICcuL3dvcmxkJztcbmltcG9ydCB0eXBlIHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IFZmeE1hbmFnZXIgfSBmcm9tICcuL3ZmeCc7XG5pbXBvcnQgdHlwZSB7IEVuZW15TWFuYWdlciB9IGZyb20gJy4vZW5lbWllcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGxheWVySW5wdXRTdGF0ZSB7XG4gIG1vdmVYOiBudW1iZXI7XG4gIG1vdmVaOiBudW1iZXI7XG4gIGF0dGFja1ByZXNzZWQ6IGJvb2xlYW47XG4gIHNwaW5QcmVzc2VkOiBib29sZWFuO1xuICBkb2RnZVByZXNzZWQ6IGJvb2xlYW47XG4gIHRyYW5zZm9ybVByZXNzZWQ6IGJvb2xlYW47XG4gIHRpbWVTaGlmdFByZXNzZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBjbGFzcyBQbGF5ZXJDb250cm9sbGVyIHtcbiAgcHVibGljIGdyb3VwOiBUSFJFRS5Hcm91cDtcbiAgcHVibGljIHBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAuMSwgNy44KTtcbiAgcHVibGljIHlhdyA9IE1hdGguUEk7IC8vIEZhY2luZyAtWiB0b3dhcmQgU2FuY3R1YXJ5IFNocmluZSBhdCBzcGF3biFcbiAgcHVibGljIGhwID0gMTAwO1xuICBwdWJsaWMgbWF4SHAgPSAxMDA7XG4gIHB1YmxpYyBydW5lRW5lcmd5ID0gMTAwO1xuICBwdWJsaWMgbWF4UnVuZUVuZXJneSA9IDEwMDtcblxuICBwdWJsaWMgY29tYm9TdGVwID0gMDtcbiAgcHVibGljIGlzRG9kZ2luZyA9IGZhbHNlO1xuICBwdWJsaWMgaXNTcGlubmluZyA9IGZhbHNlO1xuICBwdWJsaWMgaW52dWxuVGltZXIgPSAwO1xuXG4gIHByaXZhdGUgYm9keVBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHByaXZhdGUgaGVhZFBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHByaXZhdGUgYXJtTFBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHByaXZhdGUgYXJtUlBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHByaXZhdGUgbGVnTFBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHByaXZhdGUgbGVnUlBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHByaXZhdGUgdGFpbFBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHByaXZhdGUgc2F0Y2hlbFBpdm90OiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG5cbiAgcHJpdmF0ZSByYXBpZXI6IHR5cGVvZiBSQVBJRVI7XG4gIHByaXZhdGUgcGh5c2ljc1dvcmxkOiBSQVBJRVIuV29ybGQ7XG4gIHByaXZhdGUgY29udHJvbGxlcjogUkFQSUVSLktpbmVtYXRpY0NoYXJhY3RlckNvbnRyb2xsZXI7XG4gIHByaXZhdGUgYm9keTogUkFQSUVSLlJpZ2lkQm9keTtcbiAgcHJpdmF0ZSBjb2xsaWRlcjogUkFQSUVSLkNvbGxpZGVyO1xuXG4gIHByaXZhdGUgdmZ4OiBWZnhNYW5hZ2VyO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZE1hbmFnZXI7XG4gIHByaXZhdGUgZW5lbWllczogRW5lbXlNYW5hZ2VyO1xuXG4gIHByaXZhdGUgdmVsWSA9IDA7XG4gIHByaXZhdGUgZ3JvdW5kZWQgPSB0cnVlO1xuICBwcml2YXRlIHdhbGtQaGFzZSA9IDA7XG5cbiAgcHJpdmF0ZSBhdHRhY2tUaW1lciA9IDA7XG4gIHByaXZhdGUgY29tYm9XaW5kb3dUaW1lciA9IDA7XG4gIHByaXZhdGUgYXR0YWNrSGl0RG9uZSA9IGZhbHNlO1xuXG4gIHByaXZhdGUgc3BpblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBzcGluSGl0RG9uZSA9IGZhbHNlO1xuXG4gIHByaXZhdGUgZG9kZ2VUaW1lciA9IDA7XG4gIHByaXZhdGUgZG9kZ2VDb29sZG93biA9IDA7XG4gIHByaXZhdGUgZG9kZ2VEaXIgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAwLCAtMSk7XG5cbiAgcHJpdmF0ZSB0cmFuc2Zvcm1BbmltVGltZXIgPSAwO1xuICBwcml2YXRlIGdob3N0VGltZXIgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIHNjZW5lOiBUSFJFRS5TY2VuZSxcbiAgICBoZXJvTW9kZWw6IFRIUkVFLkdyb3VwLFxuICAgIHJhcGllcjogdHlwZW9mIFJBUElFUixcbiAgICBwaHlzaWNzV29ybGQ6IFJBUElFUi5Xb3JsZCxcbiAgICB2Zng6IFZmeE1hbmFnZXIsXG4gICAgc291bmQ6IFNvdW5kTWFuYWdlcixcbiAgICBlbmVtaWVzOiBFbmVteU1hbmFnZXIsXG4gICkge1xuICAgIHRoaXMucmFwaWVyID0gcmFwaWVyO1xuICAgIHRoaXMucGh5c2ljc1dvcmxkID0gcGh5c2ljc1dvcmxkO1xuICAgIHRoaXMudmZ4ID0gdmZ4O1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLmVuZW1pZXMgPSBlbmVtaWVzO1xuXG4gICAgdGhpcy5ncm91cCA9IG5vcm1hbGl6ZU1vZGVsKGhlcm9Nb2RlbCwgMS41NSk7XG4gICAgdGhpcy5ncm91cC5wb3NpdGlvbi5jb3B5KHRoaXMucG9zKTtcbiAgICB0aGlzLmdyb3VwLnJvdGF0aW9uLnkgPSB0aGlzLnlhdztcbiAgICBzY2VuZS5hZGQodGhpcy5ncm91cCk7XG5cbiAgICB0aGlzLmJvZHlQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9Cb2R5JykgPz8gbnVsbDtcbiAgICB0aGlzLmhlYWRQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9IZWFkJykgPz8gbnVsbDtcbiAgICB0aGlzLmFybUxQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9Bcm1MJykgPz8gbnVsbDtcbiAgICB0aGlzLmFybVJQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9Bcm1SJykgPz8gbnVsbDtcbiAgICB0aGlzLmxlZ0xQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9MZWdMJykgPz8gbnVsbDtcbiAgICB0aGlzLmxlZ1JQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9MZWdSJykgPz8gbnVsbDtcbiAgICB0aGlzLnRhaWxQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9UYWlsJykgPz8gbnVsbDtcbiAgICB0aGlzLnNhdGNoZWxQaXZvdCA9IHRoaXMuZ3JvdXAuZ2V0T2JqZWN0QnlOYW1lKCdQaXZvdF9TYXRjaGVsJykgPz8gbnVsbDtcblxuICAgIHRoaXMuY29udHJvbGxlciA9IHBoeXNpY3NXb3JsZC5jcmVhdGVDaGFyYWN0ZXJDb250cm9sbGVyKDAuMDQpO1xuICAgIHRoaXMuY29udHJvbGxlci5lbmFibGVBdXRvc3RlcCgwLjg1LCAwLjI1LCBmYWxzZSk7XG4gICAgdGhpcy5jb250cm9sbGVyLmVuYWJsZVNuYXBUb0dyb3VuZCgwLjM1KTtcbiAgICB0aGlzLmNvbnRyb2xsZXIuc2V0U2xpZGVFbmFibGVkKHRydWUpO1xuXG4gICAgdGhpcy5ib2R5ID0gcGh5c2ljc1dvcmxkLmNyZWF0ZVJpZ2lkQm9keShcbiAgICAgIHJhcGllci5SaWdpZEJvZHlEZXNjLmtpbmVtYXRpY1Bvc2l0aW9uQmFzZWQoKS5zZXRUcmFuc2xhdGlvbih0aGlzLnBvcy54LCB0aGlzLnBvcy55ICsgMC43NiwgdGhpcy5wb3MueiksXG4gICAgKTtcbiAgICB0aGlzLmNvbGxpZGVyID0gcGh5c2ljc1dvcmxkLmNyZWF0ZUNvbGxpZGVyKFxuICAgICAgcmFwaWVyLkNvbGxpZGVyRGVzYy5jYXBzdWxlKDAuNDIsIDAuMzQpLFxuICAgICAgdGhpcy5ib2R5LFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgd2FycFRvKHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIHlhdz86IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucG9zLnNldCh4LCB5LCB6KTtcbiAgICB0aGlzLnZlbFkgPSAwO1xuICAgIHRoaXMuZ3JvdW5kZWQgPSBmYWxzZTtcbiAgICBpZiAoeWF3ICE9PSB1bmRlZmluZWQpIHRoaXMueWF3ID0geWF3O1xuICAgIHRoaXMuYm9keS5zZXRUcmFuc2xhdGlvbih7IHgsIHk6IHkgKyAwLjc2LCB6IH0sIHRydWUpO1xuICAgIHRoaXMuZ3JvdXAucG9zaXRpb24uY29weSh0aGlzLnBvcyk7XG4gICAgdGhpcy5ncm91cC5yb3RhdGlvbi55ID0gdGhpcy55YXc7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRGb3JOZXdSdW4oKTogdm9pZCB7XG4gICAgdGhpcy5ocCA9IHRoaXMubWF4SHA7XG4gICAgdGhpcy5ydW5lRW5lcmd5ID0gdGhpcy5tYXhSdW5lRW5lcmd5O1xuICAgIHRoaXMuY29tYm9TdGVwID0gMDtcbiAgICB0aGlzLmF0dGFja1RpbWVyID0gMDtcbiAgICB0aGlzLnNwaW5UaW1lciA9IDA7XG4gICAgdGhpcy5kb2RnZVRpbWVyID0gMDtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMDtcbiAgICB0aGlzLmlzRG9kZ2luZyA9IGZhbHNlO1xuICAgIHRoaXMuaXNTcGlubmluZyA9IGZhbHNlO1xuICAgIHRoaXMud2FycFRvKDAsIDAuMTUsIDcuOCwgTWF0aC5QSSk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclRyYW5zZm9ybVBvc2UoKTogdm9pZCB7XG4gICAgdGhpcy50cmFuc2Zvcm1BbmltVGltZXIgPSAwLjM1O1xuICAgIHRoaXMudmZ4LnNwYXduUHVsc2VSaW5nKHRoaXMucG9zLCAweDU3ZTZmZiwgMy42LCAwLjQ1KTtcbiAgICB0aGlzLnZmeC5zcGF3bkJ1cnN0KHRoaXMucG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuMCwgMCkpLCAweDU3ZTZmZiwgMTIsIDQuNSk7XG4gIH1cblxuICBwdWJsaWMgdGFrZURhbWFnZShkbWc6IG51bWJlciwgZnJvbVBvczogVEhSRUUuVmVjdG9yMywgb25EZWF0aDogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmludnVsblRpbWVyID4gMCB8fCB0aGlzLmhwIDw9IDApIHJldHVybjtcbiAgICB0aGlzLmhwID0gTWF0aC5tYXgoMCwgdGhpcy5ocCAtIGRtZyk7XG4gICAgdGhpcy5pbnZ1bG5UaW1lciA9IDAuNjU7XG4gICAgdGhpcy5zb3VuZC5wbGF5KCdodXJ0JywgMC42NSk7XG4gICAgdGhpcy52Znguc3Bhd25EYW1hZ2VQb3B1cCh0aGlzLnBvcywgYC0ke2RtZ31gLCAnI2ZmNmI2YicpO1xuICAgIHRoaXMudmZ4LnNwYXduQnVyc3QodGhpcy5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMC45LCAwKSksIDB4ZmY1YTVhLCA4LCA0LjApO1xuXG4gICAgLy8gU21hbGwga25vY2tiYWNrXG4gICAgY29uc3QgYXdheSA9IHRoaXMucG9zLmNsb25lKCkuc3ViKGZyb21Qb3MpO1xuICAgIGF3YXkueSA9IDA7XG4gICAgaWYgKGF3YXkubGVuZ3RoU3EoKSA+IDAuMDAxKSB7XG4gICAgICBhd2F5Lm5vcm1hbGl6ZSgpO1xuICAgICAgdGhpcy5tb3ZlQnlEZWx0YShhd2F5LnggKiAwLjQ1LCAwLCBhd2F5LnogKiAwLjQ1KTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5ocCA8PSAwKSB7XG4gICAgICBvbkRlYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBtb3ZlQnlEZWx0YShkeDogbnVtYmVyLCBkeTogbnVtYmVyLCBkejogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5jb250cm9sbGVyLmNvbXB1dGVDb2xsaWRlck1vdmVtZW50KFxuICAgICAgdGhpcy5jb2xsaWRlcixcbiAgICAgIHsgeDogZHgsIHk6IGR5LCB6OiBkeiB9LFxuICAgICAgdW5kZWZpbmVkLFxuICAgICAgdW5kZWZpbmVkLFxuICAgICAgKGNvbCkgPT4gY29sLmhhbmRsZSAhPT0gdGhpcy5jb2xsaWRlci5oYW5kbGUsXG4gICAgKTtcbiAgICBjb25zdCBtb3ZlZCA9IHRoaXMuY29udHJvbGxlci5jb21wdXRlZE1vdmVtZW50KCk7XG4gICAgY29uc3QgdCA9IHRoaXMuYm9keS50cmFuc2xhdGlvbigpO1xuICAgIGNvbnN0IG54ID0gdC54ICsgbW92ZWQueDtcbiAgICBjb25zdCBueSA9IHQueSArIG1vdmVkLnk7XG4gICAgY29uc3QgbnogPSB0LnogKyBtb3ZlZC56O1xuICAgIHRoaXMuYm9keS5zZXRUcmFuc2xhdGlvbih7IHg6IG54LCB5OiBueSwgejogbnogfSwgdHJ1ZSk7XG4gICAgdGhpcy5wb3Muc2V0KG54LCBueSAtIDAuNzYsIG56KTtcbiAgICB0aGlzLmdyb3VuZGVkID0gdGhpcy5jb250cm9sbGVyLmNvbXB1dGVkR3JvdW5kZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoXG4gICAgZHQ6IG51bWJlcixcbiAgICBlbGFwc2VkOiBudW1iZXIsXG4gICAgY2FtWWF3OiBudW1iZXIsXG4gICAgaW5wdXQ6IFBsYXllcklucHV0U3RhdGUsXG4gICAgb25FbmVteUtpbGxlZDogKGtpbmQ6IHN0cmluZywgbmFtZUphOiBzdHJpbmcpID0+IHZvaWQsXG4gICAgb25GZWxsT2ZmOiAoKSA9PiB2b2lkLFxuICApOiB2b2lkIHtcbiAgICAvLyBDb29sZG93bnMgJiByZWdlblxuICAgIHRoaXMucnVuZUVuZXJneSA9IE1hdGgubWluKHRoaXMubWF4UnVuZUVuZXJneSwgdGhpcy5ydW5lRW5lcmd5ICsgMTggKiBkdCk7XG4gICAgaWYgKHRoaXMuaW52dWxuVGltZXIgPiAwKSB0aGlzLmludnVsblRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmRvZGdlQ29vbGRvd24gPiAwKSB0aGlzLmRvZGdlQ29vbGRvd24gLT0gZHQ7XG4gICAgaWYgKHRoaXMuY29tYm9XaW5kb3dUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuY29tYm9XaW5kb3dUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmNvbWJvV2luZG93VGltZXIgPD0gMCAmJiB0aGlzLmF0dGFja1RpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5jb21ib1N0ZXAgPSAwO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy50cmFuc2Zvcm1BbmltVGltZXIgPiAwKSB0aGlzLnRyYW5zZm9ybUFuaW1UaW1lciAtPSBkdDtcblxuICAgIC8vIENvbnZlcnQgaW5wdXQgaW50byBjYW1lcmEtcmVsYXRpdmUgaG9yaXpvbnRhbCB2ZWN0b3JcbiAgICBjb25zdCBpbkxlbiA9IE1hdGguaHlwb3QoaW5wdXQubW92ZVgsIGlucHV0Lm1vdmVaKTtcbiAgICBjb25zdCBtb3ZlV29ybGQgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICAgIGlmIChpbkxlbiA+IDAuMDUpIHtcbiAgICAgIGNvbnN0IG54ID0gaW5wdXQubW92ZVggLyBNYXRoLm1heCgxLCBpbkxlbik7XG4gICAgICBjb25zdCBueiA9IGlucHV0Lm1vdmVaIC8gTWF0aC5tYXgoMSwgaW5MZW4pO1xuICAgICAgY29uc3Qgc2luID0gTWF0aC5zaW4oY2FtWWF3KTtcbiAgICAgIGNvbnN0IGNvcyA9IE1hdGguY29zKGNhbVlhdyk7XG4gICAgICAvLyBDYW1lcmEgbG9va3MgYWxvbmcgKC1zaW4oY2FtWWF3KSwgLWNvcyhjYW1ZYXcpKVxuICAgICAgLy8gRm9yd2FyZCAobW92ZVogPSAtMSkgLT4gKC1zaW4sIC1jb3MpOyBSaWdodCAobW92ZVggPSArMSkgLT4gKGNvcywgLXNpbilcbiAgICAgIG1vdmVXb3JsZC54ID0gbnggKiBjb3MgKyBueiAqIHNpbjtcbiAgICAgIG1vdmVXb3JsZC56ID0gLW54ICogc2luICsgbnogKiBjb3M7XG4gICAgICBtb3ZlV29ybGQubm9ybWFsaXplKCk7XG4gICAgfVxuXG4gICAgLy8gRG9kZ2UgUm9sbCBpbml0aWF0aW9uXG4gICAgaWYgKGlucHV0LmRvZGdlUHJlc3NlZCAmJiB0aGlzLmRvZGdlQ29vbGRvd24gPD0gMCAmJiAhdGhpcy5pc0RvZGdpbmcpIHtcbiAgICAgIHRoaXMuaXNEb2RnaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZG9kZ2VUaW1lciA9IDAuMzA7XG4gICAgICB0aGlzLmRvZGdlQ29vbGRvd24gPSAwLjQ4O1xuICAgICAgdGhpcy5pbnZ1bG5UaW1lciA9IE1hdGgubWF4KHRoaXMuaW52dWxuVGltZXIsIDAuMzgpO1xuICAgICAgdGhpcy5hdHRhY2tUaW1lciA9IDA7XG4gICAgICB0aGlzLnNwaW5UaW1lciA9IDA7XG4gICAgICB0aGlzLmlzU3Bpbm5pbmcgPSBmYWxzZTtcbiAgICAgIGlmIChtb3ZlV29ybGQubGVuZ3RoU3EoKSA+IDAuMDEpIHtcbiAgICAgICAgdGhpcy5kb2RnZURpci5jb3B5KG1vdmVXb3JsZCk7XG4gICAgICAgIHRoaXMueWF3ID0gTWF0aC5hdGFuMih0aGlzLmRvZGdlRGlyLngsIHRoaXMuZG9kZ2VEaXIueik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmRvZGdlRGlyLnNldChNYXRoLnNpbih0aGlzLnlhdyksIDAsIE1hdGguY29zKHRoaXMueWF3KSk7XG4gICAgICB9XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2RvZGdlJywgMC42NSk7XG4gICAgICB0aGlzLnZmeC5zcGF3bkJ1cnN0KHRoaXMucG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAuNCwgMCkpLCAweDU3ZTZmZiwgNywgMy41KTtcbiAgICB9XG5cbiAgICAvLyBTcGluIEF0dGFjayBpbml0aWF0aW9uXG4gICAgaWYgKGlucHV0LnNwaW5QcmVzc2VkICYmICF0aGlzLmlzRG9kZ2luZyAmJiAhdGhpcy5pc1NwaW5uaW5nICYmIHRoaXMucnVuZUVuZXJneSA+PSAyNSkge1xuICAgICAgdGhpcy5ydW5lRW5lcmd5IC09IDI1O1xuICAgICAgdGhpcy5pc1NwaW5uaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3BpblRpbWVyID0gMC40MjtcbiAgICAgIHRoaXMuc3BpbkhpdERvbmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuYXR0YWNrVGltZXIgPSAwO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdzcGluJywgMC43Mik7XG4gICAgICB0aGlzLnZmeC5zcGF3blNwaW5XYXZlKHRoaXMucG9zKTtcbiAgICB9XG5cbiAgICAvLyAzLUhpdCBDb21ibyBTbGFzaCBpbml0aWF0aW9uXG4gICAgaWYgKGlucHV0LmF0dGFja1ByZXNzZWQgJiYgIXRoaXMuaXNEb2RnaW5nICYmICF0aGlzLmlzU3Bpbm5pbmcgJiYgdGhpcy5hdHRhY2tUaW1lciA8PSAwLjA2KSB7XG4gICAgICB0aGlzLmNvbWJvU3RlcCA9ICh0aGlzLmNvbWJvU3RlcCAlIDMpICsgMTtcbiAgICAgIHRoaXMuYXR0YWNrVGltZXIgPSB0aGlzLmNvbWJvU3RlcCA9PT0gMyA/IDAuMzQgOiAwLjI0O1xuICAgICAgdGhpcy5jb21ib1dpbmRvd1RpbWVyID0gMC42ODtcbiAgICAgIHRoaXMuYXR0YWNrSGl0RG9uZSA9IGZhbHNlO1xuICAgICAgaWYgKG1vdmVXb3JsZC5sZW5ndGhTcSgpID4gMC4wMSkge1xuICAgICAgICB0aGlzLnlhdyA9IE1hdGguYXRhbjIobW92ZVdvcmxkLngsIG1vdmVXb3JsZC56KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNmeCA9IHRoaXMuY29tYm9TdGVwID09PSAxID8gJ3NsYXNoMScgOiB0aGlzLmNvbWJvU3RlcCA9PT0gMiA/ICdzbGFzaDInIDogJ3NsYXNoMyc7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoc2Z4LCAwLjY4KTtcbiAgICAgIHRoaXMudmZ4LnNwYXduU2xhc2hBcmModGhpcy5wb3MsIHRoaXMueWF3LCB0aGlzLmNvbWJvU3RlcCk7XG4gICAgfVxuXG4gICAgLy8gQ29tcHV0ZSBob3Jpem9udGFsIHZlbG9jaXR5XG4gICAgbGV0IHZ4ID0gMDtcbiAgICBsZXQgdnogPSAwO1xuICAgIGlmICh0aGlzLmlzRG9kZ2luZykge1xuICAgICAgdGhpcy5kb2RnZVRpbWVyIC09IGR0O1xuICAgICAgdnggPSB0aGlzLmRvZGdlRGlyLnggKiAxNS44O1xuICAgICAgdnogPSB0aGlzLmRvZGdlRGlyLnogKiAxNS44O1xuICAgICAgdGhpcy5naG9zdFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuZ2hvc3RUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZ2hvc3RUaW1lciA9IDAuMDc7XG4gICAgICAgIHRoaXMudmZ4LnNwYXduQnVyc3QodGhpcy5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMC41NSwgMCkpLCAweDZlZjNmZiwgMywgMS41KTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmRvZGdlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmlzRG9kZ2luZyA9IGZhbHNlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5pc1NwaW5uaW5nKSB7XG4gICAgICB0aGlzLnNwaW5UaW1lciAtPSBkdDtcbiAgICAgIHZ4ID0gbW92ZVdvcmxkLnggKiA0LjU7XG4gICAgICB2eiA9IG1vdmVXb3JsZC56ICogNC41O1xuICAgICAgaWYgKCF0aGlzLnNwaW5IaXREb25lICYmIHRoaXMuc3BpblRpbWVyIDw9IDAuMzApIHtcbiAgICAgICAgdGhpcy5zcGluSGl0RG9uZSA9IHRydWU7XG4gICAgICAgIHRoaXMuYXBwbHlTcGluRGFtYWdlKG9uRW5lbXlLaWxsZWQpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3BpblRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5pc1NwaW5uaW5nID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmF0dGFja1RpbWVyID4gMCkge1xuICAgICAgdGhpcy5hdHRhY2tUaW1lciAtPSBkdDtcbiAgICAgIGNvbnN0IGx1bmdlID0gdGhpcy5jb21ib1N0ZXAgPT09IDMgPyA1LjggOiAzLjI7XG4gICAgICB2eCA9IE1hdGguc2luKHRoaXMueWF3KSAqIGx1bmdlO1xuICAgICAgdnogPSBNYXRoLmNvcyh0aGlzLnlhdykgKiBsdW5nZTtcbiAgICAgIGlmICghdGhpcy5hdHRhY2tIaXREb25lICYmIHRoaXMuYXR0YWNrVGltZXIgPD0gKHRoaXMuY29tYm9TdGVwID09PSAzID8gMC4yMiA6IDAuMTYpKSB7XG4gICAgICAgIHRoaXMuYXR0YWNrSGl0RG9uZSA9IHRydWU7XG4gICAgICAgIHRoaXMuYXBwbHlTbGFzaERhbWFnZSh0aGlzLmNvbWJvU3RlcCwgb25FbmVteUtpbGxlZCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHNwZWVkID0gOC40O1xuICAgICAgdnggPSBtb3ZlV29ybGQueCAqIHNwZWVkO1xuICAgICAgdnogPSBtb3ZlV29ybGQueiAqIHNwZWVkO1xuICAgICAgaWYgKG1vdmVXb3JsZC5sZW5ndGhTcSgpID4gMC4wMSkge1xuICAgICAgICBjb25zdCB0YXJnZXRZYXcgPSBNYXRoLmF0YW4yKG1vdmVXb3JsZC54LCBtb3ZlV29ybGQueik7XG4gICAgICAgIGxldCBkaWZmID0gdGFyZ2V0WWF3IC0gdGhpcy55YXc7XG4gICAgICAgIHdoaWxlIChkaWZmID4gTWF0aC5QSSkgZGlmZiAtPSBNYXRoLlBJICogMjtcbiAgICAgICAgd2hpbGUgKGRpZmYgPCAtTWF0aC5QSSkgZGlmZiArPSBNYXRoLlBJICogMjtcbiAgICAgICAgdGhpcy55YXcgKz0gZGlmZiAqIE1hdGgubWluKDEsIGR0ICogMTQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEdyYXZpdHlcbiAgICBpZiAodGhpcy5ncm91bmRlZCAmJiB0aGlzLnZlbFkgPCAwKSB7XG4gICAgICB0aGlzLnZlbFkgPSAtMS41O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnZlbFkgPSBNYXRoLm1heCgtMjQsIHRoaXMudmVsWSAtIDI2ICogZHQpO1xuICAgIH1cblxuICAgIHRoaXMubW92ZUJ5RGVsdGEodnggKiBkdCwgdGhpcy52ZWxZICogZHQsIHZ6ICogZHQpO1xuXG4gICAgLy8gRmFsbCBpbnRvIGNsb3VkIHNlYSBzYWZldHkgY2hlY2tcbiAgICBpZiAodGhpcy5wb3MueSA8IC03LjUpIHtcbiAgICAgIG9uRmVsbE9mZigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSAzRCBtb2RlbCB0cmFuc2Zvcm0gJiBhcnRpY3VsYXRlZCBsaW1ic1xuICAgIHRoaXMuZ3JvdXAucG9zaXRpb24uY29weSh0aGlzLnBvcyk7XG4gICAgdGhpcy5ncm91cC5yb3RhdGlvbi55ID0gdGhpcy55YXc7XG5cbiAgICBjb25zdCBzcGVlZEhvcml6ID0gTWF0aC5oeXBvdCh2eCwgdnopO1xuICAgIGlmIChzcGVlZEhvcml6ID4gMC41ICYmIHRoaXMuZ3JvdW5kZWQgJiYgIXRoaXMuaXNEb2RnaW5nKSB7XG4gICAgICB0aGlzLndhbGtQaGFzZSArPSBkdCAqIHNwZWVkSG9yaXogKiAxLjQ1O1xuICAgIH1cblxuICAgIGNvbnN0IHN0cmlkZSA9IHNwZWVkSG9yaXogPiAwLjUgPyBNYXRoLnNpbih0aGlzLndhbGtQaGFzZSkgKiAwLjU1IDogMDtcbiAgICBpZiAodGhpcy5sZWdMUGl2b3QpIHRoaXMubGVnTFBpdm90LnJvdGF0aW9uLnggPSBzdHJpZGU7XG4gICAgaWYgKHRoaXMubGVnUlBpdm90KSB0aGlzLmxlZ1JQaXZvdC5yb3RhdGlvbi54ID0gLXN0cmlkZTtcbiAgICBpZiAodGhpcy50YWlsUGl2b3QpIHRoaXMudGFpbFBpdm90LnJvdGF0aW9uLnkgPSBNYXRoLnNpbihlbGFwc2VkICogNS4yKSAqIDAuMjg7XG4gICAgaWYgKHRoaXMuc2F0Y2hlbFBpdm90KSB0aGlzLnNhdGNoZWxQaXZvdC5yb3RhdGlvbi56ID0gTWF0aC5zaW4odGhpcy53YWxrUGhhc2UpICogMC4wODtcblxuICAgIC8vIEJvZHkgLyBBcm0gYW5pbWF0aW9uc1xuICAgIGlmICh0aGlzLmJvZHlQaXZvdCkge1xuICAgICAgaWYgKHRoaXMuaXNEb2RnaW5nKSB7XG4gICAgICAgIGNvbnN0IHQgPSAxIC0gdGhpcy5kb2RnZVRpbWVyIC8gMC4zMDtcbiAgICAgICAgdGhpcy5ib2R5UGl2b3Qucm90YXRpb24ueCA9IHQgKiBNYXRoLlBJICogMjtcbiAgICAgICAgdGhpcy5ib2R5UGl2b3Qucm90YXRpb24ueSA9IDA7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuaXNTcGlubmluZykge1xuICAgICAgICBjb25zdCB0ID0gMSAtIHRoaXMuc3BpblRpbWVyIC8gMC40MjtcbiAgICAgICAgdGhpcy5ib2R5UGl2b3Qucm90YXRpb24ueCA9IDAuMTg7XG4gICAgICAgIHRoaXMuYm9keVBpdm90LnJvdGF0aW9uLnkgPSB0ICogTWF0aC5QSSAqIDQ7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmJvZHlQaXZvdC5yb3RhdGlvbi54ID0gc3BlZWRIb3JpeiA+IDAuNSA/IDAuMSA6IDA7XG4gICAgICAgIHRoaXMuYm9keVBpdm90LnJvdGF0aW9uLnkgPSAwO1xuICAgICAgICB0aGlzLmJvZHlQaXZvdC5wb3NpdGlvbi55ID0gMC40OCArIChzcGVlZEhvcml6ID4gMC41ID8gTWF0aC5hYnMoTWF0aC5zaW4odGhpcy53YWxrUGhhc2UpKSAqIDAuMDUgOiBNYXRoLnNpbihlbGFwc2VkICogMi41KSAqIDAuMDIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLmFybVJQaXZvdCkge1xuICAgICAgaWYgKHRoaXMuaXNTcGlubmluZykge1xuICAgICAgICB0aGlzLmFybVJQaXZvdC5yb3RhdGlvbi5zZXQoLTEuMywgMCwgLTEuMik7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuYXR0YWNrVGltZXIgPiAwKSB7XG4gICAgICAgIGNvbnN0IHAgPSAxIC0gdGhpcy5hdHRhY2tUaW1lciAvICh0aGlzLmNvbWJvU3RlcCA9PT0gMyA/IDAuMzQgOiAwLjI0KTtcbiAgICAgICAgaWYgKHRoaXMuY29tYm9TdGVwID09PSAxKSB7XG4gICAgICAgICAgdGhpcy5hcm1SUGl2b3Qucm90YXRpb24uc2V0KC0xLjEsIFRIUkVFLk1hdGhVdGlscy5sZXJwKC0xLjIsIDEuNCwgcCksIC0wLjQpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuY29tYm9TdGVwID09PSAyKSB7XG4gICAgICAgICAgdGhpcy5hcm1SUGl2b3Qucm90YXRpb24uc2V0KC0xLjEsIFRIUkVFLk1hdGhVdGlscy5sZXJwKDEuNCwgLTEuMiwgcCksIDAuMyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5hcm1SUGl2b3Qucm90YXRpb24uc2V0KFRIUkVFLk1hdGhVdGlscy5sZXJwKC0yLjQsIDAuNywgcCksIDAsIDApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmFybVJQaXZvdC5yb3RhdGlvbi5zZXQoLXN0cmlkZSAqIDAuNCwgMCwgMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYXJtTFBpdm90KSB7XG4gICAgICBpZiAodGhpcy50cmFuc2Zvcm1BbmltVGltZXIgPiAwKSB7XG4gICAgICAgIHRoaXMuYXJtTFBpdm90LnJvdGF0aW9uLnNldCgtMi4xLCAwLCAwLjMpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hcm1MUGl2b3Qucm90YXRpb24uc2V0KHN0cmlkZSAqIDAuNCwgMCwgMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuaGVhZFBpdm90KSB7XG4gICAgICB0aGlzLmhlYWRQaXZvdC5yb3RhdGlvbi55ID0gTWF0aC5zaW4oZWxhcHNlZCAqIDEuNCkgKiAwLjA2O1xuICAgIH1cblxuICAgIC8vIEJsaW5rL3RyYW5zcGFyZW5jeSBmZWVkYmFjayBkdXJpbmcgaS1mcmFtZXNcbiAgICB0aGlzLmdyb3VwLnZpc2libGUgPSB0aGlzLmludnVsblRpbWVyIDw9IDAgfHwgdGhpcy5pc0RvZGdpbmcgfHwgTWF0aC5mbG9vcihlbGFwc2VkICogMjQpICUgMiA9PT0gMDtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlTbGFzaERhbWFnZShzdGVwOiBudW1iZXIsIG9uRW5lbXlLaWxsZWQ6IChraW5kOiBzdHJpbmcsIG5hbWVKYTogc3RyaW5nKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgY29uc3QgcmFuZ2UgPSBzdGVwID09PSAzID8gMy41IDogMi45NTtcbiAgICBjb25zdCBkbWcgPSBzdGVwID09PSAzID8gNDIgOiBzdGVwID09PSAyID8gMjYgOiAyMjtcbiAgICBjb25zdCBmb3J3YXJkID0gbmV3IFRIUkVFLlZlY3RvcjMoTWF0aC5zaW4odGhpcy55YXcpLCAwLCBNYXRoLmNvcyh0aGlzLnlhdykpO1xuICAgIGxldCBhbnlIaXQgPSBmYWxzZTtcblxuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMuZW5lbWllcykge1xuICAgICAgaWYgKGUuc3RhdGUgPT09ICdkZWFkJykgY29udGludWU7XG4gICAgICBjb25zdCB0b0UgPSBlLnBvcy5jbG9uZSgpLnN1Yih0aGlzLnBvcyk7XG4gICAgICBjb25zdCBkeSA9IE1hdGguYWJzKHRvRS55KTtcbiAgICAgIHRvRS55ID0gMDtcbiAgICAgIGNvbnN0IGRpc3QgPSB0b0UubGVuZ3RoKCk7XG4gICAgICBpZiAoZGlzdCA+IHJhbmdlICsgZS5yYWRpdXMgfHwgZHkgPiAyLjQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZGlyID0gZGlzdCA+IDAuMDEgPyB0b0Uubm9ybWFsaXplKCkgOiBmb3J3YXJkLmNsb25lKCk7XG4gICAgICBpZiAoZGlyLmRvdChmb3J3YXJkKSA8IC0wLjI1ICYmIGRpc3QgPiAxLjIpIGNvbnRpbnVlO1xuXG4gICAgICBhbnlIaXQgPSB0cnVlO1xuICAgICAgY29uc3Qga2lsbGVkID0gdGhpcy5lbmVtaWVzLmRhbWFnZUVuZW15KGUsIGRtZywgZGlyLCBzdGVwID09PSAzID8gOC41IDogNC41KTtcbiAgICAgIHRoaXMucnVuZUVuZXJneSA9IE1hdGgubWluKHRoaXMubWF4UnVuZUVuZXJneSwgdGhpcy5ydW5lRW5lcmd5ICsgOSk7XG4gICAgICBpZiAoa2lsbGVkKSBvbkVuZW15S2lsbGVkKGUua2luZCwgZS5uYW1lSmEpO1xuICAgIH1cbiAgICBpZiAoYW55SGl0KSB0aGlzLnNvdW5kLnBsYXkoJ2hpdCcsIDAuNyk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5U3BpbkRhbWFnZShvbkVuZW15S2lsbGVkOiAoa2luZDogc3RyaW5nLCBuYW1lSmE6IHN0cmluZykgPT4gdm9pZCk6IHZvaWQge1xuICAgIGNvbnN0IHJhbmdlID0gMy45O1xuICAgIGNvbnN0IGRtZyA9IDQ4O1xuICAgIGxldCBhbnlIaXQgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzLmVuZW1pZXMpIHtcbiAgICAgIGlmIChlLnN0YXRlID09PSAnZGVhZCcpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdG9FID0gZS5wb3MuY2xvbmUoKS5zdWIodGhpcy5wb3MpO1xuICAgICAgY29uc3QgZHkgPSBNYXRoLmFicyh0b0UueSk7XG4gICAgICB0b0UueSA9IDA7XG4gICAgICBjb25zdCBkaXN0ID0gdG9FLmxlbmd0aCgpO1xuICAgICAgaWYgKGRpc3QgPiByYW5nZSArIGUucmFkaXVzIHx8IGR5ID4gMi42KSBjb250aW51ZTtcblxuICAgICAgYW55SGl0ID0gdHJ1ZTtcbiAgICAgIGNvbnN0IGRpciA9IGRpc3QgPiAwLjAxID8gdG9FLm5vcm1hbGl6ZSgpIDogbmV3IFRIUkVFLlZlY3RvcjMoMCwgMCwgMSk7XG4gICAgICBjb25zdCBraWxsZWQgPSB0aGlzLmVuZW1pZXMuZGFtYWdlRW5lbXkoZSwgZG1nLCBkaXIsIDEwLjUpO1xuICAgICAgaWYgKGtpbGxlZCkgb25FbmVteUtpbGxlZChlLmtpbmQsIGUubmFtZUphKTtcbiAgICB9XG4gICAgaWYgKGFueUhpdCkgdGhpcy5zb3VuZC5wbGF5KCdoaXQnLCAwLjc4KTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFlBQVlBLFlBQVc7QUFDdkIsU0FBUyxzQkFBc0I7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
