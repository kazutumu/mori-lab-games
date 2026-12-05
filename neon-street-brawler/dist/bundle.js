(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-MMhxAD/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-MMhxAD/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser5 = __toESM(require_phaser_global_shim());

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/levels.ts
  var WORLD_WIDTH = 3840;
  var LOGICAL_HEIGHT = 720;
  var LANE_Y_MIN = 435;
  var LANE_Y_MAX = 668;
  var HIT_Z_TOLERANCE = 38;
  var FONT_UI = '"ChakraPetch", "IPAPGothic", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';
  var FONT_PIXEL = '"PressStart2P", "IPAPGothic", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';
  var WAVES = [
    {
      id: 1,
      zoneName: "\u30A8\u30EA\u30A21\uFF1A\u30CD\u30AA\u30F3\u8857\u89D2",
      triggerX: 160,
      lockMinX: 0,
      lockMaxX: 1320,
      enemies: [
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30B1\u30F3\u30B8", offsetX: 880, groundY: 520, maxHp: 65 },
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30BF\u30AB", offsetX: 1020, groundY: 605, maxHp: 65, delayMs: 250 },
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30EA\u30E7\u30A6", offsetX: 1120, groundY: 485, maxHp: 70, delayMs: 650 }
      ],
      props: [
        { kind: "crate", x: 740, groundY: 470, drop: "ramen" }
      ]
    },
    {
      id: 2,
      zoneName: "\u30A8\u30EA\u30A22\uFF1A\u96FB\u8133\u30A2\u30FC\u30B1\u30FC\u30C9\u8857",
      triggerX: 1040,
      lockMinX: 900,
      lockMaxX: 2240,
      enemies: [
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30C0\u30A4\u30B4", offsetX: 1840, groundY: 500, maxHp: 75 },
        { kind: "pipe_punk", name: "\u9244\u30D1\u30A4\u30D7\u5175\u30FB\u30AC\u30ED\u30A6", offsetX: 1980, groundY: 590, maxHp: 95, delayMs: 200 },
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30B7\u30F3\u30B8", offsetX: 2060, groundY: 470, maxHp: 75, delayMs: 650 },
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30DE\u30B3\u30C8", offsetX: 1080, groundY: 580, maxHp: 75, delayMs: 1100 }
      ],
      props: [
        { kind: "barrel", x: 1540, groundY: 465, drop: "baton" },
        { kind: "crate", x: 1890, groundY: 635, drop: "ramen" }
      ]
    },
    {
      id: 3,
      zoneName: "\u30A8\u30EA\u30A23\uFF1A\u30B5\u30A4\u30D0\u30FC\u88CF\u901A\u308A",
      triggerX: 1920,
      lockMinX: 1780,
      lockMaxX: 3100,
      enemies: [
        { kind: "pipe_punk", name: "\u9244\u30D1\u30A4\u30D7\u5175\u30FB\u30B6\u30C3\u30AF", offsetX: 2740, groundY: 485, maxHp: 100 },
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30CF\u30E4\u30C8", offsetX: 2820, groundY: 615, maxHp: 85, delayMs: 200 },
        { kind: "pipe_punk", name: "\u9244\u30D1\u30A4\u30D7\u5175\u30FB\u30EA\u30E5\u30A6\u30B8", offsetX: 2920, groundY: 550, maxHp: 105, delayMs: 700 },
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30BD\u30A6\u30BF", offsetX: 1920, groundY: 520, maxHp: 85, delayMs: 1200 },
        { kind: "punk", name: "\u30D1\u30F3\u30AF\u5175\u30FB\u30E6\u30A6\u30AD", offsetX: 2950, groundY: 460, maxHp: 85, delayMs: 1600 }
      ],
      props: [
        { kind: "crate", x: 2380, groundY: 465, drop: "ramen" },
        { kind: "barrel", x: 2680, groundY: 635, drop: "pipe" }
      ]
    },
    {
      id: 4,
      zoneName: "\u30A8\u30EA\u30A24\uFF1A\u9244\u7259\u56E3\u30A2\u30B8\u30C8\u524D",
      triggerX: 2660,
      lockMinX: 2560,
      lockMaxX: WORLD_WIDTH,
      isBossWave: true,
      enemies: [
        { kind: "punk", name: "\u89AA\u885B\u968A\u30FB\u30A2\u30AD\u30E9", offsetX: 3480, groundY: 475, maxHp: 75, delayMs: 400 },
        { kind: "punk", name: "\u89AA\u885B\u968A\u30FB\u30C8\u30AA\u30EB", offsetX: 3500, groundY: 625, maxHp: 75, delayMs: 600 },
        { kind: "boss", name: "\u6B66\u9053\u5BB6\u30FB\u30AB\u30B2\u30ED\u30A6", offsetX: 3560, groundY: 550, maxHp: 320, delayMs: 150 }
      ],
      props: [
        { kind: "crate", x: 3020, groundY: 460, drop: "ramen" },
        { kind: "barrel", x: 3280, groundY: 640, drop: "baton" }
      ]
    }
  ];

  // src/sprites.ts
  var TEXTURE_SCALE = {
    hero_idle: 0.78,
    hero_walk: 0.82,
    hero_combo: 0.81,
    hero_jump: 0.793,
    hero_pipe: 0.78,
    hero_pipe_swing: 0.78,
    hero_hurt: 0.78,
    hero_grab: 0.78,
    punk_idle: 0.8,
    punk_walk: 0.848,
    punk_attack: 0.837,
    punk_hurt: 0.848,
    punk_pipe_idle: 0.8,
    punk_pipe_walk: 0.614,
    punk_pipe_attack: 0.699,
    boss_idle: 0.8,
    boss_walk: 0.857,
    boss_combo: 0.841,
    boss_counter: 0.8,
    mika: 0.74,
    crate: 0.44,
    barrel: 0.48,
    weapon_pipe: 0.25,
    weapon_baton: 0.26,
    food_ramen: 0.25
  };
  function applyTextureAndScale(sprite, textureKey, frame) {
    if (sprite.texture.key !== textureKey) {
      sprite.setTexture(textureKey, frame);
    } else if (frame !== void 0) {
      sprite.setFrame(frame);
    }
    const s = TEXTURE_SCALE[textureKey] ?? 0.78;
    sprite.setScale(s);
  }
  function playScaledAnim(sprite, animKey, textureKey, ignoreIfPlaying = true) {
    if (ignoreIfPlaying && sprite.anims.isPlaying && sprite.anims.currentAnim?.key === animKey) {
      return;
    }
    const s = TEXTURE_SCALE[textureKey] ?? 0.78;
    sprite.setScale(s);
    sprite.play(animKey, ignoreIfPlaying);
  }
  function registerAllAnimations(anims) {
    const mk = (key, tex, frames, frameRate, repeat) => {
      if (anims.exists(key)) return;
      anims.create({
        key,
        frames: anims.generateFrameNumbers(tex, { frames }),
        frameRate,
        repeat
      });
    };
    mk("hero_walk_anim", "hero_walk", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 13, -1);
    mk("hero_jab_anim", "hero_combo", [2, 3, 4, 5], 16, 0);
    mk("hero_cross_anim", "hero_combo", [6, 7, 8, 9, 10], 16, 0);
    mk("hero_kick_anim", "hero_combo", [12, 13, 15, 16, 17, 19, 20], 15, 0);
    mk("hero_jump_up_anim", "hero_jump", [2, 5, 6, 8, 10], 12, 0);
    mk("hero_jump_kick_anim", "hero_jump", [11, 12, 13, 14, 16, 17], 15, 0);
    mk("hero_pipe_swing_anim", "hero_pipe_swing", [5, 6, 7, 8, 9, 10, 12], 16, 0);
    mk("punk_walk_anim", "punk_walk", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 11, -1);
    mk("punk_attack_anim", "punk_attack", [10, 11, 12, 14, 15, 16, 21, 22], 14, 0);
    mk("punk_hurt_anim", "punk_hurt", [4, 5, 6], 12, 0);
    mk("punk_knockdown_anim", "punk_hurt", [8, 9, 10, 11, 12, 14, 15], 14, 0);
    mk("punk_getup_anim", "punk_hurt", [20, 21, 22, 24, 26, 27], 12, 0);
    mk("punk_pipe_walk_anim", "punk_pipe_walk", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 11, -1);
    mk("punk_pipe_attack_anim", "punk_pipe_attack", [0, 1, 2, 3], 10, 0);
    mk("boss_walk_anim", "boss_walk", [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], 12, -1);
    mk("boss_palm_anim", "boss_combo", [2, 3, 4, 5, 6, 8, 9], 16, 0);
    mk("boss_kick_anim", "boss_combo", [11, 12, 13, 14, 15, 16, 18, 20, 23], 16, 0);
  }

  // src/audio.ts
  var AudioManager = class {
    soundMgr = null;
    bgm = null;
    muted = false;
    unlocked = false;
    attach(scene) {
      this.soundMgr = scene.sound;
      this.soundMgr.mute = this.muted;
    }
    unlockAndStartBgm() {
      if (!this.soundMgr) return;
      const ctx = this.soundMgr.context;
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {
        });
      }
      this.unlocked = true;
      if (!this.bgm && this.soundMgr.game.cache.audio.exists("bgm_street")) {
        this.bgm = this.soundMgr.add("bgm_street", { loop: true, volume: 0.42 });
        this.bgm.play();
      } else if (this.bgm && !this.bgm.isPlaying) {
        this.bgm.play();
      }
    }
    playSfx(key, volume = 0.65) {
      if (!this.soundMgr || this.muted) return;
      if (!this.unlocked) {
        const ctx = this.soundMgr.context;
        if (ctx && ctx.state === "suspended") {
          ctx.resume().catch(() => {
          });
        }
      }
      if (this.soundMgr.game.cache.audio.exists(key)) {
        this.soundMgr.play(key, { volume });
      }
    }
    toggleMute() {
      this.muted = !this.muted;
      if (this.soundMgr) {
        this.soundMgr.mute = this.muted;
      }
      return this.muted;
    }
    isMuted() {
      return this.muted;
    }
    stopBgm() {
      if (this.bgm && this.bgm.isPlaying) {
        this.bgm.stop();
      }
    }
  };
  var audioManager = new AudioManager();

  // src/scenes/BootScene.ts
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super("BootScene");
    }
    preload() {
      const w = this.scale.width || 1280;
      const h = this.scale.height || 720;
      this.cameras.main.setBackgroundColor("#070612");
      const titleTxt = this.add.text(w / 2, h * 0.42, "\u30CD\u30AA\u30F3\u30FB\u30B9\u30C8\u30EA\u30FC\u30C8\u30FB\u30D6\u30ED\u30A6\u30E9\u30FC", {
        fontFamily: FONT_UI,
        fontSize: "28px",
        color: "#38f8ff",
        stroke: "#060814",
        strokeThickness: 6
      }).setOrigin(0.5);
      const statusTxt = this.add.text(w / 2, h * 0.5, "\u30C7\u30FC\u30BF\u8AAD\u8FBC\u4E2D... 0%", {
        fontFamily: FONT_UI,
        fontSize: "16px",
        color: "#ff4fd8"
      }).setOrigin(0.5);
      const barW = Math.min(360, w * 0.7);
      const barBg = this.add.rectangle(w / 2, h * 0.57, barW, 14, 1710390).setStrokeStyle(2, 3733759);
      const barFill = this.add.rectangle(w / 2 - barW / 2 + 2, h * 0.57, 4, 10, 3733759).setOrigin(0, 0.5);
      this.load.on("progress", (value) => {
        const pct = Math.round(value * 100);
        statusTxt.setText(`\u30C7\u30FC\u30BF\u8AAD\u8FBC\u4E2D... ${pct}%`);
        barFill.width = Math.max(4, (barW - 4) * value);
      });
      this.load.once("complete", () => {
        titleTxt.destroy();
        statusTxt.destroy();
        barBg.destroy();
        barFill.destroy();
      });
      this.load.image("bg_street", "assets/backgrounds/neon_street_bg.png");
      this.load.image("hero_idle", "assets/sprites/hero.png");
      this.load.image("hero_pipe", "assets/sprites/hero_pipe.png");
      this.load.image("hero_hurt", "assets/sprites/hero_hurt.png");
      this.load.image("hero_grab", "assets/sprites/hero_grab.png");
      this.load.spritesheet("hero_walk", "assets/sprites/hero_walk_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("hero_combo", "assets/sprites/hero_combo_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("hero_jump", "assets/sprites/hero_jump_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("hero_pipe_swing", "assets/sprites/hero_pipe_swing_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("punk_idle", "assets/sprites/punk.png");
      this.load.spritesheet("punk_walk", "assets/sprites/punk_walk_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("punk_attack", "assets/sprites/punk_attack_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("punk_hurt", "assets/sprites/punk_hurt_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("punk_pipe_idle", "assets/sprites/punk_pipe.png");
      this.load.spritesheet("punk_pipe_walk", "assets/sprites/punk_pipe_walk_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("punk_pipe_attack", "assets/sprites/punk_pipe_attack_2x2.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("boss_idle", "assets/sprites/boss.png");
      this.load.image("boss_counter", "assets/sprites/boss_counter.png");
      this.load.spritesheet("boss_walk", "assets/sprites/boss_walk_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("boss_combo", "assets/sprites/boss_combo_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("mika", "assets/sprites/mika.png");
      this.load.spritesheet("crate", "assets/sprites/crate_states_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("barrel", "assets/sprites/barrel_states_2x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.image("weapon_pipe", "assets/sprites/weapon_pipe.png");
      this.load.image("weapon_baton", "assets/sprites/weapon_baton.png");
      this.load.image("food_ramen", "assets/sprites/food_ramen.png");
      this.load.audio("bgm_street", "assets/audio/bgm_street.mp3");
      const sfxList = [
        "hit_light",
        "hit_heavy",
        "hit_pipe",
        "swing",
        "jump",
        "pickup",
        "crate_break",
        "ko",
        "special",
        "go_chime",
        "ui_confirm",
        "boss_warn"
      ];
      for (const sfx of sfxList) {
        this.load.audio(sfx, `assets/audio/${sfx}.wav`);
      }
    }
    create() {
      registerAllAnimations(this.anims);
      audioManager.attach(this);
      const goTitle = () => {
        this.scene.start("TitleScene");
      };
      if (typeof document !== "undefined" && document.fonts?.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]).then(goTitle);
      } else {
        goTitle();
      }
    }
  };

  // src/scenes/TitleScene.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/platform.ts
  var memoryStore = /* @__PURE__ */ new Map();
  var HIGH_SCORE_KEY = "neon_brawler_high_score";
  function readLocalFallback(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw);
      }
    } catch {
    }
    if (memoryStore.has(key)) {
      return memoryStore.get(key);
    }
    return fallback;
  }
  function writeLocalFallback(key, value) {
    memoryStore.set(key, value);
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }
  async function loadHighScore() {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        const val = await Promise.race([
          storage.get(HIGH_SCORE_KEY, 0),
          new Promise((resolve) => setTimeout(() => resolve(0), 600))
        ]);
        const num = Number(val);
        return Number.isFinite(num) && num >= 0 ? Math.floor(num) : 0;
      } catch {
        return 0;
      }
    }
    const local = Number(readLocalFallback(HIGH_SCORE_KEY, 0));
    return Number.isFinite(local) && local >= 0 ? Math.floor(local) : 0;
  }
  function saveHighScore(score) {
    const clean = Math.max(0, Math.floor(score));
    const storage = window.pillowfort?.storage;
    if (storage) {
      storage.set(HIGH_SCORE_KEY, clean).catch(() => {
      });
    } else {
      writeLocalFallback(HIGH_SCORE_KEY, clean);
    }
  }
  function setTouchGamepadForGameplay(active) {
    if (!window.pillowfort?.gamepad?.setControls) return;
    if (!active) {
      window.pillowfort?.gamepad?.setControls(null);
      return;
    }
    window.pillowfort?.gamepad?.setControls({
      dpad: "arrows",
      a: { label: "\u653B\u6483", key: "J" },
      b: { label: "\u8DF3\u8E8D", key: "K" },
      x: { label: "\u5FC5\u6BBA", key: "L" }
    });
  }
  function pollHardwareGamepad() {
    const res = {
      left: false,
      right: false,
      up: false,
      down: false,
      attack: false,
      jump: false,
      special: false,
      start: false
    };
    if (typeof navigator === "undefined" || !navigator.getGamepads) return res;
    const pads = navigator.getGamepads();
    for (const pad of pads) {
      if (!pad || !pad.connected) continue;
      const ax0 = pad.axes[0] ?? 0;
      const ax1 = pad.axes[1] ?? 0;
      if (ax0 < -0.35 || pad.buttons[14]?.pressed) res.left = true;
      if (ax0 > 0.35 || pad.buttons[15]?.pressed) res.right = true;
      if (ax1 < -0.35 || pad.buttons[12]?.pressed) res.up = true;
      if (ax1 > 0.35 || pad.buttons[13]?.pressed) res.down = true;
      if (pad.buttons[2]?.pressed || pad.buttons[0]?.pressed) res.attack = true;
      if (pad.buttons[1]?.pressed) res.jump = true;
      if (pad.buttons[3]?.pressed || pad.buttons[5]?.pressed) res.special = true;
      if (pad.buttons[9]?.pressed) res.start = true;
    }
    return res;
  }

  // src/scenes/TitleScene.ts
  var TitleScene = class extends import_phaser2.default.Scene {
    bgTile;
    heroPreview;
    punkPreview;
    bossPreview;
    uiContainer;
    highScoreText;
    startBtnBg;
    startBtnTxt;
    starting = false;
    highScore = 0;
    constructor() {
      super("TitleScene");
    }
    init() {
      this.starting = false;
    }
    create() {
      audioManager.attach(this);
      setTouchGamepadForGameplay(false);
      const w = this.scale.width || 1280;
      const h = this.scale.height || 720;
      this.cameras.main.setBackgroundColor("#070612");
      this.bgTile = this.add.tileSprite(0, 0, 2048, 1024, "bg_street").setOrigin(0, 0);
      const scrim = this.add.rectangle(0, 0, 4e3, 3e3, 394516, 0.52).setOrigin(0.5);
      this.heroPreview = this.add.sprite(w * 0.25, h * 0.86, "hero_walk").setOrigin(0.5, 1);
      playScaledAnim(this.heroPreview, "hero_walk_anim", "hero_walk");
      this.punkPreview = this.add.sprite(w * 0.68, h * 0.86, "punk_walk").setOrigin(0.5, 1).setFlipX(true);
      playScaledAnim(this.punkPreview, "punk_walk_anim", "punk_walk");
      this.bossPreview = this.add.sprite(w * 0.82, h * 0.88, "boss_idle").setOrigin(0.5, 1).setFlipX(true);
      applyTextureAndScale(this.bossPreview, "boss_idle");
      this.uiContainer = this.add.container(0, 0);
      this.uiContainer.add(scrim);
      const subTag = this.add.text(0, 0, "\u2015 \u96FB\u8133\u8857\u596A\u9084\u30A2\u30AF\u30B7\u30E7\u30F3 \u2015", {
        fontFamily: FONT_UI,
        fontSize: "18px",
        color: "#ff52d9",
        stroke: "#090718",
        strokeThickness: 5
      }).setOrigin(0.5);
      const mainTitle = this.add.text(0, 0, "\u30CD\u30AA\u30F3\u30FB\u30B9\u30C8\u30EA\u30FC\u30C8\n\u30D6\u30ED\u30A6\u30E9\u30FC", {
        fontFamily: FONT_UI,
        fontSize: "46px",
        color: "#38f8ff",
        stroke: "#090718",
        strokeThickness: 9,
        align: "center",
        lineSpacing: 6
      }).setOrigin(0.5);
      mainTitle.setShadow(0, 4, "#ff2ab8", 0, true, true);
      const storyPlate = this.add.rectangle(0, 0, 560, 58, 789282, 0.84).setStrokeStyle(2, 3733759, 0.65);
      const storyTxt = this.add.text(0, 0, "\u3055\u3089\u308F\u308C\u305F\u4EF2\u9593\u30DF\u30AB\u3092\u6551\u3044\u51FA\u305B\uFF01\u8857\u306E\u60AA\u515A\u300C\u9244\u7259\u56E3\u300D\u3092\u6483\u7834\u305B\u3088\uFF01", {
        fontFamily: FONT_UI,
        fontSize: "15px",
        color: "#e8f6ff",
        align: "center"
      }).setOrigin(0.5);
      this.highScoreText = this.add.text(0, 0, "\u6700\u9AD8\u30B9\u30B3\u30A2: 000000", {
        fontFamily: FONT_PIXEL,
        fontSize: "13px",
        color: "#ffd84d",
        stroke: "#090718",
        strokeThickness: 4
      }).setOrigin(0.5);
      this.startBtnBg = this.add.rectangle(0, 0, 260, 56, 989750, 0.96).setStrokeStyle(3, 3733759).setInteractive({ useHandCursor: true });
      this.startBtnTxt = this.add.text(0, 0, "\u30B2\u30FC\u30E0\u958B\u59CB", {
        fontFamily: FONT_UI,
        fontSize: "24px",
        color: "#ffffff",
        stroke: "#081024",
        strokeThickness: 4
      }).setOrigin(0.5);
      this.startBtnBg.on("pointerover", () => {
        this.startBtnBg.setFillStyle(1782368, 1);
        this.startBtnBg.setStrokeStyle(3, 16732889);
        this.startBtnTxt.setColor("#38f8ff");
      });
      this.startBtnBg.on("pointerout", () => {
        this.startBtnBg.setFillStyle(989750, 0.96);
        this.startBtnBg.setStrokeStyle(3, 3733759);
        this.startBtnTxt.setColor("#ffffff");
      });
      this.startBtnBg.on("pointerdown", () => this.launchGame());
      const ctrlPlate = this.add.rectangle(0, 0, 620, 64, 657692, 0.86).setStrokeStyle(2, 16732889, 0.65);
      const ctrlTxt = this.add.text(
        0,
        0,
        "\u79FB\u52D5: \u77E2\u5370 / WASD\u3000\u653B\u6483\u30FB\u62FE\u3046: J / Z\u3000\u30B8\u30E3\u30F3\u30D7: K / X / Space\n\u5FC5\u6BBA\u6280(\u56DE\u8EE2\u8E74\u308A): L / C / Shift\u3000\u8FD1\u63A5\u3067\u63B4\u307F\uFF06\u6295\u3052\u53EF\u80FD\uFF01",
        {
          fontFamily: FONT_UI,
          fontSize: "14px",
          color: "#bfe8ff",
          align: "center",
          lineSpacing: 6
        }
      ).setOrigin(0.5);
      this.uiContainer.add([
        subTag,
        mainTitle,
        storyPlate,
        storyTxt,
        this.highScoreText,
        this.startBtnBg,
        this.startBtnTxt,
        ctrlPlate,
        ctrlTxt
      ]);
      const layout = (width, height) => {
        const bgScale = Math.max(height / 1024, width / 2048);
        this.bgTile.setScale(bgScale);
        this.bgTile.width = Math.ceil(width / bgScale) + 64;
        this.bgTile.height = 1024;
        this.bgTile.y = height - 1024 * bgScale;
        scrim.setPosition(width / 2, height / 2);
        const shortScreen = height < 520;
        const compact = width < 720 || shortScreen;
        const charFactor = compact ? 0.52 : Math.min(1, height / 720);
        const groundLine = height * 0.92;
        this.heroPreview.setPosition(width * 0.16, groundLine);
        this.heroPreview.setScale(0.82 * charFactor);
        this.punkPreview.setPosition(width * 0.74, groundLine);
        this.punkPreview.setScale(0.848 * charFactor);
        this.bossPreview.setPosition(width * 0.88, groundLine);
        this.bossPreview.setScale(0.8 * charFactor);
        const cx = width / 2;
        subTag.setPosition(cx, height * (shortScreen ? 0.08 : 0.12)).setFontSize(compact ? "13px" : "18px");
        mainTitle.setPosition(cx, height * (shortScreen ? 0.21 : 0.25)).setFontSize(compact ? "26px" : "46px");
        const maxBoxW = Math.min(620, width - 32);
        storyPlate.setPosition(cx, height * (shortScreen ? 0.37 : 0.41)).setSize(maxBoxW, shortScreen ? 36 : compact ? 48 : 54);
        storyTxt.setPosition(cx, height * (shortScreen ? 0.37 : 0.41)).setFontSize(compact ? "12px" : "15px").setWordWrapWidth(maxBoxW - 24);
        this.highScoreText.setPosition(cx, height * (shortScreen ? 0.47 : 0.5)).setFontSize(compact ? "10px" : "13px");
        this.startBtnBg.setPosition(cx, height * (shortScreen ? 0.59 : 0.61)).setSize(compact ? 210 : 260, shortScreen ? 44 : compact ? 48 : 56);
        this.startBtnTxt.setPosition(cx, height * (shortScreen ? 0.59 : 0.61)).setFontSize(compact ? "19px" : "24px");
        ctrlPlate.setPosition(cx, height * (shortScreen ? 0.81 : 0.76)).setSize(maxBoxW, shortScreen ? 52 : compact ? 68 : 64);
        ctrlTxt.setPosition(cx, height * (shortScreen ? 0.81 : 0.76)).setFontSize(compact ? "11px" : "14px").setWordWrapWidth(maxBoxW - 20);
      };
      layout(w, h);
      const onResize = (gameSize) => {
        if (!this.scene.isActive("TitleScene")) return;
        layout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
      this.input.keyboard?.on("keydown", (ev) => {
        if (["Enter", "Space", "KeyJ", "KeyZ"].includes(ev.code)) {
          this.launchGame();
        }
      });
      this.tweens.add({
        targets: this.startBtnBg,
        scaleX: 1.03,
        scaleY: 1.03,
        duration: 650,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      window.game = {
        state: {
          screen: "title",
          score: 0,
          highScore: this.highScore,
          lives: 3,
          wave: 0,
          enemiesRemaining: 0,
          player: {
            x: 0,
            groundY: 540,
            jumpY: 0,
            hp: 100,
            maxHp: 100,
            weapon: "none",
            action: "idle",
            combo: 0
          }
        },
        sim: () => {
        },
        pause: () => {
        },
        resume: () => {
        },
        startGame: () => this.launchGame()
      };
      loadHighScore().then((hs) => {
        this.highScore = hs;
        if (this.highScoreText && this.highScoreText.active) {
          this.highScoreText.setText(`\u6700\u9AD8\u30B9\u30B3\u30A2: ${String(hs).padStart(6, "0")}`);
        }
        if (window.game?.state) {
          window.game.state.highScore = hs;
        }
      });
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.bgTile.tilePositionX += 68 * dt;
      const pad = pollHardwareGamepad();
      if (pad.start || pad.attack || pad.jump) {
        this.launchGame();
      }
    }
    launchGame() {
      if (this.starting) return;
      this.starting = true;
      audioManager.unlockAndStartBgm();
      audioManager.playSfx("ui_confirm", 0.7);
      this.scene.start("GameScene", { highScore: this.highScore });
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());
  var GameScene = class extends import_phaser3.default.Scene {
    screen = "title";
    score = 0;
    highScore = 0;
    lives = 3;
    comboCount = 0;
    comboTimer = 0;
    hitStopTimer = 0;
    waveIndex = 0;
    waveSpawned = false;
    waveCleared = false;
    bossBannerTimer = 0;
    lastTargetEnemy = null;
    nextEnemyId = 1;
    camScrollX = 0;
    camMinX = 0;
    camMaxX = 1320;
    viewWorldWidth = 1280;
    bgTile;
    player;
    enemies = [];
    props = [];
    pickups = [];
    pendingSpawns = [];
    floatingLabels = [];
    sparkBursts = [];
    mikaSprite = null;
    mikaShadow = null;
    victorySeqTimer = 0;
    // Input trackers
    cursors;
    keyW;
    keyA;
    keyS;
    keyD;
    keyJ;
    keyZ;
    keyEnter;
    keyK;
    keyX;
    keySpace;
    keyL;
    keyC;
    keyShift;
    keyEsc;
    keyP;
    prevPadAttack = false;
    prevPadJump = false;
    prevPadSpecial = false;
    prevPadStart = false;
    hudScene;
    constructor() {
      super("GameScene");
    }
    init(data) {
      this.screen = "playing";
      this.score = 0;
      this.highScore = Math.max(this.highScore, data?.highScore ?? 0);
      this.lives = 3;
      this.comboCount = 0;
      this.comboTimer = 0;
      this.hitStopTimer = 0;
      this.waveIndex = 0;
      this.waveSpawned = false;
      this.waveCleared = false;
      this.bossBannerTimer = 0;
      this.lastTargetEnemy = null;
      this.nextEnemyId = 1;
      this.camScrollX = 0;
      this.camMinX = 0;
      this.camMaxX = WAVES[0].lockMaxX;
      this.enemies = [];
      this.props = [];
      this.pickups = [];
      this.pendingSpawns = [];
      this.floatingLabels = [];
      this.sparkBursts = [];
      this.mikaSprite = null;
      this.mikaShadow = null;
      this.victorySeqTimer = 0;
      this.prevPadAttack = false;
      this.prevPadJump = false;
      this.prevPadSpecial = false;
      this.prevPadStart = false;
    }
    create() {
      audioManager.attach(this);
      setTouchGamepadForGameplay(true);
      this.cameras.main.setBackgroundColor("#070612");
      this.add.rectangle(WORLD_WIDTH / 2, -600, WORLD_WIDTH + 800, 1200, 591898).setDepth(-100);
      this.add.rectangle(WORLD_WIDTH / 2, LOGICAL_HEIGHT + 600, WORLD_WIDTH + 800, 1200, 920860).setDepth(-100);
      const bgScale = LOGICAL_HEIGHT / 1024;
      this.bgTile = this.add.tileSprite(0, 0, Math.ceil(WORLD_WIDTH / bgScale) + 256, 1024, "bg_street").setOrigin(0, 0).setScale(bgScale).setDepth(-50);
      const pShadow = this.add.ellipse(220, 545, 76, 22, 0, 0.52).setDepth(544);
      const pSprite = this.add.sprite(220, 545, "hero_idle").setOrigin(0.5, 1).setDepth(545);
      applyTextureAndScale(pSprite, "hero_idle");
      this.player = {
        x: 220,
        groundY: 545,
        jumpY: 0,
        vy: 0,
        facing: 1,
        hp: 100,
        maxHp: 100,
        weapon: "none",
        weaponUses: 0,
        action: "idle",
        actionTimer: 0,
        comboStep: 0,
        comboBuffer: false,
        comboWindow: 0,
        attackHitApplied: false,
        invulnTimer: 0,
        flashTimer: 0,
        grabTarget: null,
        grabHits: 0,
        sprite: pSprite,
        shadow: pShadow
      };
      for (const wave of WAVES) {
        for (const propCfg of wave.props) {
          this.spawnProp(propCfg.kind, propCfg.x, propCfg.groundY, propCfg.drop);
        }
      }
      this.activateWave(0);
      const kb = this.input.keyboard;
      this.cursors = kb.createCursorKeys();
      this.keyW = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.W);
      this.keyA = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.A);
      this.keyS = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.S);
      this.keyD = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.D);
      this.keyJ = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.J);
      this.keyZ = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.Z);
      this.keyEnter = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.ENTER);
      this.keyK = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.K);
      this.keyX = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.X);
      this.keySpace = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.SPACE);
      this.keyL = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.L);
      this.keyC = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.C);
      this.keyShift = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.SHIFT);
      this.keyEsc = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.ESC);
      this.keyP = kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.P);
      if (this.scene.isActive("HudScene")) {
        this.scene.stop("HudScene");
      }
      this.scene.launch("HudScene");
      this.hudScene = this.scene.get("HudScene");
      this.hudScene.onTogglePause = () => this.togglePause();
      this.hudScene.onRetry = () => {
        this.scene.stop("HudScene");
        this.scene.restart({ highScore: this.highScore });
      };
      this.hudScene.onBackToTitle = () => {
        this.scene.stop("HudScene");
        this.scene.start("TitleScene");
      };
      this.scene.bringToTop("HudScene");
      this.applyCameraLayout(this.scale.width || 1280, this.scale.height || 720);
      const onResize = (size) => {
        if (!this.scene.isActive("GameScene")) return;
        this.applyCameraLayout(size.width, size.height);
      };
      this.scale.on("resize", onResize);
      window.game = {
        state: this.buildWindowState(),
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds * 60));
          for (let i = 0; i < steps; i++) {
            this.stepSimulation(1 / 60);
          }
        },
        pause: () => {
          if (this.screen === "playing") this.togglePause();
        },
        resume: () => {
          if (this.screen === "paused") this.togglePause();
        },
        startGame: () => {
        }
      };
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        setTouchGamepadForGameplay(false);
      });
    }
    applyCameraLayout(w, h) {
      const cam = this.cameras.main;
      const zoom = w / h >= 1.05 ? h / LOGICAL_HEIGHT : Math.min(h / LOGICAL_HEIGHT, w / 640);
      cam.setZoom(zoom);
      this.viewWorldWidth = w / zoom;
      this.updateCameraScroll(true);
    }
    updateCameraScroll(instant = false) {
      const cam = this.cameras.main;
      const halfView = this.viewWorldWidth / 2;
      const minCenter = this.camMinX + halfView;
      const maxCenter = Math.max(minCenter, this.camMaxX - halfView);
      const targetCenterX = import_phaser3.default.Math.Clamp(this.player.x + 120, minCenter, maxCenter);
      if (instant) {
        this.camScrollX = targetCenterX;
      } else {
        this.camScrollX = import_phaser3.default.Math.Linear(this.camScrollX, targetCenterX, 0.14);
      }
      cam.centerOn(this.camScrollX, LOGICAL_HEIGHT / 2);
    }
    togglePause() {
      if (this.screen === "playing") {
        this.screen = "paused";
        setTouchGamepadForGameplay(false);
      } else if (this.screen === "paused") {
        this.screen = "playing";
        setTouchGamepadForGameplay(true);
      }
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      if (import_phaser3.default.Input.Keyboard.JustDown(this.keyEsc) || import_phaser3.default.Input.Keyboard.JustDown(this.keyP)) {
        if (this.screen === "playing" || this.screen === "paused") {
          this.togglePause();
        }
      }
      const pad = pollHardwareGamepad();
      const padStartJust = pad.start && !this.prevPadStart;
      if (padStartJust && (this.screen === "playing" || this.screen === "paused")) {
        this.togglePause();
      }
      if (this.screen === "paused") {
        this.syncExports(dt);
        this.prevPadStart = pad.start;
        return;
      }
      if (this.screen === "gameover" || this.screen === "victory") {
        this.updateVisualFX(dt);
        if (this.screen === "victory" && this.mikaSprite) {
          this.victorySeqTimer += dt;
          const targetX = Math.min(WORLD_WIDTH - 180, this.player.x + 115);
          if (this.mikaSprite.x > targetX) {
            this.mikaSprite.x -= 210 * dt;
            if (this.mikaShadow) this.mikaShadow.x = this.mikaSprite.x;
          }
        }
        this.syncExports(dt);
        this.prevPadStart = pad.start;
        return;
      }
      if (this.comboTimer > 0) {
        this.comboTimer -= dt;
        if (this.comboTimer <= 0) this.comboCount = 0;
      }
      if (this.bossBannerTimer > 0) {
        this.bossBannerTimer -= dt;
      }
      this.updateVisualFX(dt);
      if (this.hitStopTimer > 0) {
        this.hitStopTimer -= dt;
        this.syncExports(dt);
        this.prevPadStart = pad.start;
        return;
      }
      for (let i = this.pendingSpawns.length - 1; i >= 0; i--) {
        const sp = this.pendingSpawns[i];
        sp.remainingSec -= dt;
        if (sp.remainingSec <= 0) {
          this.spawnEnemy(sp.kind, sp.name, sp.x, sp.groundY, sp.maxHp);
          this.pendingSpawns.splice(i, 1);
        }
      }
      this.updatePlayer(dt, pad);
      this.updateEnemies(dt);
      this.updateProps(dt);
      this.updatePickups(dt);
      this.updateWaveProgression();
      this.updateCameraScroll(false);
      this.prevPadAttack = pad.attack;
      this.prevPadJump = pad.jump;
      this.prevPadSpecial = pad.special;
      this.prevPadStart = pad.start;
      this.syncExports(dt);
    }
    updatePlayer(dt, pad) {
      const p = this.player;
      if (p.invulnTimer > 0) p.invulnTimer -= dt;
      if (p.comboWindow > 0) p.comboWindow -= dt;
      if (p.flashTimer > 0) {
        p.flashTimer -= dt;
        if (p.flashTimer <= 0) {
          p.sprite.clearTint().setTintMode(import_phaser3.default.TintModes.MULTIPLY);
        }
      }
      if (p.invulnTimer > 0 && p.action !== "hurt") {
        p.sprite.setAlpha(Math.floor(p.invulnTimer * 18) % 2 === 0 ? 0.55 : 1);
      } else {
        p.sprite.setAlpha(1);
      }
      const moveLeft = this.cursors.left.isDown || this.keyA.isDown || pad.left;
      const moveRight = this.cursors.right.isDown || this.keyD.isDown || pad.right;
      const moveUp = this.cursors.up.isDown || this.keyW.isDown || pad.up;
      const moveDown = this.cursors.down.isDown || this.keyS.isDown || pad.down;
      const dirX = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
      const dirZ = (moveDown ? 1 : 0) - (moveUp ? 1 : 0);
      const attackJust = import_phaser3.default.Input.Keyboard.JustDown(this.keyJ) || import_phaser3.default.Input.Keyboard.JustDown(this.keyZ) || import_phaser3.default.Input.Keyboard.JustDown(this.keyEnter) || pad.attack && !this.prevPadAttack;
      const jumpJust = import_phaser3.default.Input.Keyboard.JustDown(this.keyK) || import_phaser3.default.Input.Keyboard.JustDown(this.keyX) || import_phaser3.default.Input.Keyboard.JustDown(this.keySpace) || pad.jump && !this.prevPadJump;
      const specialJust = import_phaser3.default.Input.Keyboard.JustDown(this.keyL) || import_phaser3.default.Input.Keyboard.JustDown(this.keyC) || import_phaser3.default.Input.Keyboard.JustDown(this.keyShift) || pad.special && !this.prevPadSpecial;
      if (p.jumpY > 0 || p.vy > 0) {
        p.vy -= 1550 * dt;
        p.jumpY += p.vy * dt;
        if (p.jumpY <= 0) {
          p.jumpY = 0;
          p.vy = 0;
          if (p.action === "jump" || p.action === "jump_kick") {
            p.action = "idle";
            p.actionTimer = 0;
          }
        }
      }
      if (p.action === "grab") {
        const target = p.grabTarget;
        if (!target || target.hp <= 0 || target.action === "knockdown" || target.action === "dead") {
          p.action = "idle";
          p.grabTarget = null;
        } else {
          target.x = p.x + p.facing * 44;
          target.groundY = p.groundY;
          target.facing = p.facing === 1 ? -1 : 1;
          p.actionTimer -= dt;
          if (attackJust) {
            if (dirX === -p.facing) {
              this.executeThrow(target);
            } else {
              this.executeGrabKnee(target);
            }
            return;
          }
          if (jumpJust || p.actionTimer <= 0) {
            target.action = "idle";
            target.aiCooldown = 0.45;
            p.grabTarget = null;
            p.action = "idle";
          }
          this.syncPlayerTransform();
          return;
        }
      }
      if (p.action === "hurt") {
        p.actionTimer -= dt;
        if (p.actionTimer <= 0) {
          p.action = "idle";
        }
        this.syncPlayerTransform();
        return;
      }
      if (specialJust && p.jumpY === 0 && p.hp > 15 && p.action !== "special" && p.action !== "throw") {
        this.startSpecialMove();
        this.syncPlayerTransform();
        return;
      }
      if (p.action === "attack1" || p.action === "attack2" || p.action === "attack3" || p.action === "weapon_swing" || p.action === "special" || p.action === "grab_knee" || p.action === "throw") {
        if (attackJust && (p.action === "attack1" || p.action === "attack2") && p.weapon === "none") {
          p.comboBuffer = true;
        }
        p.actionTimer -= dt;
        if (!p.attackHitApplied && p.actionTimer <= this.getHitCheckThreshold(p.action)) {
          p.attackHitApplied = true;
          this.performPlayerHitCheck(p.action);
        }
        if (p.actionTimer <= 0) {
          if (p.comboBuffer && p.action === "attack1") {
            this.startPlayerComboAttack(1);
          } else if (p.comboBuffer && p.action === "attack2") {
            this.startPlayerComboAttack(2);
          } else {
            p.action = "idle";
            p.comboWindow = 0.25;
          }
        }
        this.syncPlayerTransform();
        return;
      }
      if (p.jumpY > 0) {
        p.x += dirX * 265 * dt;
        p.groundY += dirZ * 95 * dt;
        if (attackJust && p.action === "jump") {
          p.action = "jump_kick";
          p.attackHitApplied = false;
          audioManager.playSfx("swing", 0.55);
          playScaledAnim(p.sprite, "hero_jump_kick_anim", "hero_jump", false);
        }
        if (p.action === "jump_kick" && !p.attackHitApplied) {
          if (this.performPlayerHitCheck("jump_kick")) {
            p.attackHitApplied = true;
          }
        }
        this.clampPlayerBounds();
        this.syncPlayerTransform();
        return;
      }
      if (attackJust) {
        if (this.tryPickupNearby()) {
          this.syncPlayerTransform();
          return;
        }
        if (p.weapon !== "none") {
          this.startWeaponSwing();
        } else {
          const nextStep = p.comboWindow > 0 ? (p.comboStep + 1) % 3 : 0;
          this.startPlayerComboAttack(nextStep);
        }
        this.syncPlayerTransform();
        return;
      }
      if (jumpJust) {
        p.vy = 605;
        p.jumpY = 2;
        p.action = "jump";
        p.attackHitApplied = false;
        audioManager.playSfx("jump", 0.55);
        playScaledAnim(p.sprite, "hero_jump_up_anim", "hero_jump", false);
        this.syncPlayerTransform();
        return;
      }
      if (dirX !== 0 || dirZ !== 0) {
        if (dirX !== 0) p.facing = dirX > 0 ? 1 : -1;
        const spdX = 285;
        const spdZ = 175;
        p.x += dirX * spdX * dt;
        p.groundY += dirZ * spdZ * dt;
        p.action = "walk";
        playScaledAnim(p.sprite, "hero_walk_anim", "hero_walk", true);
        if (dirX !== 0 && p.weapon === "none") {
          const grabCandidate = this.enemies.find(
            (e) => e.kind !== "boss" && e.hp > 0 && e.jumpY === 0 && (e.action === "idle" || e.action === "walk" || e.action === "hurt") && Math.abs(e.x - p.x) < 42 && Math.abs(e.groundY - p.groundY) < 22 && Math.sign(e.x - p.x) === p.facing
          );
          if (grabCandidate) {
            this.engageGrab(grabCandidate);
          }
        }
      } else {
        p.action = "idle";
        p.sprite.anims.stop();
        if (p.weapon !== "none") {
          applyTextureAndScale(p.sprite, "hero_pipe");
        } else {
          applyTextureAndScale(p.sprite, "hero_idle");
        }
      }
      this.clampPlayerBounds();
      this.syncPlayerTransform();
    }
    clampPlayerBounds() {
      const p = this.player;
      const minX = this.camMinX + 42;
      const maxX = this.camMaxX - 42;
      p.x = import_phaser3.default.Math.Clamp(p.x, minX, maxX);
      p.groundY = import_phaser3.default.Math.Clamp(p.groundY, LANE_Y_MIN, LANE_Y_MAX);
    }
    syncPlayerTransform() {
      const p = this.player;
      p.sprite.setPosition(p.x, p.groundY - p.jumpY);
      p.sprite.setFlipX(p.facing < 0);
      p.sprite.setDepth(p.groundY);
      p.shadow.setPosition(p.x, p.groundY);
      const shadowScale = import_phaser3.default.Math.Clamp(1 - p.jumpY / 260, 0.45, 1);
      p.shadow.setScale(shadowScale, shadowScale * 0.9);
      p.shadow.setDepth(p.groundY - 1);
    }
    getHitCheckThreshold(action) {
      switch (action) {
        case "attack1":
          return 0.17;
        case "attack2":
          return 0.19;
        case "attack3":
          return 0.24;
        case "weapon_swing":
          return 0.22;
        case "special":
          return 0.3;
        default:
          return 0.14;
      }
    }
    startPlayerComboAttack(step) {
      const p = this.player;
      p.comboStep = step;
      p.comboBuffer = false;
      p.attackHitApplied = false;
      audioManager.playSfx("swing", 0.55);
      if (step === 0) {
        p.action = "attack1";
        p.actionTimer = 0.22;
        playScaledAnim(p.sprite, "hero_jab_anim", "hero_combo", false);
      } else if (step === 1) {
        p.action = "attack2";
        p.actionTimer = 0.26;
        playScaledAnim(p.sprite, "hero_cross_anim", "hero_combo", false);
      } else {
        p.action = "attack3";
        p.actionTimer = 0.38;
        playScaledAnim(p.sprite, "hero_kick_anim", "hero_combo", false);
      }
    }
    startWeaponSwing() {
      const p = this.player;
      p.action = "weapon_swing";
      p.actionTimer = 0.34;
      p.attackHitApplied = false;
      audioManager.playSfx("swing", 0.65);
      playScaledAnim(p.sprite, "hero_pipe_swing_anim", "hero_pipe_swing", false);
    }
    startSpecialMove() {
      const p = this.player;
      p.hp = Math.max(1, p.hp - 10);
      p.action = "special";
      p.actionTimer = 0.42;
      p.invulnTimer = 0.55;
      p.attackHitApplied = false;
      audioManager.playSfx("special", 0.72);
      playScaledAnim(p.sprite, "hero_kick_anim", "hero_combo", false);
      const ring = this.add.circle(p.x, p.groundY - 40, 26, 3733759, 0.35).setStrokeStyle(4, 3733759).setDepth(p.groundY + 5);
      this.tweens.add({
        targets: ring,
        scaleX: 4.5,
        scaleY: 2.2,
        alpha: 0,
        duration: 360,
        onComplete: () => ring.destroy()
      });
      this.spawnFloatingLabel(p.x, p.groundY - 170, "\u30B5\u30A4\u30AF\u30ED\u30F3\u30FB\u30D6\u30EC\u30A4\u30AF\uFF01", "#38f8ff");
    }
    engageGrab(enemy) {
      const p = this.player;
      p.action = "grab";
      p.actionTimer = 1.35;
      p.grabTarget = enemy;
      p.grabHits = 0;
      enemy.action = "hurt";
      enemy.actionTimer = 1.4;
      p.sprite.anims.stop();
      applyTextureAndScale(p.sprite, "hero_grab");
    }
    executeGrabKnee(target) {
      const p = this.player;
      p.grabHits += 1;
      p.action = "grab_knee";
      p.actionTimer = 0.22;
      p.attackHitApplied = true;
      applyTextureAndScale(p.sprite, "hero_grab");
      const isFinisher = p.grabHits >= 2;
      this.applyHitToEnemy(target, isFinisher ? 22 : 16, isFinisher, "knee");
      if (isFinisher || target.hp <= 0) {
        p.grabTarget = null;
      } else {
        this.time.delayedCall(180, () => {
          if (this.screen === "playing" && p.grabTarget === target && target.hp > 0) {
            p.action = "grab";
            p.actionTimer = 0.9;
          }
        });
      }
    }
    executeThrow(target) {
      const p = this.player;
      const throwDir = -p.facing;
      p.facing = throwDir;
      p.action = "throw";
      p.actionTimer = 0.32;
      p.attackHitApplied = true;
      p.invulnTimer = 0.4;
      p.grabTarget = null;
      applyTextureAndScale(p.sprite, "hero_grab");
      target.action = "knockdown";
      target.knockdownTimer = 1.1;
      target.jumpY = 24;
      target.vy = 320;
      target.vx = throwDir * 450;
      target.thrownByPlayer = true;
      target.facing = -throwDir;
      this.applyHitToEnemy(target, 28, true, "throw");
      this.spawnFloatingLabel(p.x, p.groundY - 175, "\u4E00\u672C\u80CC\u8CA0\u3044\uFF01", "#ffd84d");
    }
    performPlayerHitCheck(action) {
      const p = this.player;
      const isSpecial = action === "special";
      const isWeapon = action === "weapon_swing";
      const isJumpKick = action === "jump_kick";
      const isFinisher = action === "attack3";
      const reachX = isSpecial ? 135 : isWeapon ? 124 : isJumpKick ? 96 : 92;
      const reachZ = isSpecial ? 56 : HIT_Z_TOLERANCE;
      const baseDmg = isSpecial ? 30 : isWeapon ? p.weapon === "baton" ? 32 : 26 : isFinisher ? 24 : isJumpKick ? 22 : action === "attack2" ? 16 : 13;
      let hitSomething = false;
      for (const prop of this.props) {
        if (prop.broken) continue;
        const dx = prop.x - p.x;
        const dz = Math.abs(prop.groundY - p.groundY);
        const inFront = isSpecial || dx * p.facing >= -18;
        if (inFront && Math.abs(dx) <= reachX && dz <= reachZ) {
          this.damageProp(prop);
          hitSomething = true;
        }
      }
      for (const e of this.enemies) {
        if (e.hp <= 0 || e.action === "knockdown" || e.action === "dead") continue;
        const dx = e.x - p.x;
        const dz = Math.abs(e.groundY - p.groundY);
        const inFront = isSpecial || dx * p.facing >= -22;
        if (!inFront || Math.abs(dx) > reachX || dz > reachZ) continue;
        if (e.kind === "boss" && e.action === "counter") {
          const hitFromFront = Math.sign(p.x - e.x) === e.facing;
          const breaksCounter = isSpecial || isJumpKick || isWeapon || !hitFromFront;
          if (breaksCounter) {
            e.action = "hurt";
            e.counterTimer = 0;
            this.spawnFloatingLabel(e.x, e.groundY - 190, "\u898B\u5207\u308A\u5D29\u3057\uFF01", "#38f8ff");
            this.applyHitToEnemy(e, Math.round(baseDmg * 1.35), true, isWeapon ? "pipe" : "heavy");
          } else {
            this.triggerBossCounterAttack(e);
          }
          hitSomething = true;
          continue;
        }
        const kindTag = isWeapon ? "pipe" : isFinisher || isJumpKick || isSpecial ? "heavy" : "light";
        this.applyHitToEnemy(e, baseDmg, isFinisher || isJumpKick || isSpecial || isWeapon, kindTag);
        hitSomething = true;
      }
      if (hitSomething && isWeapon && p.weapon !== "none") {
        p.weaponUses -= 1;
        if (p.weaponUses <= 0) {
          p.weapon = "none";
          this.spawnFloatingLabel(p.x, p.groundY - 165, "\u6B66\u5668\u7834\u640D\uFF01", "#ff8080");
        }
      }
      return hitSomething;
    }
    triggerBossCounterAttack(boss) {
      const p = this.player;
      boss.counterTimer = 0;
      boss.action = "attack2";
      boss.actionTimer = 0.42;
      boss.attackHitApplied = true;
      boss.facing = p.x >= boss.x ? 1 : -1;
      playScaledAnim(boss.sprite, "boss_kick_anim", "boss_combo", false);
      this.spawnFloatingLabel(boss.x, boss.groundY - 195, "\u898B\u5207\u308A\u53CD\u6483\uFF01", "#ff3864");
      this.damagePlayer(14, boss.facing);
    }
    applyHitToEnemy(e, dmg, knockdown, hitType) {
      e.hp = Math.max(0, e.hp - dmg);
      e.flashTimer = 0.12;
      e.sprite.setTint(16777215).setTintMode(import_phaser3.default.TintModes.FILL);
      this.lastTargetEnemy = e;
      this.comboCount += 1;
      this.comboTimer = 2.4;
      const scoreGain = dmg * 10 + (this.comboCount >= 3 ? this.comboCount * 15 : 0);
      this.addScore(scoreGain);
      this.hitStopTimer = hitType === "light" ? 0.045 : 0.08;
      this.cameras.main.shake(hitType === "light" ? 75 : 130, hitType === "light" ? 4e-3 : 9e-3);
      const sparkColor = this.player.weapon === "baton" ? 3733759 : hitType === "pipe" ? 16770142 : hitType === "heavy" ? 16732120 : 16765517;
      this.spawnSparks(e.x, e.groundY - 95, sparkColor, hitType === "light" ? 8 : 14);
      this.spawnFloatingLabel(
        e.x,
        e.groundY - 145,
        hitType === "pipe" ? `\u75DB\u6068 -${dmg}!` : `-${dmg}`,
        hitType === "light" ? "#ffffff" : "#ffd84d"
      );
      if (hitType === "pipe") audioManager.playSfx("hit_pipe", 0.72);
      else if (hitType === "light") audioManager.playSfx("hit_light", 0.65);
      else audioManager.playSfx("hit_heavy", 0.75);
      if (e.hp <= 0) {
        this.handleEnemyKO(e);
        return;
      }
      const pushDir = this.player.facing;
      if (knockdown) {
        e.action = "knockdown";
        e.knockdownTimer = e.kind === "boss" ? 0.65 : 0.95;
        if (hitType !== "throw") {
          e.vx = pushDir * (e.kind === "boss" ? 185 : 250);
          e.vy = 230;
          e.jumpY = Math.max(e.jumpY, 4);
        }
        if (e.kind !== "boss") {
          playScaledAnim(e.sprite, "punk_knockdown_anim", "punk_hurt", false);
        } else {
          e.sprite.anims.stop();
          applyTextureAndScale(e.sprite, "boss_idle");
        }
      } else {
        e.action = "hurt";
        e.actionTimer = 0.28;
        e.x += pushDir * 14;
        if (e.kind !== "boss") {
          playScaledAnim(e.sprite, "punk_hurt_anim", "punk_hurt", false);
        } else {
          e.sprite.anims.stop();
          applyTextureAndScale(e.sprite, "boss_idle");
        }
      }
    }
    handleEnemyKO(e) {
      audioManager.playSfx("ko", 0.75);
      this.addScore(e.kind === "boss" ? 2e3 : e.kind === "pipe_punk" ? 400 : 250);
      e.action = "dead";
      e.knockdownTimer = 0.9;
      e.vx = this.player.facing * 260;
      e.vy = 260;
      e.jumpY = Math.max(e.jumpY, 4);
      e.thrownByPlayer = false;
      if (e.kind === "pipe_punk" && !e.hasDroppedWeapon) {
        e.hasDroppedWeapon = true;
        this.spawnPickup("pipe", e.x, e.groundY);
      }
      if (e.kind !== "boss") {
        playScaledAnim(e.sprite, "punk_knockdown_anim", "punk_hurt", false);
        this.spawnFloatingLabel(e.x, e.groundY - 160, "\u6483\u7834\uFF01", "#ff52d9");
      } else {
        this.hitStopTimer = 0.16;
        this.cameras.main.flash(320, 255, 255, 255);
        this.spawnFloatingLabel(e.x, e.groundY - 190, "BOSS \u6483\u7834\uFF01\uFF01", "#ffd84d");
      }
    }
    updateEnemies(dt) {
      const p = this.player;
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.flashTimer > 0) {
          e.flashTimer -= dt;
          if (e.flashTimer <= 0) {
            e.sprite.clearTint().setTintMode(import_phaser3.default.TintModes.MULTIPLY);
          }
        }
        if (e.auraRing) {
          e.auraRing.setPosition(e.x, e.groundY - 95);
          e.auraRing.setVisible(e.action === "counter");
        }
        if (e.jumpY > 0 || e.vy !== 0) {
          e.vy -= 1250 * dt;
          e.jumpY += e.vy * dt;
          e.x += e.vx * dt;
          e.vx *= 0.96;
          if (e.thrownByPlayer && e.jumpY > 2) {
            for (const other of this.enemies) {
              if (other === e || other.hp <= 0 || other.action === "knockdown" || other.action === "dead") continue;
              if (Math.abs(other.x - e.x) < 55 && Math.abs(other.groundY - e.groundY) < 42) {
                this.applyHitToEnemy(other, 20, true, "heavy");
              }
            }
          }
          if (e.jumpY <= 0) {
            e.jumpY = 0;
            e.vy = 0;
            e.vx = 0;
            e.thrownByPlayer = false;
          }
        }
        e.x = import_phaser3.default.Math.Clamp(e.x, this.camMinX + 35, this.camMaxX - 35);
        e.groundY = import_phaser3.default.Math.Clamp(e.groundY, LANE_Y_MIN, LANE_Y_MAX);
        if (e.action === "dead") {
          e.knockdownTimer -= dt;
          if (e.knockdownTimer < 0.4) {
            e.sprite.setAlpha(Math.max(0, e.knockdownTimer / 0.4));
          }
          if (e.knockdownTimer <= 0) {
            e.sprite.destroy();
            e.shadow.destroy();
            e.auraRing?.destroy();
            if (this.lastTargetEnemy === e) this.lastTargetEnemy = null;
            this.enemies.splice(i, 1);
            continue;
          }
          this.syncEnemyTransform(e);
          continue;
        }
        if (e.action === "knockdown") {
          e.knockdownTimer -= dt;
          if (e.knockdownTimer <= 0 && e.jumpY === 0) {
            e.action = "getup";
            e.actionTimer = 0.38;
            if (e.kind !== "boss") {
              playScaledAnim(e.sprite, "punk_getup_anim", "punk_hurt", false);
            }
          }
          this.syncEnemyTransform(e);
          continue;
        }
        if (e.action === "getup" || e.action === "hurt") {
          e.actionTimer -= dt;
          if (e.actionTimer <= 0) {
            e.action = "idle";
            e.aiCooldown = 0.25;
          }
          this.syncEnemyTransform(e);
          continue;
        }
        if (e.kind === "boss" && e.action === "counter") {
          e.counterTimer -= dt;
          if (e.counterTimer <= 0) {
            e.action = "idle";
            e.counterCooldown = 4.2;
          }
          this.syncEnemyTransform(e);
          continue;
        }
        if (e.action === "attack1" || e.action === "attack2") {
          e.actionTimer -= dt;
          if (!e.attackHitApplied && e.actionTimer <= 0.2) {
            e.attackHitApplied = true;
            this.performEnemyHitCheck(e);
          }
          if (e.actionTimer <= 0) {
            e.action = "idle";
            e.aiCooldown = e.kind === "boss" ? 0.55 : 0.95;
          }
          this.syncEnemyTransform(e);
          continue;
        }
        if (e.aiCooldown > 0) e.aiCooldown -= dt;
        if (e.counterCooldown > 0) e.counterCooldown -= dt;
        const dxToP = p.x - e.x;
        const dzToP = p.groundY - e.groundY;
        e.facing = dxToP >= 0 ? 1 : -1;
        if (e.kind === "boss" && e.hp < e.maxHp * 0.85 && e.counterCooldown <= 0 && Math.abs(dxToP) < 165 && Math.abs(dzToP) < 55) {
          e.action = "counter";
          e.counterTimer = 1.15;
          e.sprite.anims.stop();
          applyTextureAndScale(e.sprite, "boss_counter");
          this.spawnFloatingLabel(e.x, e.groundY - 190, "\u898B\u5207\u308A\u69CB\u3048\uFF01", "#ff3864");
          this.syncEnemyTransform(e);
          continue;
        }
        const attackReach = e.kind === "pipe_punk" ? 102 : e.kind === "boss" ? 98 : 82;
        const otherAttacking = e.kind !== "boss" && this.enemies.some((o) => o !== e && (o.action === "attack1" || o.action === "attack2"));
        if (!otherAttacking && e.aiCooldown <= 0 && Math.abs(dxToP) <= attackReach && Math.abs(dzToP) <= 28 && p.invulnTimer <= 0) {
          e.action = e.kind === "boss" && Math.random() < 0.45 ? "attack2" : "attack1";
          e.actionTimer = e.kind === "boss" ? 0.44 : 0.56;
          e.attackHitApplied = false;
          if (e.kind === "punk") {
            playScaledAnim(e.sprite, "punk_attack_anim", "punk_attack", false);
          } else if (e.kind === "pipe_punk") {
            playScaledAnim(e.sprite, "punk_pipe_attack_anim", "punk_pipe_attack", false);
          } else {
            playScaledAnim(
              e.sprite,
              e.action === "attack2" ? "boss_kick_anim" : "boss_palm_anim",
              "boss_combo",
              false
            );
          }
          this.syncEnemyTransform(e);
          continue;
        }
        const zSpread = e.kind === "boss" ? 0 : (e.id % 3 - 1) * 18;
        const targetX = p.x + e.flankSide * (attackReach - 14 + e.id % 2 * 10);
        const targetZ = import_phaser3.default.Math.Clamp(p.groundY + zSpread, LANE_Y_MIN, LANE_Y_MAX);
        const moveDX = targetX - e.x;
        const moveDZ = targetZ - e.groundY;
        const dist = Math.hypot(moveDX, moveDZ);
        if (dist > 14) {
          const speed = e.kind === "boss" ? 185 : e.kind === "pipe_punk" ? 128 : 142;
          e.x += moveDX / dist * speed * dt;
          e.groundY += moveDZ / dist * (speed * 0.65) * dt;
          e.action = "walk";
          if (e.kind === "punk") {
            playScaledAnim(e.sprite, "punk_walk_anim", "punk_walk", true);
          } else if (e.kind === "pipe_punk") {
            playScaledAnim(e.sprite, "punk_pipe_walk_anim", "punk_pipe_walk", true);
          } else {
            playScaledAnim(e.sprite, "boss_walk_anim", "boss_walk", true);
          }
        } else {
          e.action = "idle";
          e.sprite.anims.stop();
          const idleKey = e.kind === "boss" ? "boss_idle" : e.kind === "pipe_punk" ? "punk_pipe_idle" : "punk_idle";
          applyTextureAndScale(e.sprite, idleKey);
        }
        this.syncEnemyTransform(e);
      }
    }
    performEnemyHitCheck(e) {
      const p = this.player;
      if (p.invulnTimer > 0 || p.jumpY > 48) return;
      const dx = p.x - e.x;
      const dz = Math.abs(p.groundY - e.groundY);
      const reach = e.kind === "pipe_punk" ? 108 : e.kind === "boss" ? 104 : 86;
      if (dx * e.facing >= -16 && Math.abs(dx) <= reach && dz <= HIT_Z_TOLERANCE) {
        const dmg = e.kind === "boss" ? 16 : e.kind === "pipe_punk" ? 13 : 9;
        this.damagePlayer(dmg, e.facing);
      }
    }
    damagePlayer(dmg, dir) {
      const p = this.player;
      if (p.invulnTimer > 0 || this.screen !== "playing") return;
      p.hp = Math.max(0, p.hp - dmg);
      p.grabTarget = null;
      p.action = "hurt";
      p.actionTimer = 0.26;
      p.invulnTimer = 0.65;
      p.flashTimer = 0.14;
      p.x = import_phaser3.default.Math.Clamp(p.x + dir * 20, this.camMinX + 42, this.camMaxX - 42);
      p.sprite.anims.stop();
      applyTextureAndScale(p.sprite, "hero_hurt");
      p.sprite.setTint(16731501).setTintMode(import_phaser3.default.TintModes.FILL);
      this.comboCount = 0;
      this.cameras.main.shake(120, 8e-3);
      this.spawnSparks(p.x, p.groundY - 95, 16726116, 10);
      this.spawnFloatingLabel(p.x, p.groundY - 150, `-${dmg}`, "#ff4d6d");
      audioManager.playSfx("hit_heavy", 0.65);
      if (p.hp <= 0) {
        this.lives -= 1;
        audioManager.playSfx("ko", 0.78);
        if (this.lives > 0) {
          p.hp = p.maxHp;
          p.invulnTimer = 2;
          p.jumpY = 60;
          p.vy = 200;
          this.spawnFloatingLabel(p.x, p.groundY - 180, `\u5FA9\u6D3B\uFF01 \u6B8B\u6A5F \xD7${this.lives}`, "#38f8ff");
        } else {
          this.screen = "gameover";
          setTouchGamepadForGameplay(false);
          this.persistScore();
        }
      }
    }
    syncEnemyTransform(e) {
      e.sprite.setPosition(e.x, e.groundY - e.jumpY);
      e.sprite.setFlipX(e.facing < 0);
      e.sprite.setDepth(e.groundY);
      e.shadow.setPosition(e.x, e.groundY);
      const sScale = import_phaser3.default.Math.Clamp(1 - e.jumpY / 260, 0.45, 1);
      e.shadow.setScale(sScale, sScale * 0.9);
      e.shadow.setDepth(e.groundY - 1);
    }
    spawnEnemy(kind, name, x, groundY, maxHp) {
      const texKey = kind === "boss" ? "boss_idle" : kind === "pipe_punk" ? "punk_pipe_idle" : "punk_idle";
      const shadow = this.add.ellipse(x, groundY, kind === "boss" ? 90 : 74, 22, 0, 0.52).setDepth(groundY - 1);
      const sprite = this.add.sprite(x, groundY, texKey).setOrigin(0.5, 1).setDepth(groundY);
      applyTextureAndScale(sprite, texKey);
      let auraRing;
      if (kind === "boss") {
        auraRing = this.add.ellipse(x, groundY - 95, 110, 175, 16720469, 0.16).setStrokeStyle(3, 16726116, 0.9).setDepth(groundY + 1).setVisible(false);
      }
      const enemy = {
        id: this.nextEnemyId++,
        kind,
        name,
        x,
        groundY,
        jumpY: 0,
        vy: 0,
        vx: 0,
        vz: 0,
        facing: x >= this.player.x ? -1 : 1,
        hp: maxHp,
        maxHp,
        action: "idle",
        actionTimer: 0,
        aiCooldown: 0.4,
        attackHitApplied: false,
        flashTimer: 0,
        knockdownTimer: 0,
        counterTimer: 0,
        counterCooldown: 3.5,
        hasDroppedWeapon: false,
        flankSide: this.nextEnemyId % 2 === 0 ? 1 : -1,
        thrownByPlayer: false,
        sprite,
        shadow,
        auraRing
      };
      this.enemies.push(enemy);
    }
    spawnProp(kind, x, groundY, drop) {
      const shadow = this.add.ellipse(x, groundY, 74, 20, 0, 0.48).setDepth(groundY - 1);
      const sprite = this.add.sprite(x, groundY, kind, 0).setOrigin(0.5, 1).setDepth(groundY);
      applyTextureAndScale(sprite, kind, 0);
      this.props.push({
        kind,
        x,
        groundY,
        drop,
        hp: 1,
        broken: false,
        fadeTimer: 1.4,
        sprite,
        shadow
      });
    }
    damageProp(prop) {
      if (prop.broken) return;
      prop.broken = true;
      prop.sprite.setFrame(1);
      audioManager.playSfx("crate_break", 0.72);
      this.cameras.main.shake(90, 5e-3);
      this.spawnSparks(prop.x, prop.groundY - 45, 16758861, 12);
      this.addScore(100);
      this.spawnPickup(prop.drop, prop.x, prop.groundY);
    }
    updateProps(dt) {
      for (let i = this.props.length - 1; i >= 0; i--) {
        const prop = this.props[i];
        if (!prop.broken) continue;
        prop.fadeTimer -= dt;
        if (prop.fadeTimer < 0.5) {
          prop.sprite.setAlpha(Math.max(0, prop.fadeTimer / 0.5));
          prop.shadow.setAlpha(Math.max(0, prop.fadeTimer / 0.5 * 0.48));
        }
        if (prop.fadeTimer <= 0) {
          prop.sprite.destroy();
          prop.shadow.destroy();
          this.props.splice(i, 1);
        }
      }
    }
    spawnPickup(kind, x, groundY) {
      const texKey = kind === "ramen" ? "food_ramen" : kind === "baton" ? "weapon_baton" : "weapon_pipe";
      const shadow = this.add.ellipse(x, groundY, 44, 14, 0, 0.42).setDepth(groundY - 1);
      const sprite = this.add.sprite(x, groundY - 4, texKey).setOrigin(0.5, 1).setDepth(groundY);
      applyTextureAndScale(sprite, texKey);
      const hintLabel = kind === "ramen" ? "\u56DE\u5FA9\u30E9\u30FC\u30E1\u30F3" : kind === "baton" ? "\u8B66\u68D2 [\u653B\u6483\u3067\u62FE\u3046]" : "\u9244\u30D1\u30A4\u30D7 [\u653B\u6483\u3067\u62FE\u3046]";
      const hintText = this.add.text(x, groundY - 64, hintLabel, {
        fontFamily: FONT_UI,
        fontSize: "12px",
        color: kind === "ramen" ? "#5dff9e" : "#38f8ff",
        stroke: "#060512",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(groundY + 20);
      this.pickups.push({ kind, x, groundY, bobTime: 0, sprite, shadow, hintText });
    }
    updatePickups(dt) {
      const p = this.player;
      for (let i = this.pickups.length - 1; i >= 0; i--) {
        const pk = this.pickups[i];
        pk.bobTime += dt * 4.5;
        const bob = Math.sin(pk.bobTime) * 4;
        pk.sprite.setPosition(pk.x, pk.groundY - 4 + bob);
        pk.hintText.setPosition(pk.x, pk.groundY - 68 + bob);
        if (pk.kind === "ramen" && p.jumpY < 20 && p.hp < p.maxHp && Math.abs(pk.x - p.x) < 42 && Math.abs(pk.groundY - p.groundY) < 28) {
          this.collectPickup(i);
        }
      }
    }
    tryPickupNearby() {
      const p = this.player;
      for (let i = this.pickups.length - 1; i >= 0; i--) {
        const pk = this.pickups[i];
        if (Math.abs(pk.x - p.x) < 62 && Math.abs(pk.groundY - p.groundY) < 36) {
          this.collectPickup(i);
          return true;
        }
      }
      return false;
    }
    collectPickup(index) {
      const pk = this.pickups[index];
      const p = this.player;
      audioManager.playSfx("pickup", 0.72);
      if (pk.kind === "ramen") {
        p.hp = Math.min(p.maxHp, p.hp + 45);
        this.addScore(300);
        this.spawnFloatingLabel(p.x, p.groundY - 160, "\u4F53\u529B\u56DE\u5FA9 +45!", "#4dff99");
      } else {
        p.weapon = pk.kind;
        p.weaponUses = 8;
        this.addScore(150);
        this.spawnFloatingLabel(
          p.x,
          p.groundY - 160,
          pk.kind === "baton" ? "\u30B5\u30A4\u30D0\u30FC\u8B66\u68D2 \u88C5\u5099\uFF01" : "\u9244\u30D1\u30A4\u30D7 \u88C5\u5099\uFF01",
          "#38f8ff"
        );
      }
      pk.sprite.destroy();
      pk.shadow.destroy();
      pk.hintText.destroy();
      this.pickups.splice(index, 1);
    }
    activateWave(idx) {
      this.waveIndex = idx;
      this.waveSpawned = true;
      this.waveCleared = false;
      const wave = WAVES[idx];
      this.camMinX = wave.lockMinX;
      this.camMaxX = wave.lockMaxX;
      if (wave.isBossWave) {
        this.bossBannerTimer = 2.8;
        audioManager.playSfx("boss_warn", 0.65);
      }
      for (const sp of wave.enemies) {
        if ((sp.delayMs ?? 0) <= 0) {
          this.spawnEnemy(sp.kind, sp.name, sp.offsetX, sp.groundY, sp.maxHp);
        } else {
          this.pendingSpawns.push({
            kind: sp.kind,
            name: sp.name,
            x: sp.offsetX,
            groundY: sp.groundY,
            maxHp: sp.maxHp,
            remainingSec: (sp.delayMs ?? 0) / 1e3
          });
        }
      }
    }
    updateWaveProgression() {
      if (!this.waveSpawned) return;
      const activeCount = this.enemies.length + this.pendingSpawns.length;
      if (!this.waveCleared && activeCount === 0) {
        this.waveCleared = true;
        if (this.waveIndex === WAVES.length - 1) {
          this.triggerStageVictory();
          return;
        }
        audioManager.playSfx("go_chime", 0.65);
        const nextWave = WAVES[this.waveIndex + 1];
        this.camMaxX = nextWave.lockMaxX;
      }
      if (this.waveCleared && this.waveIndex < WAVES.length - 1) {
        const nextWave = WAVES[this.waveIndex + 1];
        if (this.player.x >= nextWave.triggerX) {
          this.activateWave(this.waveIndex + 1);
        }
      }
    }
    triggerStageVictory() {
      this.screen = "victory";
      setTouchGamepadForGameplay(false);
      this.addScore(1500 + this.lives * 500);
      this.persistScore();
      const spawnX = Math.min(WORLD_WIDTH - 40, this.player.x + 360);
      const groundY = this.player.groundY;
      this.mikaShadow = this.add.ellipse(spawnX, groundY, 68, 20, 0, 0.48).setDepth(groundY - 1);
      this.mikaSprite = this.add.sprite(spawnX, groundY, "mika").setOrigin(0.5, 1).setDepth(groundY);
      applyTextureAndScale(this.mikaSprite, "mika");
      this.player.action = "idle";
      this.player.facing = 1;
      this.player.sprite.anims.stop();
      applyTextureAndScale(this.player.sprite, "hero_idle");
      this.syncPlayerTransform();
      this.spawnFloatingLabel(this.player.x, this.player.groundY - 175, "\u30DF\u30AB\u6551\u51FA\u6210\u529F\uFF01", "#ffd84d");
    }
    addScore(points) {
      this.score += points;
      if (this.score > this.highScore) {
        this.highScore = this.score;
      }
    }
    persistScore() {
      if (this.score >= this.highScore) {
        this.highScore = this.score;
        saveHighScore(this.highScore);
      }
    }
    spawnSparks(x, y, color, count) {
      const gfx = this.add.graphics().setDepth(990);
      for (let i = 0; i < count; i++) {
        const ang = Math.PI * 2 * i / count + Math.random() * 0.4;
        const len = 14 + Math.random() * 26;
        gfx.lineStyle(3, color, 1);
        gfx.beginPath();
        gfx.moveTo(x + Math.cos(ang) * 4, y + Math.sin(ang) * 4);
        gfx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        gfx.strokePath();
      }
      gfx.fillStyle(16777215, 0.9);
      gfx.fillCircle(x, y, 10);
      this.sparkBursts.push({ gfx, life: 0.16, maxLife: 0.16 });
    }
    spawnFloatingLabel(x, y, text, color) {
      const txt = this.add.text(x, y, text, {
        fontFamily: FONT_UI,
        fontSize: "18px",
        color,
        stroke: "#070512",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(995);
      this.floatingLabels.push({ text: txt, vy: -52, life: 0.85 });
    }
    updateVisualFX(dt) {
      for (let i = this.sparkBursts.length - 1; i >= 0; i--) {
        const s = this.sparkBursts[i];
        s.life -= dt;
        s.gfx.setAlpha(Math.max(0, s.life / s.maxLife));
        if (s.life <= 0) {
          s.gfx.destroy();
          this.sparkBursts.splice(i, 1);
        }
      }
      for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
        const fl = this.floatingLabels[i];
        fl.life -= dt;
        fl.text.y += fl.vy * dt;
        if (fl.life < 0.3) {
          fl.text.setAlpha(Math.max(0, fl.life / 0.3));
        }
        if (fl.life <= 0) {
          fl.text.destroy();
          this.floatingLabels.splice(i, 1);
        }
      }
    }
    buildWindowState() {
      const p = this.player;
      return {
        screen: this.screen,
        score: this.score,
        highScore: this.highScore,
        lives: this.lives,
        wave: this.waveIndex + 1,
        enemiesRemaining: this.enemies.length + this.pendingSpawns.length,
        player: {
          x: Math.round(p.x),
          groundY: Math.round(p.groundY),
          jumpY: Math.round(p.jumpY),
          hp: p.hp,
          maxHp: p.maxHp,
          weapon: p.weapon,
          action: p.action,
          combo: this.comboCount
        }
      };
    }
    syncExports(dt) {
      if (window.game) {
        window.game.state = this.buildWindowState();
      }
      const activeBoss = this.enemies.find((e) => e.kind === "boss" && e.hp > 0);
      const target = activeBoss ?? (this.lastTargetEnemy && this.lastTargetEnemy.hp > 0 ? this.lastTargetEnemy : null);
      const snap = {
        screen: this.screen,
        hp: this.player.hp,
        maxHp: this.player.maxHp,
        lives: this.lives,
        score: this.score,
        highScore: this.highScore,
        weapon: this.player.weapon,
        weaponUses: this.player.weaponUses,
        comboCount: this.comboCount,
        comboTimer: this.comboTimer,
        waveIndex: this.waveIndex,
        totalWaves: WAVES.length,
        zoneName: WAVES[this.waveIndex].zoneName,
        showGoArrow: this.waveCleared && this.waveIndex < WAVES.length - 1,
        targetEnemy: target ? {
          name: target.name,
          hp: target.hp,
          maxHp: target.maxHp,
          isBoss: target.kind === "boss"
        } : null,
        bossBannerTimer: this.bossBannerTimer,
        muted: audioManager.isMuted()
      };
      this.hudScene?.syncHud(snap, dt);
    }
  };

  // src/scenes/HudScene.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());
  var HudScene = class extends import_phaser4.default.Scene {
    root;
    // Top-left player panel
    pPanelBg;
    pNameTxt;
    livesTxt;
    hpBarBg;
    hpBarFill;
    hpNumTxt;
    weaponTxt;
    scoreTxt;
    hiScoreTxt;
    // Top-center wave & combo
    waveBg;
    waveTxt;
    comboTxt;
    // Top-right buttons
    muteBtnBg;
    muteBtnTxt;
    pauseBtnBg;
    pauseBtnTxt;
    // Bottom-center enemy / boss bar
    enemyBarGroup;
    eBarBg;
    eBarFill;
    eNameTxt;
    // GO arrow & Boss warning
    goGroup;
    goArrowTxt;
    bossBannerGroup;
    bossBannerTxt;
    // Modal overlay (Pause / Victory / Game Over)
    modalGroup;
    modalDim;
    modalBox;
    modalTitle;
    modalBody;
    primaryBtnBg;
    primaryBtnTxt;
    secondaryBtnBg;
    secondaryBtnTxt;
    lastModalState = "none";
    goPulseTime = 0;
    // Callbacks wired by GameScene
    onTogglePause;
    onRetry;
    onBackToTitle;
    constructor() {
      super("HudScene");
    }
    create() {
      this.lastModalState = "none";
      this.root = this.add.container(0, 0);
      this.pPanelBg = this.add.rectangle(0, 0, 290, 92, 591899, 0.84).setOrigin(0, 0).setStrokeStyle(2, 3733759, 0.85);
      this.pNameTxt = this.add.text(0, 0, "\u30EC\u30F3", {
        fontFamily: FONT_UI,
        fontSize: "17px",
        color: "#38f8ff",
        stroke: "#050610",
        strokeThickness: 4
      });
      this.livesTxt = this.add.text(0, 0, "\u6B8B\u6A5F \xD73", {
        fontFamily: FONT_UI,
        fontSize: "15px",
        color: "#ffd84d",
        stroke: "#050610",
        strokeThickness: 3
      });
      this.hpBarBg = this.add.rectangle(0, 0, 200, 14, 1972280).setOrigin(0, 0).setStrokeStyle(2, 6485759, 0.7);
      this.hpBarFill = this.add.rectangle(0, 0, 196, 10, 2293657).setOrigin(0, 0);
      this.hpNumTxt = this.add.text(0, 0, "100/100", {
        fontFamily: FONT_PIXEL,
        fontSize: "9px",
        color: "#d8fbff",
        stroke: "#050610",
        strokeThickness: 3
      });
      this.weaponTxt = this.add.text(0, 0, "\u6B66\u88C5: \u7D20\u624B", {
        fontFamily: FONT_UI,
        fontSize: "14px",
        color: "#c8ecff"
      });
      this.scoreTxt = this.add.text(0, 0, "\u30B9\u30B3\u30A2 000000", {
        fontFamily: FONT_PIXEL,
        fontSize: "11px",
        color: "#ffffff",
        stroke: "#050610",
        strokeThickness: 3
      });
      this.hiScoreTxt = this.add.text(0, 0, "\u6700\u9AD8 000000", {
        fontFamily: FONT_PIXEL,
        fontSize: "10px",
        color: "#ff8ee8",
        stroke: "#050610",
        strokeThickness: 3
      });
      this.waveBg = this.add.rectangle(0, 0, 250, 34, 657696, 0.86).setOrigin(0.5, 0).setStrokeStyle(2, 16732889, 0.8);
      this.waveTxt = this.add.text(0, 0, "\u30A8\u30EA\u30A2 1/4", {
        fontFamily: FONT_UI,
        fontSize: "14px",
        color: "#ffffff"
      }).setOrigin(0.5, 0);
      this.comboTxt = this.add.text(0, 0, "", {
        fontFamily: FONT_UI,
        fontSize: "26px",
        color: "#ffd84d",
        stroke: "#190624",
        strokeThickness: 6
      }).setOrigin(0.5, 0).setVisible(false);
      this.muteBtnBg = this.add.rectangle(0, 0, 88, 32, 1052970, 0.9).setOrigin(0.5, 0.5).setStrokeStyle(2, 3733759, 0.85).setInteractive({ useHandCursor: true });
      this.muteBtnTxt = this.add.text(0, 0, "\u97F3\u58F0 ON", {
        fontFamily: FONT_UI,
        fontSize: "13px",
        color: "#e8f8ff"
      }).setOrigin(0.5);
      this.muteBtnBg.on("pointerdown", () => {
        const m = audioManager.toggleMute();
        this.muteBtnTxt.setText(m ? "\u97F3\u58F0 OFF" : "\u97F3\u58F0 ON");
      });
      this.pauseBtnBg = this.add.rectangle(0, 0, 88, 32, 1052970, 0.9).setOrigin(0.5, 0.5).setStrokeStyle(2, 16732889, 0.85).setInteractive({ useHandCursor: true });
      this.pauseBtnTxt = this.add.text(0, 0, "\u4E00\u6642\u505C\u6B62", {
        fontFamily: FONT_UI,
        fontSize: "13px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.pauseBtnBg.on("pointerdown", () => {
        this.onTogglePause?.();
      });
      this.enemyBarGroup = this.add.container(0, 0).setVisible(false);
      const ePlate = this.add.rectangle(0, 0, 340, 48, 657437, 0.88).setStrokeStyle(2, 16727160, 0.9);
      this.eNameTxt = this.add.text(-156, -18, "\u6575", {
        fontFamily: FONT_UI,
        fontSize: "14px",
        color: "#ff90b3",
        stroke: "#070510",
        strokeThickness: 3
      }).setOrigin(0, 0);
      this.eBarBg = this.add.rectangle(-156, 4, 312, 13, 2493471).setOrigin(0, 0).setStrokeStyle(1, 16734865, 0.8);
      this.eBarFill = this.add.rectangle(-154, 6, 308, 9, 16724072).setOrigin(0, 0);
      this.enemyBarGroup.add([ePlate, this.eNameTxt, this.eBarBg, this.eBarFill]);
      this.goGroup = this.add.container(0, 0).setVisible(false);
      const goBg = this.add.rectangle(0, 0, 128, 56, 792882, 0.88).setStrokeStyle(3, 16767053);
      this.goArrowTxt = this.add.text(0, 0, "\u3059\u3059\u3081\uFF01\nGO \u2794", {
        fontFamily: FONT_UI,
        fontSize: "18px",
        color: "#ffd84d",
        stroke: "#090918",
        strokeThickness: 4,
        align: "center"
      }).setOrigin(0.5);
      this.goGroup.add([goBg, this.goArrowTxt]);
      this.bossBannerGroup = this.add.container(0, 0).setVisible(false);
      const bBg = this.add.rectangle(0, 0, 520, 52, 2754072, 0.92).setStrokeStyle(3, 16726116);
      this.bossBannerTxt = this.add.text(0, 0, "\u26A0 \u8B66\u544A\uFF1A\u9244\u7259\u56E3 \u7DCF\u5E25\u300C\u30AB\u30B2\u30ED\u30A6\u300D\u51FA\u73FE\uFF01 \u26A0", {
        fontFamily: FONT_UI,
        fontSize: "20px",
        color: "#ffd84d",
        stroke: "#120309",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.bossBannerGroup.add([bBg, this.bossBannerTxt]);
      this.modalGroup = this.add.container(0, 0).setVisible(false);
      this.modalDim = this.add.rectangle(0, 0, 4e3, 3e3, 262924, 0.72).setOrigin(0.5).setInteractive();
      this.modalBox = this.add.rectangle(0, 0, 460, 290, 855076, 0.96).setStrokeStyle(3, 3733759);
      this.modalTitle = this.add.text(0, 0, "", {
        fontFamily: FONT_UI,
        fontSize: "32px",
        color: "#38f8ff",
        stroke: "#050612",
        strokeThickness: 6
      }).setOrigin(0.5);
      this.modalBody = this.add.text(0, 0, "", {
        fontFamily: FONT_UI,
        fontSize: "16px",
        color: "#e6f4ff",
        align: "center",
        lineSpacing: 8
      }).setOrigin(0.5);
      this.primaryBtnBg = this.add.rectangle(0, 0, 190, 46, 1454940, 1).setStrokeStyle(2, 3733759).setInteractive({ useHandCursor: true });
      this.primaryBtnTxt = this.add.text(0, 0, "\u30EA\u30C8\u30E9\u30A4", {
        fontFamily: FONT_UI,
        fontSize: "18px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.secondaryBtnBg = this.add.rectangle(0, 0, 190, 46, 2363958, 1).setStrokeStyle(2, 16732889).setInteractive({ useHandCursor: true });
      this.secondaryBtnTxt = this.add.text(0, 0, "\u30BF\u30A4\u30C8\u30EB\u3078", {
        fontFamily: FONT_UI,
        fontSize: "18px",
        color: "#ffd6f7"
      }).setOrigin(0.5);
      this.primaryBtnBg.on("pointerdown", () => {
        audioManager.playSfx("ui_confirm", 0.65);
        if (this.lastModalState === "paused") {
          this.onTogglePause?.();
        } else {
          this.onRetry?.();
        }
      });
      this.secondaryBtnBg.on("pointerdown", () => {
        audioManager.playSfx("ui_confirm", 0.65);
        this.onBackToTitle?.();
      });
      this.modalGroup.add([
        this.modalDim,
        this.modalBox,
        this.modalTitle,
        this.modalBody,
        this.primaryBtnBg,
        this.primaryBtnTxt,
        this.secondaryBtnBg,
        this.secondaryBtnTxt
      ]);
      this.root.add([
        this.pPanelBg,
        this.pNameTxt,
        this.livesTxt,
        this.hpBarBg,
        this.hpBarFill,
        this.hpNumTxt,
        this.weaponTxt,
        this.scoreTxt,
        this.hiScoreTxt,
        this.waveBg,
        this.waveTxt,
        this.comboTxt,
        this.muteBtnBg,
        this.muteBtnTxt,
        this.pauseBtnBg,
        this.pauseBtnTxt,
        this.enemyBarGroup,
        this.goGroup,
        this.bossBannerGroup,
        this.modalGroup
      ]);
      this.layoutHud(this.scale.width || 1280, this.scale.height || 720);
      const onResize = (size) => {
        if (!this.scene.isActive("HudScene")) return;
        this.layoutHud(size.width, size.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
    }
    layoutHud(w, h) {
      const pad = w < 640 ? 10 : 16;
      const compact = w < 900 || h < 520;
      const panelW = compact ? Math.min(232, w * 0.34) : 284;
      const panelH = compact ? 88 : 96;
      this.pPanelBg.setPosition(pad, pad).setSize(panelW, panelH);
      this.pNameTxt.setPosition(pad + 10, pad + 6).setFontSize(compact ? "14px" : "17px");
      this.hpNumTxt.setPosition(pad + 78, pad + 11).setOrigin(0, 0).setFontSize(compact ? "8px" : "9px");
      this.livesTxt.setPosition(pad + panelW - 10, pad + 7).setOrigin(1, 0).setFontSize(compact ? "13px" : "15px");
      const barW = panelW - 20;
      this.hpBarBg.setPosition(pad + 10, pad + 31).setSize(barW, 14);
      this.hpBarFill.setPosition(pad + 12, pad + 33);
      this.weaponTxt.setPosition(pad + 10, pad + 51).setFontSize(compact ? "12px" : "14px");
      this.scoreTxt.setPosition(pad + 10, pad + 73).setFontSize(compact ? "9px" : "10px");
      if (!compact) {
        this.hiScoreTxt.setVisible(true).setPosition(pad + panelW - 10, pad + 74).setOrigin(1, 0);
      } else {
        this.hiScoreTxt.setVisible(false);
      }
      const btnW = compact ? 74 : 88;
      const btnH = 32;
      const btnScaleX = btnW / 88;
      this.pauseBtnBg.setPosition(w - pad - btnW / 2, pad + btnH / 2).setScale(btnScaleX, 1);
      this.pauseBtnTxt.setPosition(this.pauseBtnBg.x, this.pauseBtnBg.y).setFontSize(compact ? "11px" : "13px");
      this.muteBtnBg.setPosition(w - pad - btnW - 8 - btnW / 2, pad + btnH / 2).setScale(btnScaleX, 1);
      this.muteBtnTxt.setPosition(this.muteBtnBg.x, this.muteBtnBg.y).setFontSize(compact ? "11px" : "13px");
      const centerAvailable = w - (pad + panelW + 16) - (pad + btnW * 2 + 24);
      if (centerAvailable >= 170) {
        const wBoxW = Math.min(250, centerAvailable);
        this.waveBg.setPosition(w / 2, pad).setSize(wBoxW, 34);
        this.waveTxt.setPosition(w / 2, pad + 8).setFontSize(compact ? "12px" : "14px");
        this.comboTxt.setPosition(w / 2, pad + 44);
      } else {
        this.waveBg.setPosition(w / 2, pad + panelH + 8).setSize(Math.min(260, w - pad * 2), 30);
        this.waveTxt.setPosition(w / 2, pad + panelH + 14).setFontSize("12px");
        this.comboTxt.setPosition(w / 2, pad + panelH + 46);
      }
      this.enemyBarGroup.setPosition(w / 2, h - (compact ? 36 : 42));
      this.goGroup.setPosition(w - (compact ? 74 : 88), h * 0.42);
      this.bossBannerGroup.setPosition(w / 2, h * 0.28);
      const mW = Math.min(460, w - 32);
      const mH = compact ? 260 : 285;
      this.modalDim.setPosition(w / 2, h / 2);
      this.modalBox.setPosition(w / 2, h / 2).setSize(mW, mH);
      this.modalTitle.setPosition(w / 2, h / 2 - mH * 0.31).setFontSize(compact ? "24px" : "32px");
      this.modalBody.setPosition(w / 2, h / 2 - mH * 0.03).setFontSize(compact ? "14px" : "16px").setWordWrapWidth(mW - 36);
      const bW = Math.min(180, (mW - 48) / 2);
      this.primaryBtnBg.setPosition(w / 2 - bW / 2 - 10, h / 2 + mH * 0.3).setSize(bW, 44);
      this.primaryBtnTxt.setPosition(this.primaryBtnBg.x, this.primaryBtnBg.y);
      this.secondaryBtnBg.setPosition(w / 2 + bW / 2 + 10, h / 2 + mH * 0.3).setSize(bW, 44);
      this.secondaryBtnTxt.setPosition(this.secondaryBtnBg.x, this.secondaryBtnBg.y);
    }
    syncHud(snap, dt) {
      if (!this.scene.isActive("HudScene")) return;
      const hpFrac = import_phaser4.default.Math.Clamp(snap.hp / Math.max(1, snap.maxHp), 0, 1);
      const fullW = Math.max(10, this.hpBarBg.width - 4);
      this.hpBarFill.width = Math.max(0, fullW * hpFrac);
      this.hpBarFill.setFillStyle(hpFrac > 0.5 ? 2293657 : hpFrac > 0.25 ? 16762931 : 16724821);
      this.hpNumTxt.setText(`${Math.ceil(snap.hp)}/${snap.maxHp}`);
      this.livesTxt.setText(`\u6B8B\u6A5F \xD7${snap.lives}`);
      this.scoreTxt.setText(`\u30B9\u30B3\u30A2 ${String(snap.score).padStart(6, "0")}`);
      this.hiScoreTxt.setText(`\u6700\u9AD8 ${String(snap.highScore).padStart(6, "0")}`);
      const weaponLabel = snap.weapon === "pipe" ? `\u9244\u30D1\u30A4\u30D7 (\u6B8B${snap.weaponUses})` : snap.weapon === "baton" ? `\u30B5\u30A4\u30D0\u30FC\u8B66\u68D2 (\u6B8B${snap.weaponUses})` : "\u7D20\u624B\u30B3\u30F3\u30DC";
      this.weaponTxt.setText(`\u6B66\u88C5: ${weaponLabel}`);
      this.weaponTxt.setColor(snap.weapon === "baton" ? "#4df8ff" : snap.weapon === "pipe" ? "#ffd86b" : "#c8ecff");
      this.waveTxt.setText(`${snap.zoneName} (${snap.waveIndex + 1}/${snap.totalWaves})`);
      if (snap.comboCount >= 2 && snap.comboTimer > 0) {
        this.comboTxt.setVisible(true).setText(`${snap.comboCount} HIT \u30B3\u30F3\u30DC!`);
      } else {
        this.comboTxt.setVisible(false);
      }
      this.muteBtnTxt.setText(snap.muted ? "\u97F3\u58F0 OFF" : "\u97F3\u58F0 ON");
      if (snap.targetEnemy && snap.targetEnemy.hp > 0) {
        this.enemyBarGroup.setVisible(true);
        const frac = import_phaser4.default.Math.Clamp(snap.targetEnemy.hp / Math.max(1, snap.targetEnemy.maxHp), 0, 1);
        this.eBarFill.width = Math.max(0, 308 * frac);
        this.eBarFill.setFillStyle(snap.targetEnemy.isBoss ? 16755234 : 16724072);
        this.eNameTxt.setText(
          snap.targetEnemy.isBoss ? `\u3010BOSS\u3011${snap.targetEnemy.name}` : snap.targetEnemy.name
        );
        this.eNameTxt.setColor(snap.targetEnemy.isBoss ? "#ffd84d" : "#ff90b3");
      } else {
        this.enemyBarGroup.setVisible(false);
      }
      if (snap.showGoArrow && snap.screen === "playing") {
        this.goPulseTime += dt;
        const blink = Math.floor(this.goPulseTime * 3.5) % 2 === 0;
        this.goGroup.setVisible(true);
        this.goGroup.setAlpha(blink ? 1 : 0.35);
      } else {
        this.goGroup.setVisible(false);
      }
      this.bossBannerGroup.setVisible(snap.bossBannerTimer > 0 && snap.screen === "playing");
      if (snap.screen === "paused") {
        this.modalGroup.setVisible(true);
        if (this.lastModalState !== "paused") {
          this.lastModalState = "paused";
          this.modalBox.setStrokeStyle(3, 3733759);
          this.modalTitle.setText("\u4E00\u6642\u505C\u6B62").setColor("#38f8ff");
          this.modalBody.setText("\u79FB\u52D5: \u77E2\u5370 / WASD\u3000\u653B\u6483\u30FB\u62FE\u3046: J / Z\n\u30B8\u30E3\u30F3\u30D7: K / X / Space\u3000\u5FC5\u6BBA\u6280: L / C");
          this.primaryBtnTxt.setText("\u518D\u958B\u3059\u308B");
        }
      } else if (snap.screen === "gameover") {
        this.modalGroup.setVisible(true);
        if (this.lastModalState !== "gameover") {
          this.lastModalState = "gameover";
          this.modalBox.setStrokeStyle(3, 16726116);
          this.modalTitle.setText("\u30B2\u30FC\u30E0\u30AA\u30FC\u30D0\u30FC").setColor("#ff4974");
          this.modalBody.setText(
            `\u7372\u5F97\u30B9\u30B3\u30A2: ${snap.score}
\u6700\u9AD8\u30B9\u30B3\u30A2: ${snap.highScore}
\u3082\u3046\u4E00\u5EA6\u6311\u6226\u3057\u3066\u30DF\u30AB\u3092\u6551\u3044\u51FA\u305D\u3046\uFF01`
          );
          this.primaryBtnTxt.setText("\u30EA\u30C8\u30E9\u30A4");
        }
      } else if (snap.screen === "victory") {
        this.modalGroup.setVisible(true);
        if (this.lastModalState !== "victory") {
          this.lastModalState = "victory";
          this.modalBox.setStrokeStyle(3, 16767053);
          this.modalTitle.setText("\u30DF\u30C3\u30B7\u30E7\u30F3\u5B8C\u4E86\uFF01").setColor("#ffd84d");
          this.modalBody.setText(
            `\u4EF2\u9593\u30DF\u30AB\u306E\u6551\u51FA\u306B\u6210\u529F\u3057\u305F\uFF01
\u9244\u7259\u56E3\u306E\u30DC\u30B9\u300C\u30AB\u30B2\u30ED\u30A6\u300D\u3092\u6483\u7834\uFF01
\u6700\u7D42\u30B9\u30B3\u30A2: ${snap.score}\uFF08\u6700\u9AD8: ${snap.highScore}\uFF09`
          );
          this.primaryBtnTxt.setText("\u3082\u3046\u4E00\u5EA6\u904A\u3076");
        }
      } else {
        this.lastModalState = "none";
        this.modalGroup.setVisible(false);
      }
    }
  };

  // src/main.ts
  var config = {
    type: import_phaser5.default.AUTO,
    parent: "game-root",
    width: window.innerWidth || 1280,
    height: window.innerHeight || 720,
    backgroundColor: "#070612",
    pixelArt: true,
    roundPixels: true,
    scale: {
      mode: import_phaser5.default.Scale.RESIZE,
      autoCenter: import_phaser5.default.Scale.CENTER_BOTH
    },
    scene: [BootScene, TitleScene, GameScene, HudScene]
  };
  var game = new import_phaser5.default.Game(config);
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLU1NaHhBRC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9sZXZlbHMudHMiLCAiLi4vc3JjL3Nwcml0ZXMudHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvVGl0bGVTY2VuZS50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3NjZW5lcy9HYW1lU2NlbmUudHMiLCAiLi4vc3JjL3NjZW5lcy9IdWRTY2VuZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBCb290U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Cb290U2NlbmUnO1xuaW1wb3J0IHsgVGl0bGVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1RpdGxlU2NlbmUnO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcbmltcG9ydCB7IEh1ZFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvSHVkU2NlbmUnO1xuXG5jb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gIHR5cGU6IFBoYXNlci5BVVRPLFxuICBwYXJlbnQ6ICdnYW1lLXJvb3QnLFxuICB3aWR0aDogd2luZG93LmlubmVyV2lkdGggfHwgMTI4MCxcbiAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQgfHwgNzIwLFxuICBiYWNrZ3JvdW5kQ29sb3I6ICcjMDcwNjEyJyxcbiAgcGl4ZWxBcnQ6IHRydWUsXG4gIHJvdW5kUGl4ZWxzOiB0cnVlLFxuICBzY2FsZToge1xuICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLkNFTlRFUl9CT1RILFxuICB9LFxuICBzY2VuZTogW0Jvb3RTY2VuZSwgVGl0bGVTY2VuZSwgR2FtZVNjZW5lLCBIdWRTY2VuZV0sXG59O1xuXG5jb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG52b2lkIGdhbWU7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgRk9OVF9VSSB9IGZyb20gJy4uL2xldmVscyc7XG5pbXBvcnQgeyByZWdpc3RlckFsbEFuaW1hdGlvbnMgfSBmcm9tICcuLi9zcHJpdGVzJztcbmltcG9ydCB7IGF1ZGlvTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEJvb3RTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdCb290U2NlbmUnKTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGggfHwgMTI4MDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQgfHwgNzIwO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMDcwNjEyJyk7XG5cbiAgICBjb25zdCB0aXRsZVR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC8gMiwgaCAqIDAuNDIsICdcdTMwQ0RcdTMwQUFcdTMwRjNcdTMwRkJcdTMwQjlcdTMwQzhcdTMwRUFcdTMwRkNcdTMwQzhcdTMwRkJcdTMwRDZcdTMwRURcdTMwQTZcdTMwRTlcdTMwRkMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICAgIGZvbnRTaXplOiAnMjhweCcsXG4gICAgICAgIGNvbG9yOiAnIzM4ZjhmZicsXG4gICAgICAgIHN0cm9rZTogJyMwNjA4MTQnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDYsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3Qgc3RhdHVzVHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHcgLyAyLCBoICogMC41LCAnXHUzMEM3XHUzMEZDXHUzMEJGXHU4QUFEXHU4RkJDXHU0RTJELi4uIDAlJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICBjb2xvcjogJyNmZjRmZDgnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGJhclcgPSBNYXRoLm1pbigzNjAsIHcgKiAwLjcpO1xuICAgIGNvbnN0IGJhckJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKHcgLyAyLCBoICogMC41NywgYmFyVywgMTQsIDB4MWExOTM2KS5zZXRTdHJva2VTdHlsZSgyLCAweDM4ZjhmZik7XG4gICAgY29uc3QgYmFyRmlsbCA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKHcgLyAyIC0gYmFyVyAvIDIgKyAyLCBoICogMC41NywgNCwgMTAsIDB4MzhmOGZmKVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgdGhpcy5sb2FkLm9uKCdwcm9ncmVzcycsICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBwY3QgPSBNYXRoLnJvdW5kKHZhbHVlICogMTAwKTtcbiAgICAgIHN0YXR1c1R4dC5zZXRUZXh0KGBcdTMwQzdcdTMwRkNcdTMwQkZcdThBQURcdThGQkNcdTRFMkQuLi4gJHtwY3R9JWApO1xuICAgICAgYmFyRmlsbC53aWR0aCA9IE1hdGgubWF4KDQsIChiYXJXIC0gNCkgKiB2YWx1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxvYWQub25jZSgnY29tcGxldGUnLCAoKSA9PiB7XG4gICAgICB0aXRsZVR4dC5kZXN0cm95KCk7XG4gICAgICBzdGF0dXNUeHQuZGVzdHJveSgpO1xuICAgICAgYmFyQmcuZGVzdHJveSgpO1xuICAgICAgYmFyRmlsbC5kZXN0cm95KCk7XG4gICAgfSk7XG5cbiAgICAvLyBCYWNrZ3JvdW5kXG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19zdHJlZXQnLCAnYXNzZXRzL2JhY2tncm91bmRzL25lb25fc3RyZWV0X2JnLnBuZycpO1xuXG4gICAgLy8gSGVybyBhc3NldHNcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hlcm9faWRsZScsICdhc3NldHMvc3ByaXRlcy9oZXJvLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaGVyb19waXBlJywgJ2Fzc2V0cy9zcHJpdGVzL2hlcm9fcGlwZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hlcm9faHVydCcsICdhc3NldHMvc3ByaXRlcy9oZXJvX2h1cnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoZXJvX2dyYWInLCAnYXNzZXRzL3Nwcml0ZXMvaGVyb19ncmFiLnBuZycpO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnaGVyb193YWxrJywgJ2Fzc2V0cy9zcHJpdGVzL2hlcm9fd2Fsa184eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2hlcm9fY29tYm8nLCAnYXNzZXRzL3Nwcml0ZXMvaGVyb19jb21ib184eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2hlcm9fanVtcCcsICdhc3NldHMvc3ByaXRlcy9oZXJvX2p1bXBfOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdoZXJvX3BpcGVfc3dpbmcnLCAnYXNzZXRzL3Nwcml0ZXMvaGVyb19waXBlX3N3aW5nXzh4NC5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuXG4gICAgLy8gUHVuayBlbmVteSBhc3NldHNcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3B1bmtfaWRsZScsICdhc3NldHMvc3ByaXRlcy9wdW5rLnBuZycpO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgncHVua193YWxrJywgJ2Fzc2V0cy9zcHJpdGVzL3B1bmtfd2Fsa184eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3B1bmtfYXR0YWNrJywgJ2Fzc2V0cy9zcHJpdGVzL3B1bmtfYXR0YWNrXzh4NC5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgncHVua19odXJ0JywgJ2Fzc2V0cy9zcHJpdGVzL3B1bmtfaHVydF84eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcblxuICAgIC8vIFBpcGUgUHVuayB2YXJpYW50IGFzc2V0c1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHVua19waXBlX2lkbGUnLCAnYXNzZXRzL3Nwcml0ZXMvcHVua19waXBlLnBuZycpO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgncHVua19waXBlX3dhbGsnLCAnYXNzZXRzL3Nwcml0ZXMvcHVua19waXBlX3dhbGtfOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdwdW5rX3BpcGVfYXR0YWNrJywgJ2Fzc2V0cy9zcHJpdGVzL3B1bmtfcGlwZV9hdHRhY2tfMngyLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG5cbiAgICAvLyBCb3NzIEthZ2Vyb3UgYXNzZXRzXG4gICAgdGhpcy5sb2FkLmltYWdlKCdib3NzX2lkbGUnLCAnYXNzZXRzL3Nwcml0ZXMvYm9zcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Jvc3NfY291bnRlcicsICdhc3NldHMvc3ByaXRlcy9ib3NzX2NvdW50ZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdib3NzX3dhbGsnLCAnYXNzZXRzL3Nwcml0ZXMvYm9zc193YWxrXzh4NC5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnYm9zc19jb21ibycsICdhc3NldHMvc3ByaXRlcy9ib3NzX2NvbWJvXzh4NC5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuXG4gICAgLy8gUmVzY3VlZCBmcmllbmQsIHByb3BzLCB3ZWFwb25zLCBwaWNrdXBzXG4gICAgdGhpcy5sb2FkLmltYWdlKCdtaWthJywgJ2Fzc2V0cy9zcHJpdGVzL21pa2EucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdjcmF0ZScsICdhc3NldHMvc3ByaXRlcy9jcmF0ZV9zdGF0ZXNfMngxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdiYXJyZWwnLCAnYXNzZXRzL3Nwcml0ZXMvYmFycmVsX3N0YXRlc18yeDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dlYXBvbl9waXBlJywgJ2Fzc2V0cy9zcHJpdGVzL3dlYXBvbl9waXBlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2VhcG9uX2JhdG9uJywgJ2Fzc2V0cy9zcHJpdGVzL3dlYXBvbl9iYXRvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Zvb2RfcmFtZW4nLCAnYXNzZXRzL3Nwcml0ZXMvZm9vZF9yYW1lbi5wbmcnKTtcblxuICAgIC8vIEF1ZGlvXG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdiZ21fc3RyZWV0JywgJ2Fzc2V0cy9hdWRpby9iZ21fc3RyZWV0Lm1wMycpO1xuICAgIGNvbnN0IHNmeExpc3QgPSBbXG4gICAgICAnaGl0X2xpZ2h0JyxcbiAgICAgICdoaXRfaGVhdnknLFxuICAgICAgJ2hpdF9waXBlJyxcbiAgICAgICdzd2luZycsXG4gICAgICAnanVtcCcsXG4gICAgICAncGlja3VwJyxcbiAgICAgICdjcmF0ZV9icmVhaycsXG4gICAgICAna28nLFxuICAgICAgJ3NwZWNpYWwnLFxuICAgICAgJ2dvX2NoaW1lJyxcbiAgICAgICd1aV9jb25maXJtJyxcbiAgICAgICdib3NzX3dhcm4nLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBzZnggb2Ygc2Z4TGlzdCkge1xuICAgICAgdGhpcy5sb2FkLmF1ZGlvKHNmeCwgYGFzc2V0cy9hdWRpby8ke3NmeH0ud2F2YCk7XG4gICAgfVxuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFNldCBsaW5lYXIgbWlwbWFwIG9yIGNyaXNwIHBpeGVsIGZpbHRlcmluZyBjbGVhbmx5OyBQaGFzZXIgcGl4ZWxBcnQ6dHJ1ZSBoYW5kbGVzIE5FQVJFU1RcbiAgICByZWdpc3RlckFsbEFuaW1hdGlvbnModGhpcy5hbmltcyk7XG4gICAgYXVkaW9NYW5hZ2VyLmF0dGFjaCh0aGlzKTtcblxuICAgIGNvbnN0IGdvVGl0bGUgPSAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnN0YXJ0KCdUaXRsZVNjZW5lJyk7XG4gICAgfTtcblxuICAgIGlmICh0eXBlb2YgZG9jdW1lbnQgIT09ICd1bmRlZmluZWQnICYmIGRvY3VtZW50LmZvbnRzPy5yZWFkeSkge1xuICAgICAgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDYwMCkpLFxuICAgICAgXSkudGhlbihnb1RpdGxlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgZ29UaXRsZSgpO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IFdhdmVDb25maWcgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFdPUkxEX1dJRFRIID0gMzg0MDtcbmV4cG9ydCBjb25zdCBMT0dJQ0FMX0hFSUdIVCA9IDcyMDtcbmV4cG9ydCBjb25zdCBMQU5FX1lfTUlOID0gNDM1O1xuZXhwb3J0IGNvbnN0IExBTkVfWV9NQVggPSA2Njg7XG5leHBvcnQgY29uc3QgSElUX1pfVE9MRVJBTkNFID0gMzg7XG5cbmV4cG9ydCBjb25zdCBGT05UX1VJID0gJ1wiQ2hha3JhUGV0Y2hcIiwgXCJJUEFQR290aGljXCIsIFwiSGlyYWdpbm8gS2FrdSBHb3RoaWMgUHJvTlwiLCBcIll1IEdvdGhpY1wiLCBzYW5zLXNlcmlmJztcbmV4cG9ydCBjb25zdCBGT05UX1BJWEVMID0gJ1wiUHJlc3NTdGFydDJQXCIsIFwiSVBBUEdvdGhpY1wiLCBcIkhpcmFnaW5vIEtha3UgR290aGljIFByb05cIiwgXCJZdSBHb3RoaWNcIiwgc2Fucy1zZXJpZic7XG5cbmV4cG9ydCBjb25zdCBXQVZFUzogV2F2ZUNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6IDEsXG4gICAgem9uZU5hbWU6ICdcdTMwQThcdTMwRUFcdTMwQTIxXHVGRjFBXHUzMENEXHUzMEFBXHUzMEYzXHU4ODU3XHU4OUQyJyxcbiAgICB0cmlnZ2VyWDogMTYwLFxuICAgIGxvY2tNaW5YOiAwLFxuICAgIGxvY2tNYXhYOiAxMzIwLFxuICAgIGVuZW1pZXM6IFtcbiAgICAgIHsga2luZDogJ3B1bmsnLCBuYW1lOiAnXHUzMEQxXHUzMEYzXHUzMEFGXHU1MTc1XHUzMEZCXHUzMEIxXHUzMEYzXHUzMEI4Jywgb2Zmc2V0WDogODgwLCBncm91bmRZOiA1MjAsIG1heEhwOiA2NSB9LFxuICAgICAgeyBraW5kOiAncHVuaycsIG5hbWU6ICdcdTMwRDFcdTMwRjNcdTMwQUZcdTUxNzVcdTMwRkJcdTMwQkZcdTMwQUInLCBvZmZzZXRYOiAxMDIwLCBncm91bmRZOiA2MDUsIG1heEhwOiA2NSwgZGVsYXlNczogMjUwIH0sXG4gICAgICB7IGtpbmQ6ICdwdW5rJywgbmFtZTogJ1x1MzBEMVx1MzBGM1x1MzBBRlx1NTE3NVx1MzBGQlx1MzBFQVx1MzBFN1x1MzBBNicsIG9mZnNldFg6IDExMjAsIGdyb3VuZFk6IDQ4NSwgbWF4SHA6IDcwLCBkZWxheU1zOiA2NTAgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGtpbmQ6ICdjcmF0ZScsIHg6IDc0MCwgZ3JvdW5kWTogNDcwLCBkcm9wOiAncmFtZW4nIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIHpvbmVOYW1lOiAnXHUzMEE4XHUzMEVBXHUzMEEyMlx1RkYxQVx1OTZGQlx1ODEzM1x1MzBBMlx1MzBGQ1x1MzBCMVx1MzBGQ1x1MzBDOVx1ODg1NycsXG4gICAgdHJpZ2dlclg6IDEwNDAsXG4gICAgbG9ja01pblg6IDkwMCxcbiAgICBsb2NrTWF4WDogMjI0MCxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IGtpbmQ6ICdwdW5rJywgbmFtZTogJ1x1MzBEMVx1MzBGM1x1MzBBRlx1NTE3NVx1MzBGQlx1MzBDMFx1MzBBNFx1MzBCNCcsIG9mZnNldFg6IDE4NDAsIGdyb3VuZFk6IDUwMCwgbWF4SHA6IDc1IH0sXG4gICAgICB7IGtpbmQ6ICdwaXBlX3B1bmsnLCBuYW1lOiAnXHU5MjQ0XHUzMEQxXHUzMEE0XHUzMEQ3XHU1MTc1XHUzMEZCXHUzMEFDXHUzMEVEXHUzMEE2Jywgb2Zmc2V0WDogMTk4MCwgZ3JvdW5kWTogNTkwLCBtYXhIcDogOTUsIGRlbGF5TXM6IDIwMCB9LFxuICAgICAgeyBraW5kOiAncHVuaycsIG5hbWU6ICdcdTMwRDFcdTMwRjNcdTMwQUZcdTUxNzVcdTMwRkJcdTMwQjdcdTMwRjNcdTMwQjgnLCBvZmZzZXRYOiAyMDYwLCBncm91bmRZOiA0NzAsIG1heEhwOiA3NSwgZGVsYXlNczogNjUwIH0sXG4gICAgICB7IGtpbmQ6ICdwdW5rJywgbmFtZTogJ1x1MzBEMVx1MzBGM1x1MzBBRlx1NTE3NVx1MzBGQlx1MzBERVx1MzBCM1x1MzBDOCcsIG9mZnNldFg6IDEwODAsIGdyb3VuZFk6IDU4MCwgbWF4SHA6IDc1LCBkZWxheU1zOiAxMTAwIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBraW5kOiAnYmFycmVsJywgeDogMTU0MCwgZ3JvdW5kWTogNDY1LCBkcm9wOiAnYmF0b24nIH0sXG4gICAgICB7IGtpbmQ6ICdjcmF0ZScsIHg6IDE4OTAsIGdyb3VuZFk6IDYzNSwgZHJvcDogJ3JhbWVuJyB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMyxcbiAgICB6b25lTmFtZTogJ1x1MzBBOFx1MzBFQVx1MzBBMjNcdUZGMUFcdTMwQjVcdTMwQTRcdTMwRDBcdTMwRkNcdTg4Q0ZcdTkwMUFcdTMwOEEnLFxuICAgIHRyaWdnZXJYOiAxOTIwLFxuICAgIGxvY2tNaW5YOiAxNzgwLFxuICAgIGxvY2tNYXhYOiAzMTAwLFxuICAgIGVuZW1pZXM6IFtcbiAgICAgIHsga2luZDogJ3BpcGVfcHVuaycsIG5hbWU6ICdcdTkyNDRcdTMwRDFcdTMwQTRcdTMwRDdcdTUxNzVcdTMwRkJcdTMwQjZcdTMwQzNcdTMwQUYnLCBvZmZzZXRYOiAyNzQwLCBncm91bmRZOiA0ODUsIG1heEhwOiAxMDAgfSxcbiAgICAgIHsga2luZDogJ3B1bmsnLCBuYW1lOiAnXHUzMEQxXHUzMEYzXHUzMEFGXHU1MTc1XHUzMEZCXHUzMENGXHUzMEU0XHUzMEM4Jywgb2Zmc2V0WDogMjgyMCwgZ3JvdW5kWTogNjE1LCBtYXhIcDogODUsIGRlbGF5TXM6IDIwMCB9LFxuICAgICAgeyBraW5kOiAncGlwZV9wdW5rJywgbmFtZTogJ1x1OTI0NFx1MzBEMVx1MzBBNFx1MzBEN1x1NTE3NVx1MzBGQlx1MzBFQVx1MzBFNVx1MzBBNlx1MzBCOCcsIG9mZnNldFg6IDI5MjAsIGdyb3VuZFk6IDU1MCwgbWF4SHA6IDEwNSwgZGVsYXlNczogNzAwIH0sXG4gICAgICB7IGtpbmQ6ICdwdW5rJywgbmFtZTogJ1x1MzBEMVx1MzBGM1x1MzBBRlx1NTE3NVx1MzBGQlx1MzBCRFx1MzBBNlx1MzBCRicsIG9mZnNldFg6IDE5MjAsIGdyb3VuZFk6IDUyMCwgbWF4SHA6IDg1LCBkZWxheU1zOiAxMjAwIH0sXG4gICAgICB7IGtpbmQ6ICdwdW5rJywgbmFtZTogJ1x1MzBEMVx1MzBGM1x1MzBBRlx1NTE3NVx1MzBGQlx1MzBFNlx1MzBBNlx1MzBBRCcsIG9mZnNldFg6IDI5NTAsIGdyb3VuZFk6IDQ2MCwgbWF4SHA6IDg1LCBkZWxheU1zOiAxNjAwIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBraW5kOiAnY3JhdGUnLCB4OiAyMzgwLCBncm91bmRZOiA0NjUsIGRyb3A6ICdyYW1lbicgfSxcbiAgICAgIHsga2luZDogJ2JhcnJlbCcsIHg6IDI2ODAsIGdyb3VuZFk6IDYzNSwgZHJvcDogJ3BpcGUnIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiA0LFxuICAgIHpvbmVOYW1lOiAnXHUzMEE4XHUzMEVBXHUzMEEyNFx1RkYxQVx1OTI0NFx1NzI1OVx1NTZFM1x1MzBBMlx1MzBCOFx1MzBDOFx1NTI0RCcsXG4gICAgdHJpZ2dlclg6IDI2NjAsXG4gICAgbG9ja01pblg6IDI1NjAsXG4gICAgbG9ja01heFg6IFdPUkxEX1dJRFRILFxuICAgIGlzQm9zc1dhdmU6IHRydWUsXG4gICAgZW5lbWllczogW1xuICAgICAgeyBraW5kOiAncHVuaycsIG5hbWU6ICdcdTg5QUFcdTg4NUJcdTk2OEFcdTMwRkJcdTMwQTJcdTMwQURcdTMwRTknLCBvZmZzZXRYOiAzNDgwLCBncm91bmRZOiA0NzUsIG1heEhwOiA3NSwgZGVsYXlNczogNDAwIH0sXG4gICAgICB7IGtpbmQ6ICdwdW5rJywgbmFtZTogJ1x1ODlBQVx1ODg1Qlx1OTY4QVx1MzBGQlx1MzBDOFx1MzBBQVx1MzBFQicsIG9mZnNldFg6IDM1MDAsIGdyb3VuZFk6IDYyNSwgbWF4SHA6IDc1LCBkZWxheU1zOiA2MDAgfSxcbiAgICAgIHsga2luZDogJ2Jvc3MnLCBuYW1lOiAnXHU2QjY2XHU5MDUzXHU1QkI2XHUzMEZCXHUzMEFCXHUzMEIyXHUzMEVEXHUzMEE2Jywgb2Zmc2V0WDogMzU2MCwgZ3JvdW5kWTogNTUwLCBtYXhIcDogMzIwLCBkZWxheU1zOiAxNTAgfSxcbiAgICBdLFxuICAgIHByb3BzOiBbXG4gICAgICB7IGtpbmQ6ICdjcmF0ZScsIHg6IDMwMjAsIGdyb3VuZFk6IDQ2MCwgZHJvcDogJ3JhbWVuJyB9LFxuICAgICAgeyBraW5kOiAnYmFycmVsJywgeDogMzI4MCwgZ3JvdW5kWTogNjQwLCBkcm9wOiAnYmF0b24nIH0sXG4gICAgXSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuXG5leHBvcnQgY29uc3QgVEVYVFVSRV9TQ0FMRTogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHtcbiAgaGVyb19pZGxlOiAwLjc4LFxuICBoZXJvX3dhbGs6IDAuODIsXG4gIGhlcm9fY29tYm86IDAuODEsXG4gIGhlcm9fanVtcDogMC43OTMsXG4gIGhlcm9fcGlwZTogMC43OCxcbiAgaGVyb19waXBlX3N3aW5nOiAwLjc4LFxuICBoZXJvX2h1cnQ6IDAuNzgsXG4gIGhlcm9fZ3JhYjogMC43OCxcblxuICBwdW5rX2lkbGU6IDAuODAsXG4gIHB1bmtfd2FsazogMC44NDgsXG4gIHB1bmtfYXR0YWNrOiAwLjgzNyxcbiAgcHVua19odXJ0OiAwLjg0OCxcblxuICBwdW5rX3BpcGVfaWRsZTogMC44MCxcbiAgcHVua19waXBlX3dhbGs6IDAuNjE0LFxuICBwdW5rX3BpcGVfYXR0YWNrOiAwLjY5OSxcblxuICBib3NzX2lkbGU6IDAuODAsXG4gIGJvc3Nfd2FsazogMC44NTcsXG4gIGJvc3NfY29tYm86IDAuODQxLFxuICBib3NzX2NvdW50ZXI6IDAuODAsXG5cbiAgbWlrYTogMC43NCxcbiAgY3JhdGU6IDAuNDQsXG4gIGJhcnJlbDogMC40OCxcbiAgd2VhcG9uX3BpcGU6IDAuMjUsXG4gIHdlYXBvbl9iYXRvbjogMC4yNixcbiAgZm9vZF9yYW1lbjogMC4yNSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBhcHBseVRleHR1cmVBbmRTY2FsZShcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlLFxuICB0ZXh0dXJlS2V5OiBzdHJpbmcsXG4gIGZyYW1lPzogbnVtYmVyXG4pOiB2b2lkIHtcbiAgaWYgKHNwcml0ZS50ZXh0dXJlLmtleSAhPT0gdGV4dHVyZUtleSkge1xuICAgIHNwcml0ZS5zZXRUZXh0dXJlKHRleHR1cmVLZXksIGZyYW1lKTtcbiAgfSBlbHNlIGlmIChmcmFtZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgc3ByaXRlLnNldEZyYW1lKGZyYW1lKTtcbiAgfVxuICBjb25zdCBzID0gVEVYVFVSRV9TQ0FMRVt0ZXh0dXJlS2V5XSA/PyAwLjc4O1xuICBzcHJpdGUuc2V0U2NhbGUocyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwbGF5U2NhbGVkQW5pbShcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlLFxuICBhbmltS2V5OiBzdHJpbmcsXG4gIHRleHR1cmVLZXk6IHN0cmluZyxcbiAgaWdub3JlSWZQbGF5aW5nID0gdHJ1ZVxuKTogdm9pZCB7XG4gIGlmIChpZ25vcmVJZlBsYXlpbmcgJiYgc3ByaXRlLmFuaW1zLmlzUGxheWluZyAmJiBzcHJpdGUuYW5pbXMuY3VycmVudEFuaW0/LmtleSA9PT0gYW5pbUtleSkge1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBzID0gVEVYVFVSRV9TQ0FMRVt0ZXh0dXJlS2V5XSA/PyAwLjc4O1xuICBzcHJpdGUuc2V0U2NhbGUocyk7XG4gIHNwcml0ZS5wbGF5KGFuaW1LZXksIGlnbm9yZUlmUGxheWluZyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckFsbEFuaW1hdGlvbnMoYW5pbXM6IFBoYXNlci5BbmltYXRpb25zLkFuaW1hdGlvbk1hbmFnZXIpOiB2b2lkIHtcbiAgY29uc3QgbWsgPSAoXG4gICAga2V5OiBzdHJpbmcsXG4gICAgdGV4OiBzdHJpbmcsXG4gICAgZnJhbWVzOiBudW1iZXJbXSxcbiAgICBmcmFtZVJhdGU6IG51bWJlcixcbiAgICByZXBlYXQ6IG51bWJlclxuICApID0+IHtcbiAgICBpZiAoYW5pbXMuZXhpc3RzKGtleSkpIHJldHVybjtcbiAgICBhbmltcy5jcmVhdGUoe1xuICAgICAga2V5LFxuICAgICAgZnJhbWVzOiBhbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycyh0ZXgsIHsgZnJhbWVzIH0pLFxuICAgICAgZnJhbWVSYXRlLFxuICAgICAgcmVwZWF0LFxuICAgIH0pO1xuICB9O1xuXG4gIC8vIEhlcm8gYW5pbWF0aW9uc1xuICBtaygnaGVyb193YWxrX2FuaW0nLCAnaGVyb193YWxrJywgWzAsIDEsIDIsIDMsIDQsIDUsIDYsIDcsIDgsIDksIDEwLCAxMV0sIDEzLCAtMSk7XG4gIG1rKCdoZXJvX2phYl9hbmltJywgJ2hlcm9fY29tYm8nLCBbMiwgMywgNCwgNV0sIDE2LCAwKTtcbiAgbWsoJ2hlcm9fY3Jvc3NfYW5pbScsICdoZXJvX2NvbWJvJywgWzYsIDcsIDgsIDksIDEwXSwgMTYsIDApO1xuICBtaygnaGVyb19raWNrX2FuaW0nLCAnaGVyb19jb21ibycsIFsxMiwgMTMsIDE1LCAxNiwgMTcsIDE5LCAyMF0sIDE1LCAwKTtcbiAgbWsoJ2hlcm9fanVtcF91cF9hbmltJywgJ2hlcm9fanVtcCcsIFsyLCA1LCA2LCA4LCAxMF0sIDEyLCAwKTtcbiAgbWsoJ2hlcm9fanVtcF9raWNrX2FuaW0nLCAnaGVyb19qdW1wJywgWzExLCAxMiwgMTMsIDE0LCAxNiwgMTddLCAxNSwgMCk7XG4gIG1rKCdoZXJvX3BpcGVfc3dpbmdfYW5pbScsICdoZXJvX3BpcGVfc3dpbmcnLCBbNSwgNiwgNywgOCwgOSwgMTAsIDEyXSwgMTYsIDApO1xuXG4gIC8vIFB1bmsgYW5pbWF0aW9uc1xuICBtaygncHVua193YWxrX2FuaW0nLCAncHVua193YWxrJywgWzAsIDEsIDIsIDMsIDQsIDUsIDYsIDcsIDgsIDksIDEwLCAxMV0sIDExLCAtMSk7XG4gIG1rKCdwdW5rX2F0dGFja19hbmltJywgJ3B1bmtfYXR0YWNrJywgWzEwLCAxMSwgMTIsIDE0LCAxNSwgMTYsIDIxLCAyMl0sIDE0LCAwKTtcbiAgbWsoJ3B1bmtfaHVydF9hbmltJywgJ3B1bmtfaHVydCcsIFs0LCA1LCA2XSwgMTIsIDApO1xuICBtaygncHVua19rbm9ja2Rvd25fYW5pbScsICdwdW5rX2h1cnQnLCBbOCwgOSwgMTAsIDExLCAxMiwgMTQsIDE1XSwgMTQsIDApO1xuICBtaygncHVua19nZXR1cF9hbmltJywgJ3B1bmtfaHVydCcsIFsyMCwgMjEsIDIyLCAyNCwgMjYsIDI3XSwgMTIsIDApO1xuXG4gIC8vIFBpcGUgUHVuayBhbmltYXRpb25zXG4gIG1rKCdwdW5rX3BpcGVfd2Fsa19hbmltJywgJ3B1bmtfcGlwZV93YWxrJywgWzAsIDEsIDIsIDMsIDQsIDUsIDYsIDcsIDgsIDksIDEwLCAxMSwgMTIsIDEzXSwgMTEsIC0xKTtcbiAgbWsoJ3B1bmtfcGlwZV9hdHRhY2tfYW5pbScsICdwdW5rX3BpcGVfYXR0YWNrJywgWzAsIDEsIDIsIDNdLCAxMCwgMCk7XG5cbiAgLy8gQm9zcyBhbmltYXRpb25zXG4gIG1rKCdib3NzX3dhbGtfYW5pbScsICdib3NzX3dhbGsnLCBbMCwgMSwgMiwgMywgNCwgNSwgNiwgNSwgNCwgMywgMiwgMV0sIDEyLCAtMSk7XG4gIG1rKCdib3NzX3BhbG1fYW5pbScsICdib3NzX2NvbWJvJywgWzIsIDMsIDQsIDUsIDYsIDgsIDldLCAxNiwgMCk7XG4gIG1rKCdib3NzX2tpY2tfYW5pbScsICdib3NzX2NvbWJvJywgWzExLCAxMiwgMTMsIDE0LCAxNSwgMTYsIDE4LCAyMCwgMjNdLCAxNiwgMCk7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdoaXRfbGlnaHQnXG4gIHwgJ2hpdF9oZWF2eSdcbiAgfCAnaGl0X3BpcGUnXG4gIHwgJ3N3aW5nJ1xuICB8ICdqdW1wJ1xuICB8ICdwaWNrdXAnXG4gIHwgJ2NyYXRlX2JyZWFrJ1xuICB8ICdrbydcbiAgfCAnc3BlY2lhbCdcbiAgfCAnZ29fY2hpbWUnXG4gIHwgJ3VpX2NvbmZpcm0nXG4gIHwgJ2Jvc3Nfd2Fybic7XG5cbmNsYXNzIEF1ZGlvTWFuYWdlciB7XG4gIHByaXZhdGUgc291bmRNZ3I6IFBoYXNlci5Tb3VuZC5CYXNlU291bmRNYW5hZ2VyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmdtOiBQaGFzZXIuU291bmQuQmFzZVNvdW5kIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbXV0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB1bmxvY2tlZCA9IGZhbHNlO1xuXG4gIGF0dGFjaChzY2VuZTogUGhhc2VyLlNjZW5lKTogdm9pZCB7XG4gICAgdGhpcy5zb3VuZE1nciA9IHNjZW5lLnNvdW5kO1xuICAgIHRoaXMuc291bmRNZ3IubXV0ZSA9IHRoaXMubXV0ZWQ7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc291bmRNZ3IpIHJldHVybjtcbiAgICBjb25zdCBjdHggPSAodGhpcy5zb3VuZE1nciBhcyBQaGFzZXIuU291bmQuV2ViQXVkaW9Tb3VuZE1hbmFnZXIpLmNvbnRleHQ7XG4gICAgaWYgKGN0eCAmJiBjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBjdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcbiAgICBpZiAoIXRoaXMuYmdtICYmIHRoaXMuc291bmRNZ3IuZ2FtZS5jYWNoZS5hdWRpby5leGlzdHMoJ2JnbV9zdHJlZXQnKSkge1xuICAgICAgdGhpcy5iZ20gPSB0aGlzLnNvdW5kTWdyLmFkZCgnYmdtX3N0cmVldCcsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjQyIH0pO1xuICAgICAgdGhpcy5iZ20ucGxheSgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5iZ20gJiYgIXRoaXMuYmdtLmlzUGxheWluZykge1xuICAgICAgdGhpcy5iZ20ucGxheSgpO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNjUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc291bmRNZ3IgfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkge1xuICAgICAgY29uc3QgY3R4ID0gKHRoaXMuc291bmRNZ3IgYXMgUGhhc2VyLlNvdW5kLldlYkF1ZGlvU291bmRNYW5hZ2VyKS5jb250ZXh0O1xuICAgICAgaWYgKGN0eCAmJiBjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIGN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLnNvdW5kTWdyLmdhbWUuY2FjaGUuYXVkaW8uZXhpc3RzKGtleSkpIHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheShrZXksIHsgdm9sdW1lIH0pO1xuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tdXRlZCA9ICF0aGlzLm11dGVkO1xuICAgIGlmICh0aGlzLnNvdW5kTWdyKSB7XG4gICAgICB0aGlzLnNvdW5kTWdyLm11dGUgPSB0aGlzLm11dGVkO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBzdG9wQmdtKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJnbSAmJiB0aGlzLmJnbS5pc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMuYmdtLnN0b3AoKTtcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGF1ZGlvTWFuYWdlciA9IG5ldyBBdWRpb01hbmFnZXIoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBGT05UX1BJWEVMLCBGT05UX1VJIH0gZnJvbSAnLi4vbGV2ZWxzJztcbmltcG9ydCB7IGFwcGx5VGV4dHVyZUFuZFNjYWxlLCBwbGF5U2NhbGVkQW5pbSB9IGZyb20gJy4uL3Nwcml0ZXMnO1xuaW1wb3J0IHsgYXVkaW9NYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgbG9hZEhpZ2hTY29yZSwgcG9sbEhhcmR3YXJlR2FtZXBhZCwgc2V0VG91Y2hHYW1lcGFkRm9yR2FtZXBsYXkgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5cbmV4cG9ydCBjbGFzcyBUaXRsZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBiZ1RpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBoZXJvUHJldmlldyE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgcHVua1ByZXZpZXchOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIGJvc3NQcmV2aWV3ITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSB1aUNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgaGlnaFNjb3JlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN0YXJ0QnRuQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHN0YXJ0QnRuVHh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc3RhcnRpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBoaWdoU2NvcmUgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdUaXRsZVNjZW5lJyk7XG4gIH1cblxuICBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRpbmcgPSBmYWxzZTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBhdWRpb01hbmFnZXIuYXR0YWNoKHRoaXMpO1xuICAgIHNldFRvdWNoR2FtZXBhZEZvckdhbWVwbGF5KGZhbHNlKTtcblxuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoIHx8IDEyODA7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0IHx8IDcyMDtcblxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignIzA3MDYxMicpO1xuXG4gICAgLy8gTGl2ZSBzY3JvbGxpbmcgc3RyZWV0IGJhY2tkcm9wXG4gICAgdGhpcy5iZ1RpbGUgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIDIwNDgsIDEwMjQsICdiZ19zdHJlZXQnKS5zZXRPcmlnaW4oMCwgMCk7XG5cbiAgICAvLyBTdWJ0bGUgZGFyayBncmFkaWVudCBzY3JpbSBmb3IgY3Jpc3AgYXJjYWRlIHRpdGxlIHJlYWRhYmlsaXR5XG4gICAgY29uc3Qgc2NyaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgNDAwMCwgMzAwMCwgMHgwNjA1MTQsIDAuNTIpLnNldE9yaWdpbigwLjUpO1xuXG4gICAgLy8gTGl2ZSBmaWdodGVyIHNob3djYXNlIG9uIHRoZSBzdHJlZXRcbiAgICB0aGlzLmhlcm9QcmV2aWV3ID0gdGhpcy5hZGQuc3ByaXRlKHcgKiAwLjI1LCBoICogMC44NiwgJ2hlcm9fd2FsaycpLnNldE9yaWdpbigwLjUsIDEpO1xuICAgIHBsYXlTY2FsZWRBbmltKHRoaXMuaGVyb1ByZXZpZXcsICdoZXJvX3dhbGtfYW5pbScsICdoZXJvX3dhbGsnKTtcblxuICAgIHRoaXMucHVua1ByZXZpZXcgPSB0aGlzLmFkZC5zcHJpdGUodyAqIDAuNjgsIGggKiAwLjg2LCAncHVua193YWxrJykuc2V0T3JpZ2luKDAuNSwgMSkuc2V0RmxpcFgodHJ1ZSk7XG4gICAgcGxheVNjYWxlZEFuaW0odGhpcy5wdW5rUHJldmlldywgJ3B1bmtfd2Fsa19hbmltJywgJ3B1bmtfd2FsaycpO1xuXG4gICAgdGhpcy5ib3NzUHJldmlldyA9IHRoaXMuYWRkLnNwcml0ZSh3ICogMC44MiwgaCAqIDAuODgsICdib3NzX2lkbGUnKS5zZXRPcmlnaW4oMC41LCAxKS5zZXRGbGlwWCh0cnVlKTtcbiAgICBhcHBseVRleHR1cmVBbmRTY2FsZSh0aGlzLmJvc3NQcmV2aWV3LCAnYm9zc19pZGxlJyk7XG5cbiAgICB0aGlzLnVpQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIHRoaXMudWlDb250YWluZXIuYWRkKHNjcmltKTtcblxuICAgIC8vIEJ1aWxkIGNlbnRlcmVkIHRpdGxlIGxheW91dCBlbGVtZW50c1xuICAgIGNvbnN0IHN1YlRhZyA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnXHUyMDE1IFx1OTZGQlx1ODEzM1x1ODg1N1x1NTk2QVx1OTA4NFx1MzBBMlx1MzBBRlx1MzBCN1x1MzBFN1x1MzBGMyBcdTIwMTUnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmNTJkOScsXG4gICAgICAgIHN0cm9rZTogJyMwOTA3MTgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgbWFpblRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTMwQ0RcdTMwQUFcdTMwRjNcdTMwRkJcdTMwQjlcdTMwQzhcdTMwRUFcdTMwRkNcdTMwQzhcXG5cdTMwRDZcdTMwRURcdTMwQTZcdTMwRTlcdTMwRkMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICAgIGZvbnRTaXplOiAnNDZweCcsXG4gICAgICAgIGNvbG9yOiAnIzM4ZjhmZicsXG4gICAgICAgIHN0cm9rZTogJyMwOTA3MTgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDksXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgbGluZVNwYWNpbmc6IDYsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIG1haW5UaXRsZS5zZXRTaGFkb3coMCwgNCwgJyNmZjJhYjgnLCAwLCB0cnVlLCB0cnVlKTtcblxuICAgIGNvbnN0IHN0b3J5UGxhdGUgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCA1NjAsIDU4LCAweDBjMGIyMiwgMC44NClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweDM4ZjhmZiwgMC42NSk7XG4gICAgY29uc3Qgc3RvcnlUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1MzA1NVx1MzA4OVx1MzA4Rlx1MzA4Q1x1MzA1Rlx1NEVGMlx1OTU5M1x1MzBERlx1MzBBQlx1MzA5Mlx1NjU1MVx1MzA0NFx1NTFGQVx1MzA1Qlx1RkYwMVx1ODg1N1x1MzA2RVx1NjBBQVx1NTE1QVx1MzAwQ1x1OTI0NFx1NzI1OVx1NTZFM1x1MzAwRFx1MzA5Mlx1NjQ4M1x1NzgzNFx1MzA1Qlx1MzA4OFx1RkYwMScsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9VSSxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgY29sb3I6ICcjZThmNmZmJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuaGlnaFNjb3JlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnXHU2NzAwXHU5QUQ4XHUzMEI5XHUzMEIzXHUzMEEyOiAwMDAwMDAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfUElYRUwsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDg0ZCcsXG4gICAgICAgIHN0cm9rZTogJyMwOTA3MTgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgLy8gU3RhcnQgQ1RBIGJ1dHRvblxuICAgIHRoaXMuc3RhcnRCdG5CZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDI2MCwgNTYsIDB4MGYxYTM2LCAwLjk2KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4MzhmOGZmKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIHRoaXMuc3RhcnRCdG5UeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1MzBCMlx1MzBGQ1x1MzBFMFx1OTU4Qlx1NTlDQicsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9VSSxcbiAgICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzA4MTAyNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuQmcub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy5zdGFydEJ0bkJnLnNldEZpbGxTdHlsZSgweDFiMzI2MCwgMSk7XG4gICAgICB0aGlzLnN0YXJ0QnRuQmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZjUyZDkpO1xuICAgICAgdGhpcy5zdGFydEJ0blR4dC5zZXRDb2xvcignIzM4ZjhmZicpO1xuICAgIH0pO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMuc3RhcnRCdG5CZy5zZXRGaWxsU3R5bGUoMHgwZjFhMzYsIDAuOTYpO1xuICAgICAgdGhpcy5zdGFydEJ0bkJnLnNldFN0cm9rZVN0eWxlKDMsIDB4MzhmOGZmKTtcbiAgICAgIHRoaXMuc3RhcnRCdG5UeHQuc2V0Q29sb3IoJyNmZmZmZmYnKTtcbiAgICB9KTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5sYXVuY2hHYW1lKCkpO1xuXG4gICAgLy8gQ29udHJvbHMgcGxhdGVcbiAgICBjb25zdCBjdHJsUGxhdGUgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCA2MjAsIDY0LCAweDBhMDkxYywgMC44NilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweGZmNTJkOSwgMC42NSk7XG4gICAgY29uc3QgY3RybFR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChcbiAgICAgICAgMCxcbiAgICAgICAgMCxcbiAgICAgICAgJ1x1NzlGQlx1NTJENTogXHU3N0UyXHU1MzcwIC8gV0FTRFx1MzAwMFx1NjUzQlx1NjQ4M1x1MzBGQlx1NjJGRVx1MzA0NjogSiAvIFpcdTMwMDBcdTMwQjhcdTMwRTNcdTMwRjNcdTMwRDc6IEsgLyBYIC8gU3BhY2VcXG5cdTVGQzVcdTZCQkFcdTYyODAoXHU1NkRFXHU4RUUyXHU4RTc0XHUzMDhBKTogTCAvIEMgLyBTaGlmdFx1MzAwMFx1OEZEMVx1NjNBNVx1MzA2N1x1NjNCNFx1MzA3Rlx1RkYwNlx1NjI5NVx1MzA1Mlx1NTNFRlx1ODBGRFx1RkYwMScsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgY29sb3I6ICcjYmZlOGZmJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgbGluZVNwYWNpbmc6IDYsXG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMudWlDb250YWluZXIuYWRkKFtcbiAgICAgIHN1YlRhZyxcbiAgICAgIG1haW5UaXRsZSxcbiAgICAgIHN0b3J5UGxhdGUsXG4gICAgICBzdG9yeVR4dCxcbiAgICAgIHRoaXMuaGlnaFNjb3JlVGV4dCxcbiAgICAgIHRoaXMuc3RhcnRCdG5CZyxcbiAgICAgIHRoaXMuc3RhcnRCdG5UeHQsXG4gICAgICBjdHJsUGxhdGUsXG4gICAgICBjdHJsVHh0LFxuICAgIF0pO1xuXG4gICAgY29uc3QgbGF5b3V0ID0gKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBiZ1NjYWxlID0gTWF0aC5tYXgoaGVpZ2h0IC8gMTAyNCwgd2lkdGggLyAyMDQ4KTtcbiAgICAgIHRoaXMuYmdUaWxlLnNldFNjYWxlKGJnU2NhbGUpO1xuICAgICAgdGhpcy5iZ1RpbGUud2lkdGggPSBNYXRoLmNlaWwod2lkdGggLyBiZ1NjYWxlKSArIDY0O1xuICAgICAgdGhpcy5iZ1RpbGUuaGVpZ2h0ID0gMTAyNDtcbiAgICAgIHRoaXMuYmdUaWxlLnkgPSBoZWlnaHQgLSAxMDI0ICogYmdTY2FsZTtcblxuICAgICAgc2NyaW0uc2V0UG9zaXRpb24od2lkdGggLyAyLCBoZWlnaHQgLyAyKTtcblxuICAgICAgY29uc3Qgc2hvcnRTY3JlZW4gPSBoZWlnaHQgPCA1MjA7XG4gICAgICBjb25zdCBjb21wYWN0ID0gd2lkdGggPCA3MjAgfHwgc2hvcnRTY3JlZW47XG4gICAgICBjb25zdCBjaGFyRmFjdG9yID0gY29tcGFjdCA/IDAuNTIgOiBNYXRoLm1pbigxLCBoZWlnaHQgLyA3MjApO1xuXG4gICAgICBjb25zdCBncm91bmRMaW5lID0gaGVpZ2h0ICogMC45MjtcbiAgICAgIHRoaXMuaGVyb1ByZXZpZXcuc2V0UG9zaXRpb24od2lkdGggKiAwLjE2LCBncm91bmRMaW5lKTtcbiAgICAgIHRoaXMuaGVyb1ByZXZpZXcuc2V0U2NhbGUoMC44MiAqIGNoYXJGYWN0b3IpO1xuICAgICAgdGhpcy5wdW5rUHJldmlldy5zZXRQb3NpdGlvbih3aWR0aCAqIDAuNzQsIGdyb3VuZExpbmUpO1xuICAgICAgdGhpcy5wdW5rUHJldmlldy5zZXRTY2FsZSgwLjg0OCAqIGNoYXJGYWN0b3IpO1xuICAgICAgdGhpcy5ib3NzUHJldmlldy5zZXRQb3NpdGlvbih3aWR0aCAqIDAuODgsIGdyb3VuZExpbmUpO1xuICAgICAgdGhpcy5ib3NzUHJldmlldy5zZXRTY2FsZSgwLjgwICogY2hhckZhY3Rvcik7XG5cbiAgICAgIGNvbnN0IGN4ID0gd2lkdGggLyAyO1xuICAgICAgc3ViVGFnLnNldFBvc2l0aW9uKGN4LCBoZWlnaHQgKiAoc2hvcnRTY3JlZW4gPyAwLjA4IDogMC4xMikpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTNweCcgOiAnMThweCcpO1xuICAgICAgbWFpblRpdGxlLnNldFBvc2l0aW9uKGN4LCBoZWlnaHQgKiAoc2hvcnRTY3JlZW4gPyAwLjIxIDogMC4yNSkpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMjZweCcgOiAnNDZweCcpO1xuXG4gICAgICBjb25zdCBtYXhCb3hXID0gTWF0aC5taW4oNjIwLCB3aWR0aCAtIDMyKTtcbiAgICAgIHN0b3J5UGxhdGUuc2V0UG9zaXRpb24oY3gsIGhlaWdodCAqIChzaG9ydFNjcmVlbiA/IDAuMzcgOiAwLjQxKSkuc2V0U2l6ZShtYXhCb3hXLCBzaG9ydFNjcmVlbiA/IDM2IDogY29tcGFjdCA/IDQ4IDogNTQpO1xuICAgICAgc3RvcnlUeHRcbiAgICAgICAgLnNldFBvc2l0aW9uKGN4LCBoZWlnaHQgKiAoc2hvcnRTY3JlZW4gPyAwLjM3IDogMC40MSkpXG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEycHgnIDogJzE1cHgnKVxuICAgICAgICAuc2V0V29yZFdyYXBXaWR0aChtYXhCb3hXIC0gMjQpO1xuXG4gICAgICB0aGlzLmhpZ2hTY29yZVRleHQuc2V0UG9zaXRpb24oY3gsIGhlaWdodCAqIChzaG9ydFNjcmVlbiA/IDAuNDcgOiAwLjUwKSkuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxMHB4JyA6ICcxM3B4Jyk7XG5cbiAgICAgIHRoaXMuc3RhcnRCdG5CZy5zZXRQb3NpdGlvbihjeCwgaGVpZ2h0ICogKHNob3J0U2NyZWVuID8gMC41OSA6IDAuNjEpKS5zZXRTaXplKGNvbXBhY3QgPyAyMTAgOiAyNjAsIHNob3J0U2NyZWVuID8gNDQgOiBjb21wYWN0ID8gNDggOiA1Nik7XG4gICAgICB0aGlzLnN0YXJ0QnRuVHh0LnNldFBvc2l0aW9uKGN4LCBoZWlnaHQgKiAoc2hvcnRTY3JlZW4gPyAwLjU5IDogMC42MSkpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTlweCcgOiAnMjRweCcpO1xuXG4gICAgICBjdHJsUGxhdGUuc2V0UG9zaXRpb24oY3gsIGhlaWdodCAqIChzaG9ydFNjcmVlbiA/IDAuODEgOiAwLjc2KSkuc2V0U2l6ZShtYXhCb3hXLCBzaG9ydFNjcmVlbiA/IDUyIDogY29tcGFjdCA/IDY4IDogNjQpO1xuICAgICAgY3RybFR4dFxuICAgICAgICAuc2V0UG9zaXRpb24oY3gsIGhlaWdodCAqIChzaG9ydFNjcmVlbiA/IDAuODEgOiAwLjc2KSlcbiAgICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTFweCcgOiAnMTRweCcpXG4gICAgICAgIC5zZXRXb3JkV3JhcFdpZHRoKG1heEJveFcgLSAyMCk7XG4gICAgfTtcblxuICAgIGxheW91dCh3LCBoKTtcblxuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuc2NlbmUuaXNBY3RpdmUoJ1RpdGxlU2NlbmUnKSkgcmV0dXJuO1xuICAgICAgbGF5b3V0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHN0YXJ0XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24nLCAoZXY6IEtleWJvYXJkRXZlbnQpID0+IHtcbiAgICAgIGlmIChbJ0VudGVyJywgJ1NwYWNlJywgJ0tleUonLCAnS2V5WiddLmluY2x1ZGVzKGV2LmNvZGUpKSB7XG4gICAgICAgIHRoaXMubGF1bmNoR2FtZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUHVsc2luZyBDVEEgYm9yZGVyXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuc3RhcnRCdG5CZyxcbiAgICAgIHNjYWxlWDogMS4wMyxcbiAgICAgIHNjYWxlWTogMS4wMyxcbiAgICAgIGR1cmF0aW9uOiA2NTAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICAvLyBFeHBvc2UgaGFuZGxlIG9uIHRpdGxlIHNjcmVlbiBhcyB3ZWxsXG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICAgIHNjb3JlOiAwLFxuICAgICAgICBoaWdoU2NvcmU6IHRoaXMuaGlnaFNjb3JlLFxuICAgICAgICBsaXZlczogMyxcbiAgICAgICAgd2F2ZTogMCxcbiAgICAgICAgZW5lbWllc1JlbWFpbmluZzogMCxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgeDogMCxcbiAgICAgICAgICBncm91bmRZOiA1NDAsXG4gICAgICAgICAganVtcFk6IDAsXG4gICAgICAgICAgaHA6IDEwMCxcbiAgICAgICAgICBtYXhIcDogMTAwLFxuICAgICAgICAgIHdlYXBvbjogJ25vbmUnLFxuICAgICAgICAgIGFjdGlvbjogJ2lkbGUnLFxuICAgICAgICAgIGNvbWJvOiAwLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHNpbTogKCkgPT4ge30sXG4gICAgICBwYXVzZTogKCkgPT4ge30sXG4gICAgICByZXN1bWU6ICgpID0+IHt9LFxuICAgICAgc3RhcnRHYW1lOiAoKSA9PiB0aGlzLmxhdW5jaEdhbWUoKSxcbiAgICB9O1xuXG4gICAgbG9hZEhpZ2hTY29yZSgpLnRoZW4oKGhzKSA9PiB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IGhzO1xuICAgICAgaWYgKHRoaXMuaGlnaFNjb3JlVGV4dCAmJiB0aGlzLmhpZ2hTY29yZVRleHQuYWN0aXZlKSB7XG4gICAgICAgIHRoaXMuaGlnaFNjb3JlVGV4dC5zZXRUZXh0KGBcdTY3MDBcdTlBRDhcdTMwQjlcdTMwQjNcdTMwQTI6ICR7U3RyaW5nKGhzKS5wYWRTdGFydCg2LCAnMCcpfWApO1xuICAgICAgfVxuICAgICAgaWYgKHdpbmRvdy5nYW1lPy5zdGF0ZSkge1xuICAgICAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5oaWdoU2NvcmUgPSBocztcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuYmdUaWxlLnRpbGVQb3NpdGlvblggKz0gNjggKiBkdDtcblxuICAgIGNvbnN0IHBhZCA9IHBvbGxIYXJkd2FyZUdhbWVwYWQoKTtcbiAgICBpZiAocGFkLnN0YXJ0IHx8IHBhZC5hdHRhY2sgfHwgcGFkLmp1bXApIHtcbiAgICAgIHRoaXMubGF1bmNoR2FtZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbGF1bmNoR2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGFydGluZykgcmV0dXJuO1xuICAgIHRoaXMuc3RhcnRpbmcgPSB0cnVlO1xuICAgIGF1ZGlvTWFuYWdlci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCd1aV9jb25maXJtJywgMC43KTtcbiAgICB0aGlzLnNjZW5lLnN0YXJ0KCdHYW1lU2NlbmUnLCB7IGhpZ2hTY29yZTogdGhpcy5oaWdoU2NvcmUgfSk7XG4gIH1cbn1cbiIsICJjb25zdCBtZW1vcnlTdG9yZSA9IG5ldyBNYXA8c3RyaW5nLCB1bmtub3duPigpO1xuXG5jb25zdCBISUdIX1NDT1JFX0tFWSA9ICduZW9uX2JyYXdsZXJfaGlnaF9zY29yZSc7XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbEZhbGxiYWNrPFQ+KGtleTogc3RyaW5nLCBmYWxsYmFjazogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgIT09IG51bGwpIHtcbiAgICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgZm9yYmlkcyBsb2NhbFN0b3JhZ2VcbiAgfVxuICBpZiAobWVtb3J5U3RvcmUuaGFzKGtleSkpIHtcbiAgICByZXR1cm4gbWVtb3J5U3RvcmUuZ2V0KGtleSkgYXMgVDtcbiAgfVxuICByZXR1cm4gZmFsbGJhY2s7XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxGYWxsYmFjazxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiB2b2lkIHtcbiAgbWVtb3J5U3RvcmUuc2V0KGtleSwgdmFsdWUpO1xuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShrZXksIEpTT04uc3RyaW5naWZ5KHZhbHVlKSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgZm9yYmlkcyBsb2NhbFN0b3JhZ2VcbiAgfVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZEhpZ2hTY29yZSgpOiBQcm9taXNlPG51bWJlcj4ge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbCA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHN0b3JhZ2UuZ2V0PG51bWJlcj4oSElHSF9TQ09SRV9LRVksIDApLFxuICAgICAgICBuZXcgUHJvbWlzZTxudW1iZXI+KChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KCgpID0+IHJlc29sdmUoMCksIDYwMCkpLFxuICAgICAgXSk7XG4gICAgICBjb25zdCBudW0gPSBOdW1iZXIodmFsKTtcbiAgICAgIHJldHVybiBOdW1iZXIuaXNGaW5pdGUobnVtKSAmJiBudW0gPj0gMCA/IE1hdGguZmxvb3IobnVtKSA6IDA7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gMDtcbiAgICB9XG4gIH1cbiAgY29uc3QgbG9jYWwgPSBOdW1iZXIocmVhZExvY2FsRmFsbGJhY2soSElHSF9TQ09SRV9LRVksIDApKTtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShsb2NhbCkgJiYgbG9jYWwgPj0gMCA/IE1hdGguZmxvb3IobG9jYWwpIDogMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVIaWdoU2NvcmUoc2NvcmU6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBjbGVhbiA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3Ioc2NvcmUpKTtcbiAgY29uc3Qgc3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZSkge1xuICAgIHN0b3JhZ2Uuc2V0KEhJR0hfU0NPUkVfS0VZLCBjbGVhbikuY2F0Y2goKCkgPT4ge30pO1xuICB9IGVsc2Uge1xuICAgIHdyaXRlTG9jYWxGYWxsYmFjayhISUdIX1NDT1JFX0tFWSwgY2xlYW4pO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaEdhbWVwYWRGb3JHYW1lcGxheShhY3RpdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgaWYgKCF3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMpIHJldHVybjtcbiAgaWYgKCFhY3RpdmUpIHtcbiAgICB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMobnVsbCk7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyh7XG4gICAgZHBhZDogJ2Fycm93cycsXG4gICAgYTogeyBsYWJlbDogJ1x1NjUzQlx1NjQ4MycsIGtleTogJ0onIH0sXG4gICAgYjogeyBsYWJlbDogJ1x1OERGM1x1OEU4RCcsIGtleTogJ0snIH0sXG4gICAgeDogeyBsYWJlbDogJ1x1NUZDNVx1NkJCQScsIGtleTogJ0wnIH0sXG4gIH0pO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRTbmFwc2hvdCB7XG4gIGxlZnQ6IGJvb2xlYW47XG4gIHJpZ2h0OiBib29sZWFuO1xuICB1cDogYm9vbGVhbjtcbiAgZG93bjogYm9vbGVhbjtcbiAgYXR0YWNrOiBib29sZWFuO1xuICBqdW1wOiBib29sZWFuO1xuICBzcGVjaWFsOiBib29sZWFuO1xuICBzdGFydDogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBvbGxIYXJkd2FyZUdhbWVwYWQoKTogR2FtZXBhZFNuYXBzaG90IHtcbiAgY29uc3QgcmVzOiBHYW1lcGFkU25hcHNob3QgPSB7XG4gICAgbGVmdDogZmFsc2UsXG4gICAgcmlnaHQ6IGZhbHNlLFxuICAgIHVwOiBmYWxzZSxcbiAgICBkb3duOiBmYWxzZSxcbiAgICBhdHRhY2s6IGZhbHNlLFxuICAgIGp1bXA6IGZhbHNlLFxuICAgIHNwZWNpYWw6IGZhbHNlLFxuICAgIHN0YXJ0OiBmYWxzZSxcbiAgfTtcbiAgaWYgKHR5cGVvZiBuYXZpZ2F0b3IgPT09ICd1bmRlZmluZWQnIHx8ICFuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMpIHJldHVybiByZXM7XG4gIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKTtcbiAgZm9yIChjb25zdCBwYWQgb2YgcGFkcykge1xuICAgIGlmICghcGFkIHx8ICFwYWQuY29ubmVjdGVkKSBjb250aW51ZTtcbiAgICBjb25zdCBheDAgPSBwYWQuYXhlc1swXSA/PyAwO1xuICAgIGNvbnN0IGF4MSA9IHBhZC5heGVzWzFdID8/IDA7XG4gICAgaWYgKGF4MCA8IC0wLjM1IHx8IHBhZC5idXR0b25zWzE0XT8ucHJlc3NlZCkgcmVzLmxlZnQgPSB0cnVlO1xuICAgIGlmIChheDAgPiAwLjM1IHx8IHBhZC5idXR0b25zWzE1XT8ucHJlc3NlZCkgcmVzLnJpZ2h0ID0gdHJ1ZTtcbiAgICBpZiAoYXgxIDwgLTAuMzUgfHwgcGFkLmJ1dHRvbnNbMTJdPy5wcmVzc2VkKSByZXMudXAgPSB0cnVlO1xuICAgIGlmIChheDEgPiAwLjM1IHx8IHBhZC5idXR0b25zWzEzXT8ucHJlc3NlZCkgcmVzLmRvd24gPSB0cnVlO1xuICAgIGlmIChwYWQuYnV0dG9uc1syXT8ucHJlc3NlZCB8fCBwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCkgcmVzLmF0dGFjayA9IHRydWU7XG4gICAgaWYgKHBhZC5idXR0b25zWzFdPy5wcmVzc2VkKSByZXMuanVtcCA9IHRydWU7XG4gICAgaWYgKHBhZC5idXR0b25zWzNdPy5wcmVzc2VkIHx8IHBhZC5idXR0b25zWzVdPy5wcmVzc2VkKSByZXMuc3BlY2lhbCA9IHRydWU7XG4gICAgaWYgKHBhZC5idXR0b25zWzldPy5wcmVzc2VkKSByZXMuc3RhcnQgPSB0cnVlO1xuICB9XG4gIHJldHVybiByZXM7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgRk9OVF9VSSxcbiAgSElUX1pfVE9MRVJBTkNFLFxuICBMQU5FX1lfTUFYLFxuICBMQU5FX1lfTUlOLFxuICBMT0dJQ0FMX0hFSUdIVCxcbiAgV0FWRVMsXG4gIFdPUkxEX1dJRFRILFxufSBmcm9tICcuLi9sZXZlbHMnO1xuaW1wb3J0IHtcbiAgRW5lbXlLaW5kLFxuICBGaWdodGVyQWN0aW9uLFxuICBHYW1lU2NyZWVuLFxuICBIdWRTbmFwc2hvdCxcbiAgUGlja3VwS2luZCxcbiAgUHJvcEtpbmQsXG4gIFdlYXBvbktpbmQsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IGFwcGx5VGV4dHVyZUFuZFNjYWxlLCBwbGF5U2NhbGVkQW5pbSB9IGZyb20gJy4uL3Nwcml0ZXMnO1xuaW1wb3J0IHsgYXVkaW9NYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHtcbiAgcG9sbEhhcmR3YXJlR2FtZXBhZCxcbiAgc2F2ZUhpZ2hTY29yZSxcbiAgc2V0VG91Y2hHYW1lcGFkRm9yR2FtZXBsYXksXG59IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IEh1ZFNjZW5lIH0gZnJvbSAnLi9IdWRTY2VuZSc7XG5cbmludGVyZmFjZSBQbGF5ZXJFbnRpdHkge1xuICB4OiBudW1iZXI7XG4gIGdyb3VuZFk6IG51bWJlcjtcbiAganVtcFk6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgZmFjaW5nOiAxIHwgLTE7XG4gIGhwOiBudW1iZXI7XG4gIG1heEhwOiBudW1iZXI7XG4gIHdlYXBvbjogV2VhcG9uS2luZDtcbiAgd2VhcG9uVXNlczogbnVtYmVyO1xuICBhY3Rpb246IEZpZ2h0ZXJBY3Rpb247XG4gIGFjdGlvblRpbWVyOiBudW1iZXI7XG4gIGNvbWJvU3RlcDogMCB8IDEgfCAyO1xuICBjb21ib0J1ZmZlcjogYm9vbGVhbjtcbiAgY29tYm9XaW5kb3c6IG51bWJlcjtcbiAgYXR0YWNrSGl0QXBwbGllZDogYm9vbGVhbjtcbiAgaW52dWxuVGltZXI6IG51bWJlcjtcbiAgZmxhc2hUaW1lcjogbnVtYmVyO1xuICBncmFiVGFyZ2V0OiBFbmVteUVudGl0eSB8IG51bGw7XG4gIGdyYWJIaXRzOiBudW1iZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbn1cblxuaW50ZXJmYWNlIEVuZW15RW50aXR5IHtcbiAgaWQ6IG51bWJlcjtcbiAga2luZDogRW5lbXlLaW5kO1xuICBuYW1lOiBzdHJpbmc7XG4gIHg6IG51bWJlcjtcbiAgZ3JvdW5kWTogbnVtYmVyO1xuICBqdW1wWTogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2ejogbnVtYmVyO1xuICBmYWNpbmc6IDEgfCAtMTtcbiAgaHA6IG51bWJlcjtcbiAgbWF4SHA6IG51bWJlcjtcbiAgYWN0aW9uOiBGaWdodGVyQWN0aW9uO1xuICBhY3Rpb25UaW1lcjogbnVtYmVyO1xuICBhaUNvb2xkb3duOiBudW1iZXI7XG4gIGF0dGFja0hpdEFwcGxpZWQ6IGJvb2xlYW47XG4gIGZsYXNoVGltZXI6IG51bWJlcjtcbiAga25vY2tkb3duVGltZXI6IG51bWJlcjtcbiAgY291bnRlclRpbWVyOiBudW1iZXI7XG4gIGNvdW50ZXJDb29sZG93bjogbnVtYmVyO1xuICBoYXNEcm9wcGVkV2VhcG9uOiBib29sZWFuO1xuICBmbGFua1NpZGU6IDEgfCAtMTtcbiAgdGhyb3duQnlQbGF5ZXI6IGJvb2xlYW47XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgYXVyYVJpbmc/OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbn1cblxuaW50ZXJmYWNlIFByb3BFbnRpdHkge1xuICBraW5kOiBQcm9wS2luZDtcbiAgeDogbnVtYmVyO1xuICBncm91bmRZOiBudW1iZXI7XG4gIGRyb3A6IFBpY2t1cEtpbmQ7XG4gIGhwOiBudW1iZXI7XG4gIGJyb2tlbjogYm9vbGVhbjtcbiAgZmFkZVRpbWVyOiBudW1iZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbn1cblxuaW50ZXJmYWNlIFBpY2t1cEVudGl0eSB7XG4gIGtpbmQ6IFBpY2t1cEtpbmQ7XG4gIHg6IG51bWJlcjtcbiAgZ3JvdW5kWTogbnVtYmVyO1xuICBib2JUaW1lOiBudW1iZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgaGludFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgUGVuZGluZ1NwYXduIHtcbiAga2luZDogRW5lbXlLaW5kO1xuICBuYW1lOiBzdHJpbmc7XG4gIHg6IG51bWJlcjtcbiAgZ3JvdW5kWTogbnVtYmVyO1xuICBtYXhIcDogbnVtYmVyO1xuICByZW1haW5pbmdTZWM6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEZsb2F0aW5nTGFiZWwge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU3BhcmtCdXJzdCB7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgaGlnaFNjb3JlID0gMDtcbiAgcHJpdmF0ZSBsaXZlcyA9IDM7XG4gIHByaXZhdGUgY29tYm9Db3VudCA9IDA7XG4gIHByaXZhdGUgY29tYm9UaW1lciA9IDA7XG4gIHByaXZhdGUgaGl0U3RvcFRpbWVyID0gMDtcblxuICBwcml2YXRlIHdhdmVJbmRleCA9IDA7XG4gIHByaXZhdGUgd2F2ZVNwYXduZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB3YXZlQ2xlYXJlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJvc3NCYW5uZXJUaW1lciA9IDA7XG4gIHByaXZhdGUgbGFzdFRhcmdldEVuZW15OiBFbmVteUVudGl0eSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG5leHRFbmVteUlkID0gMTtcblxuICBwcml2YXRlIGNhbVNjcm9sbFggPSAwO1xuICBwcml2YXRlIGNhbU1pblggPSAwO1xuICBwcml2YXRlIGNhbU1heFggPSAxMzIwO1xuICBwcml2YXRlIHZpZXdXb3JsZFdpZHRoID0gMTI4MDtcblxuICBwcml2YXRlIGJnVGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIHBsYXllciE6IFBsYXllckVudGl0eTtcbiAgcHJpdmF0ZSBlbmVtaWVzOiBFbmVteUVudGl0eVtdID0gW107XG4gIHByaXZhdGUgcHJvcHM6IFByb3BFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIHBpY2t1cHM6IFBpY2t1cEVudGl0eVtdID0gW107XG4gIHByaXZhdGUgcGVuZGluZ1NwYXduczogUGVuZGluZ1NwYXduW10gPSBbXTtcbiAgcHJpdmF0ZSBmbG9hdGluZ0xhYmVsczogRmxvYXRpbmdMYWJlbFtdID0gW107XG4gIHByaXZhdGUgc3BhcmtCdXJzdHM6IFNwYXJrQnVyc3RbXSA9IFtdO1xuXG4gIHByaXZhdGUgbWlrYVNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1pa2FTaGFkb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdmljdG9yeVNlcVRpbWVyID0gMDtcblxuICAvLyBJbnB1dCB0cmFja2Vyc1xuICBwcml2YXRlIGN1cnNvcnMhOiBQaGFzZXIuVHlwZXMuSW5wdXQuS2V5Ym9hcmQuQ3Vyc29yS2V5cztcbiAgcHJpdmF0ZSBrZXlXITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlBITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlTITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlEITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlKITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlaITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlFbnRlciE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIHByaXZhdGUga2V5SyE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIHByaXZhdGUga2V5WCE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIHByaXZhdGUga2V5U3BhY2UhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleUwhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleUMhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleVNoaWZ0ITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlFc2MhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleVAhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuXG4gIHByaXZhdGUgcHJldlBhZEF0dGFjayA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZQYWRKdW1wID0gZmFsc2U7XG4gIHByaXZhdGUgcHJldlBhZFNwZWNpYWwgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwcmV2UGFkU3RhcnQgPSBmYWxzZTtcblxuICBwcml2YXRlIGh1ZFNjZW5lITogSHVkU2NlbmU7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ0dhbWVTY2VuZScpO1xuICB9XG5cbiAgaW5pdChkYXRhPzogeyBoaWdoU2NvcmU/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuaGlnaFNjb3JlID0gTWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIGRhdGE/LmhpZ2hTY29yZSA/PyAwKTtcbiAgICB0aGlzLmxpdmVzID0gMztcbiAgICB0aGlzLmNvbWJvQ291bnQgPSAwO1xuICAgIHRoaXMuY29tYm9UaW1lciA9IDA7XG4gICAgdGhpcy5oaXRTdG9wVGltZXIgPSAwO1xuXG4gICAgdGhpcy53YXZlSW5kZXggPSAwO1xuICAgIHRoaXMud2F2ZVNwYXduZWQgPSBmYWxzZTtcbiAgICB0aGlzLndhdmVDbGVhcmVkID0gZmFsc2U7XG4gICAgdGhpcy5ib3NzQmFubmVyVGltZXIgPSAwO1xuICAgIHRoaXMubGFzdFRhcmdldEVuZW15ID0gbnVsbDtcbiAgICB0aGlzLm5leHRFbmVteUlkID0gMTtcblxuICAgIHRoaXMuY2FtU2Nyb2xsWCA9IDA7XG4gICAgdGhpcy5jYW1NaW5YID0gMDtcbiAgICB0aGlzLmNhbU1heFggPSBXQVZFU1swXS5sb2NrTWF4WDtcbiAgICB0aGlzLmVuZW1pZXMgPSBbXTtcbiAgICB0aGlzLnByb3BzID0gW107XG4gICAgdGhpcy5waWNrdXBzID0gW107XG4gICAgdGhpcy5wZW5kaW5nU3Bhd25zID0gW107XG4gICAgdGhpcy5mbG9hdGluZ0xhYmVscyA9IFtdO1xuICAgIHRoaXMuc3BhcmtCdXJzdHMgPSBbXTtcbiAgICB0aGlzLm1pa2FTcHJpdGUgPSBudWxsO1xuICAgIHRoaXMubWlrYVNoYWRvdyA9IG51bGw7XG4gICAgdGhpcy52aWN0b3J5U2VxVGltZXIgPSAwO1xuXG4gICAgdGhpcy5wcmV2UGFkQXR0YWNrID0gZmFsc2U7XG4gICAgdGhpcy5wcmV2UGFkSnVtcCA9IGZhbHNlO1xuICAgIHRoaXMucHJldlBhZFNwZWNpYWwgPSBmYWxzZTtcbiAgICB0aGlzLnByZXZQYWRTdGFydCA9IGZhbHNlO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIGF1ZGlvTWFuYWdlci5hdHRhY2godGhpcyk7XG4gICAgc2V0VG91Y2hHYW1lcGFkRm9yR2FtZXBsYXkodHJ1ZSk7XG5cbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMwNzA2MTInKTtcblxuICAgIC8vIEV4dGVuZCBkYXJrIHNreSAmIGFzcGhhbHQgYmFuZHMgZm9yIGV4dHJlbWUgcG9ydHJhaXQgdmlld3BvcnRzXG4gICAgdGhpcy5hZGQucmVjdGFuZ2xlKFdPUkxEX1dJRFRIIC8gMiwgLTYwMCwgV09STERfV0lEVEggKyA4MDAsIDEyMDAsIDB4MDkwODFhKS5zZXREZXB0aCgtMTAwKTtcbiAgICB0aGlzLmFkZC5yZWN0YW5nbGUoV09STERfV0lEVEggLyAyLCBMT0dJQ0FMX0hFSUdIVCArIDYwMCwgV09STERfV0lEVEggKyA4MDAsIDEyMDAsIDB4MGUwZDFjKS5zZXREZXB0aCgtMTAwKTtcblxuICAgIC8vIFJlcGVhdGluZyBjeWJlcnB1bmsgc3RyZWV0IGJhY2tncm91bmQgYWxpZ25lZCB0byA3MjAgbG9naWNhbCBoZWlnaHRcbiAgICBjb25zdCBiZ1NjYWxlID0gTE9HSUNBTF9IRUlHSFQgLyAxMDI0O1xuICAgIHRoaXMuYmdUaWxlID0gdGhpcy5hZGRcbiAgICAgIC50aWxlU3ByaXRlKDAsIDAsIE1hdGguY2VpbChXT1JMRF9XSURUSCAvIGJnU2NhbGUpICsgMjU2LCAxMDI0LCAnYmdfc3RyZWV0JylcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXRTY2FsZShiZ1NjYWxlKVxuICAgICAgLnNldERlcHRoKC01MCk7XG5cbiAgICAvLyBTcGF3biBQbGF5ZXJcbiAgICBjb25zdCBwU2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgyMjAsIDU0NSwgNzYsIDIyLCAweDAwMDAwMCwgMC41Mikuc2V0RGVwdGgoNTQ0KTtcbiAgICBjb25zdCBwU3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKDIyMCwgNTQ1LCAnaGVyb19pZGxlJykuc2V0T3JpZ2luKDAuNSwgMSkuc2V0RGVwdGgoNTQ1KTtcbiAgICBhcHBseVRleHR1cmVBbmRTY2FsZShwU3ByaXRlLCAnaGVyb19pZGxlJyk7XG5cbiAgICB0aGlzLnBsYXllciA9IHtcbiAgICAgIHg6IDIyMCxcbiAgICAgIGdyb3VuZFk6IDU0NSxcbiAgICAgIGp1bXBZOiAwLFxuICAgICAgdnk6IDAsXG4gICAgICBmYWNpbmc6IDEsXG4gICAgICBocDogMTAwLFxuICAgICAgbWF4SHA6IDEwMCxcbiAgICAgIHdlYXBvbjogJ25vbmUnLFxuICAgICAgd2VhcG9uVXNlczogMCxcbiAgICAgIGFjdGlvbjogJ2lkbGUnLFxuICAgICAgYWN0aW9uVGltZXI6IDAsXG4gICAgICBjb21ib1N0ZXA6IDAsXG4gICAgICBjb21ib0J1ZmZlcjogZmFsc2UsXG4gICAgICBjb21ib1dpbmRvdzogMCxcbiAgICAgIGF0dGFja0hpdEFwcGxpZWQ6IGZhbHNlLFxuICAgICAgaW52dWxuVGltZXI6IDAsXG4gICAgICBmbGFzaFRpbWVyOiAwLFxuICAgICAgZ3JhYlRhcmdldDogbnVsbCxcbiAgICAgIGdyYWJIaXRzOiAwLFxuICAgICAgc3ByaXRlOiBwU3ByaXRlLFxuICAgICAgc2hhZG93OiBwU2hhZG93LFxuICAgIH07XG5cbiAgICAvLyBTcGF3biBhbGwgc3RhZ2UgcHJvcHMgZnJvbSB3YXZlc1xuICAgIGZvciAoY29uc3Qgd2F2ZSBvZiBXQVZFUykge1xuICAgICAgZm9yIChjb25zdCBwcm9wQ2ZnIG9mIHdhdmUucHJvcHMpIHtcbiAgICAgICAgdGhpcy5zcGF3blByb3AocHJvcENmZy5raW5kLCBwcm9wQ2ZnLngsIHByb3BDZmcuZ3JvdW5kWSwgcHJvcENmZy5kcm9wKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUcmlnZ2VyIFdhdmUgMSBpbW1lZGlhdGVseVxuICAgIHRoaXMuYWN0aXZhdGVXYXZlKDApO1xuXG4gICAgLy8gU2V0dXAga2V5Ym9hcmQgYmluZGluZ3NcbiAgICBjb25zdCBrYiA9IHRoaXMuaW5wdXQua2V5Ym9hcmQhO1xuICAgIHRoaXMuY3Vyc29ycyA9IGtiLmNyZWF0ZUN1cnNvcktleXMoKTtcbiAgICB0aGlzLmtleVcgPSBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlcpO1xuICAgIHRoaXMua2V5QSA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSk7XG4gICAgdGhpcy5rZXlTID0ga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKTtcbiAgICB0aGlzLmtleUQgPSBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpO1xuICAgIHRoaXMua2V5SiA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuSik7XG4gICAgdGhpcy5rZXlaID0ga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5aKTtcbiAgICB0aGlzLmtleUVudGVyID0ga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FTlRFUik7XG4gICAgdGhpcy5rZXlLID0ga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5LKTtcbiAgICB0aGlzLmtleVggPSBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlgpO1xuICAgIHRoaXMua2V5U3BhY2UgPSBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKTtcbiAgICB0aGlzLmtleUwgPSBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkwpO1xuICAgIHRoaXMua2V5QyA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQyk7XG4gICAgdGhpcy5rZXlTaGlmdCA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU0hJRlQpO1xuICAgIHRoaXMua2V5RXNjID0ga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FU0MpO1xuICAgIHRoaXMua2V5UCA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUCk7XG5cbiAgICAvLyBMYXVuY2ggSFVEIG92ZXJsYXkgc2NlbmUgY2xlYW5seVxuICAgIGlmICh0aGlzLnNjZW5lLmlzQWN0aXZlKCdIdWRTY2VuZScpKSB7XG4gICAgICB0aGlzLnNjZW5lLnN0b3AoJ0h1ZFNjZW5lJyk7XG4gICAgfVxuICAgIHRoaXMuc2NlbmUubGF1bmNoKCdIdWRTY2VuZScpO1xuICAgIHRoaXMuaHVkU2NlbmUgPSB0aGlzLnNjZW5lLmdldCgnSHVkU2NlbmUnKSBhcyBIdWRTY2VuZTtcbiAgICB0aGlzLmh1ZFNjZW5lLm9uVG9nZ2xlUGF1c2UgPSAoKSA9PiB0aGlzLnRvZ2dsZVBhdXNlKCk7XG4gICAgdGhpcy5odWRTY2VuZS5vblJldHJ5ID0gKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5zdG9wKCdIdWRTY2VuZScpO1xuICAgICAgdGhpcy5zY2VuZS5yZXN0YXJ0KHsgaGlnaFNjb3JlOiB0aGlzLmhpZ2hTY29yZSB9KTtcbiAgICB9O1xuICAgIHRoaXMuaHVkU2NlbmUub25CYWNrVG9UaXRsZSA9ICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuc3RvcCgnSHVkU2NlbmUnKTtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnKTtcbiAgICB9O1xuICAgIHRoaXMuc2NlbmUuYnJpbmdUb1RvcCgnSHVkU2NlbmUnKTtcblxuICAgIC8vIENhbWVyYSAmIHZpZXdwb3J0IHJlc2l6ZSBoYW5kbGluZ1xuICAgIHRoaXMuYXBwbHlDYW1lcmFMYXlvdXQodGhpcy5zY2FsZS53aWR0aCB8fCAxMjgwLCB0aGlzLnNjYWxlLmhlaWdodCB8fCA3MjApO1xuICAgIGNvbnN0IG9uUmVzaXplID0gKHNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIGlmICghdGhpcy5zY2VuZS5pc0FjdGl2ZSgnR2FtZVNjZW5lJykpIHJldHVybjtcbiAgICAgIHRoaXMuYXBwbHlDYW1lcmFMYXlvdXQoc2l6ZS53aWR0aCwgc2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuXG4gICAgLy8gR2xvYmFsIGhhbmRsZSBmb3IgcGxheXRlc3QgJiBkZXRlcm1pbmlzdGljIHNpbXVsYXRpb25cbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB0aGlzLmJ1aWxkV2luZG93U3RhdGUoKSxcbiAgICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oMSAvIDYwKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnRvZ2dsZVBhdXNlKCk7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BhdXNlZCcpIHRoaXMudG9nZ2xlUGF1c2UoKTtcbiAgICAgIH0sXG4gICAgICBzdGFydEdhbWU6ICgpID0+IHt9LFxuICAgIH07XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICBzZXRUb3VjaEdhbWVwYWRGb3JHYW1lcGxheShmYWxzZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5Q2FtZXJhTGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgY29uc3Qgem9vbSA9IHcgLyBoID49IDEuMDUgPyBoIC8gTE9HSUNBTF9IRUlHSFQgOiBNYXRoLm1pbihoIC8gTE9HSUNBTF9IRUlHSFQsIHcgLyA2NDApO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIHRoaXMudmlld1dvcmxkV2lkdGggPSB3IC8gem9vbTtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYVNjcm9sbCh0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhU2Nyb2xsKGluc3RhbnQgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNvbnN0IGhhbGZWaWV3ID0gdGhpcy52aWV3V29ybGRXaWR0aCAvIDI7XG4gICAgY29uc3QgbWluQ2VudGVyID0gdGhpcy5jYW1NaW5YICsgaGFsZlZpZXc7XG4gICAgY29uc3QgbWF4Q2VudGVyID0gTWF0aC5tYXgobWluQ2VudGVyLCB0aGlzLmNhbU1heFggLSBoYWxmVmlldyk7XG4gICAgY29uc3QgdGFyZ2V0Q2VudGVyWCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucGxheWVyLnggKyAxMjAsIG1pbkNlbnRlciwgbWF4Q2VudGVyKTtcblxuICAgIGlmIChpbnN0YW50KSB7XG4gICAgICB0aGlzLmNhbVNjcm9sbFggPSB0YXJnZXRDZW50ZXJYO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNhbVNjcm9sbFggPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5jYW1TY3JvbGxYLCB0YXJnZXRDZW50ZXJYLCAwLjE0KTtcbiAgICB9XG4gICAgY2FtLmNlbnRlck9uKHRoaXMuY2FtU2Nyb2xsWCwgTE9HSUNBTF9IRUlHSFQgLyAyKTtcbiAgfVxuXG4gIHByaXZhdGUgdG9nZ2xlUGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3BhdXNlZCc7XG4gICAgICBzZXRUb3VjaEdhbWVwYWRGb3JHYW1lcGxheShmYWxzZSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BhdXNlZCcpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgc2V0VG91Y2hHYW1lcGFkRm9yR2FtZXBsYXkodHJ1ZSk7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBQYXVzZSBrZXkgaGFuZGxpbmdcbiAgICBpZiAoXG4gICAgICBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuSnVzdERvd24odGhpcy5rZXlFc2MpIHx8XG4gICAgICBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuSnVzdERvd24odGhpcy5rZXlQKVxuICAgICkge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgfHwgdGhpcy5zY3JlZW4gPT09ICdwYXVzZWQnKSB7XG4gICAgICAgIHRoaXMudG9nZ2xlUGF1c2UoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBwYWQgPSBwb2xsSGFyZHdhcmVHYW1lcGFkKCk7XG4gICAgY29uc3QgcGFkU3RhcnRKdXN0ID0gcGFkLnN0YXJ0ICYmICF0aGlzLnByZXZQYWRTdGFydDtcbiAgICBpZiAocGFkU3RhcnRKdXN0ICYmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2NyZWVuID09PSAncGF1c2VkJykpIHtcbiAgICAgIHRoaXMudG9nZ2xlUGF1c2UoKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwYXVzZWQnKSB7XG4gICAgICB0aGlzLnN5bmNFeHBvcnRzKGR0KTtcbiAgICAgIHRoaXMucHJldlBhZFN0YXJ0ID0gcGFkLnN0YXJ0O1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyB8fCB0aGlzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICB0aGlzLnVwZGF0ZVZpc3VhbEZYKGR0KTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknICYmIHRoaXMubWlrYVNwcml0ZSkge1xuICAgICAgICB0aGlzLnZpY3RvcnlTZXFUaW1lciArPSBkdDtcbiAgICAgICAgY29uc3QgdGFyZ2V0WCA9IE1hdGgubWluKFdPUkxEX1dJRFRIIC0gMTgwLCB0aGlzLnBsYXllci54ICsgMTE1KTtcbiAgICAgICAgaWYgKHRoaXMubWlrYVNwcml0ZS54ID4gdGFyZ2V0WCkge1xuICAgICAgICAgIHRoaXMubWlrYVNwcml0ZS54IC09IDIxMCAqIGR0O1xuICAgICAgICAgIGlmICh0aGlzLm1pa2FTaGFkb3cpIHRoaXMubWlrYVNoYWRvdy54ID0gdGhpcy5taWthU3ByaXRlLng7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuc3luY0V4cG9ydHMoZHQpO1xuICAgICAgdGhpcy5wcmV2UGFkU3RhcnQgPSBwYWQuc3RhcnQ7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIGdhbWVwbGF5IHRpbWVyc1xuICAgIGlmICh0aGlzLmNvbWJvVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmNvbWJvVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5jb21ib1RpbWVyIDw9IDApIHRoaXMuY29tYm9Db3VudCA9IDA7XG4gICAgfVxuICAgIGlmICh0aGlzLmJvc3NCYW5uZXJUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYm9zc0Jhbm5lclRpbWVyIC09IGR0O1xuICAgIH1cblxuICAgIC8vIFZpc3VhbCBGWCBhbHdheXMgZGVjYXkgc21vb3RobHkgZXZlbiBkdXJpbmcgaGl0LXN0b3BcbiAgICB0aGlzLnVwZGF0ZVZpc3VhbEZYKGR0KTtcblxuICAgIGlmICh0aGlzLmhpdFN0b3BUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuaGl0U3RvcFRpbWVyIC09IGR0O1xuICAgICAgdGhpcy5zeW5jRXhwb3J0cyhkdCk7XG4gICAgICB0aGlzLnByZXZQYWRTdGFydCA9IHBhZC5zdGFydDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQcm9jZXNzIGRlbGF5ZWQgZW5lbXkgc3Bhd25zXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGVuZGluZ1NwYXducy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLnBlbmRpbmdTcGF3bnNbaV07XG4gICAgICBzcC5yZW1haW5pbmdTZWMgLT0gZHQ7XG4gICAgICBpZiAoc3AucmVtYWluaW5nU2VjIDw9IDApIHtcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KHNwLmtpbmQsIHNwLm5hbWUsIHNwLngsIHNwLmdyb3VuZFksIHNwLm1heEhwKTtcbiAgICAgICAgdGhpcy5wZW5kaW5nU3Bhd25zLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcGxheWVyICYgZW5lbWllc1xuICAgIHRoaXMudXBkYXRlUGxheWVyKGR0LCBwYWQpO1xuICAgIHRoaXMudXBkYXRlRW5lbWllcyhkdCk7XG4gICAgdGhpcy51cGRhdGVQcm9wcyhkdCk7XG4gICAgdGhpcy51cGRhdGVQaWNrdXBzKGR0KTtcblxuICAgIC8vIENoZWNrIHdhdmUgY29tcGxldGlvbiAvIHByb2dyZXNzaW9uXG4gICAgdGhpcy51cGRhdGVXYXZlUHJvZ3Jlc3Npb24oKTtcblxuICAgIC8vIFVwZGF0ZSBjYW1lcmFcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYVNjcm9sbChmYWxzZSk7XG5cbiAgICB0aGlzLnByZXZQYWRBdHRhY2sgPSBwYWQuYXR0YWNrO1xuICAgIHRoaXMucHJldlBhZEp1bXAgPSBwYWQuanVtcDtcbiAgICB0aGlzLnByZXZQYWRTcGVjaWFsID0gcGFkLnNwZWNpYWw7XG4gICAgdGhpcy5wcmV2UGFkU3RhcnQgPSBwYWQuc3RhcnQ7XG5cbiAgICB0aGlzLnN5bmNFeHBvcnRzKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGxheWVyKFxuICAgIGR0OiBudW1iZXIsXG4gICAgcGFkOiBSZXR1cm5UeXBlPHR5cGVvZiBwb2xsSGFyZHdhcmVHYW1lcGFkPlxuICApOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgaWYgKHAuaW52dWxuVGltZXIgPiAwKSBwLmludnVsblRpbWVyIC09IGR0O1xuICAgIGlmIChwLmNvbWJvV2luZG93ID4gMCkgcC5jb21ib1dpbmRvdyAtPSBkdDtcblxuICAgIGlmIChwLmZsYXNoVGltZXIgPiAwKSB7XG4gICAgICBwLmZsYXNoVGltZXIgLT0gZHQ7XG4gICAgICBpZiAocC5mbGFzaFRpbWVyIDw9IDApIHtcbiAgICAgICAgcC5zcHJpdGUuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQmxpbmsgZHVyaW5nIGludnVsbmVyYWJpbGl0eVxuICAgIGlmIChwLmludnVsblRpbWVyID4gMCAmJiBwLmFjdGlvbiAhPT0gJ2h1cnQnKSB7XG4gICAgICBwLnNwcml0ZS5zZXRBbHBoYShNYXRoLmZsb29yKHAuaW52dWxuVGltZXIgKiAxOCkgJSAyID09PSAwID8gMC41NSA6IDEpO1xuICAgIH0gZWxzZSB7XG4gICAgICBwLnNwcml0ZS5zZXRBbHBoYSgxKTtcbiAgICB9XG5cbiAgICBjb25zdCBtb3ZlTGVmdCA9IHRoaXMuY3Vyc29ycy5sZWZ0LmlzRG93biB8fCB0aGlzLmtleUEuaXNEb3duIHx8IHBhZC5sZWZ0O1xuICAgIGNvbnN0IG1vdmVSaWdodCA9IHRoaXMuY3Vyc29ycy5yaWdodC5pc0Rvd24gfHwgdGhpcy5rZXlELmlzRG93biB8fCBwYWQucmlnaHQ7XG4gICAgY29uc3QgbW92ZVVwID0gdGhpcy5jdXJzb3JzLnVwLmlzRG93biB8fCB0aGlzLmtleVcuaXNEb3duIHx8IHBhZC51cDtcbiAgICBjb25zdCBtb3ZlRG93biA9IHRoaXMuY3Vyc29ycy5kb3duLmlzRG93biB8fCB0aGlzLmtleVMuaXNEb3duIHx8IHBhZC5kb3duO1xuXG4gICAgY29uc3QgZGlyWCA9IChtb3ZlUmlnaHQgPyAxIDogMCkgLSAobW92ZUxlZnQgPyAxIDogMCk7XG4gICAgY29uc3QgZGlyWiA9IChtb3ZlRG93biA/IDEgOiAwKSAtIChtb3ZlVXAgPyAxIDogMCk7XG5cbiAgICBjb25zdCBhdHRhY2tKdXN0ID1cbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleUopIHx8XG4gICAgICBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuSnVzdERvd24odGhpcy5rZXlaKSB8fFxuICAgICAgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5RW50ZXIpIHx8XG4gICAgICAocGFkLmF0dGFjayAmJiAhdGhpcy5wcmV2UGFkQXR0YWNrKTtcblxuICAgIGNvbnN0IGp1bXBKdXN0ID1cbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleUspIHx8XG4gICAgICBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuSnVzdERvd24odGhpcy5rZXlYKSB8fFxuICAgICAgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5U3BhY2UpIHx8XG4gICAgICAocGFkLmp1bXAgJiYgIXRoaXMucHJldlBhZEp1bXApO1xuXG4gICAgY29uc3Qgc3BlY2lhbEp1c3QgPVxuICAgICAgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5TCkgfHxcbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleUMpIHx8XG4gICAgICBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuSnVzdERvd24odGhpcy5rZXlTaGlmdCkgfHxcbiAgICAgIChwYWQuc3BlY2lhbCAmJiAhdGhpcy5wcmV2UGFkU3BlY2lhbCk7XG5cbiAgICAvLyBIYW5kbGUgYWlyYm9ybmUgcGh5c2ljcyBmaXJzdFxuICAgIGlmIChwLmp1bXBZID4gMCB8fCBwLnZ5ID4gMCkge1xuICAgICAgcC52eSAtPSAxNTUwICogZHQ7XG4gICAgICBwLmp1bXBZICs9IHAudnkgKiBkdDtcbiAgICAgIGlmIChwLmp1bXBZIDw9IDApIHtcbiAgICAgICAgcC5qdW1wWSA9IDA7XG4gICAgICAgIHAudnkgPSAwO1xuICAgICAgICBpZiAocC5hY3Rpb24gPT09ICdqdW1wJyB8fCBwLmFjdGlvbiA9PT0gJ2p1bXBfa2ljaycpIHtcbiAgICAgICAgICBwLmFjdGlvbiA9ICdpZGxlJztcbiAgICAgICAgICBwLmFjdGlvblRpbWVyID0gMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEdyYWIgc3RhdGUgaGFuZGxpbmdcbiAgICBpZiAocC5hY3Rpb24gPT09ICdncmFiJykge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gcC5ncmFiVGFyZ2V0O1xuICAgICAgaWYgKFxuICAgICAgICAhdGFyZ2V0IHx8XG4gICAgICAgIHRhcmdldC5ocCA8PSAwIHx8XG4gICAgICAgIHRhcmdldC5hY3Rpb24gPT09ICdrbm9ja2Rvd24nIHx8XG4gICAgICAgIHRhcmdldC5hY3Rpb24gPT09ICdkZWFkJ1xuICAgICAgKSB7XG4gICAgICAgIHAuYWN0aW9uID0gJ2lkbGUnO1xuICAgICAgICBwLmdyYWJUYXJnZXQgPSBudWxsO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGFyZ2V0LnggPSBwLnggKyBwLmZhY2luZyAqIDQ0O1xuICAgICAgICB0YXJnZXQuZ3JvdW5kWSA9IHAuZ3JvdW5kWTtcbiAgICAgICAgdGFyZ2V0LmZhY2luZyA9IChwLmZhY2luZyA9PT0gMSA/IC0xIDogMSkgYXMgMSB8IC0xO1xuICAgICAgICBwLmFjdGlvblRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoYXR0YWNrSnVzdCkge1xuICAgICAgICAgIGlmIChkaXJYID09PSAtcC5mYWNpbmcpIHtcbiAgICAgICAgICAgIC8vIFNob3VsZGVyIFRocm93IVxuICAgICAgICAgICAgdGhpcy5leGVjdXRlVGhyb3codGFyZ2V0KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gS25lZSBzdHJpa2UhXG4gICAgICAgICAgICB0aGlzLmV4ZWN1dGVHcmFiS25lZSh0YXJnZXQpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGp1bXBKdXN0IHx8IHAuYWN0aW9uVGltZXIgPD0gMCkge1xuICAgICAgICAgIHRhcmdldC5hY3Rpb24gPSAnaWRsZSc7XG4gICAgICAgICAgdGFyZ2V0LmFpQ29vbGRvd24gPSAwLjQ1O1xuICAgICAgICAgIHAuZ3JhYlRhcmdldCA9IG51bGw7XG4gICAgICAgICAgcC5hY3Rpb24gPSAnaWRsZSc7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zeW5jUGxheWVyVHJhbnNmb3JtKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBIdXJ0IC8gS25vY2tkb3duIHJlY292ZXJ5XG4gICAgaWYgKHAuYWN0aW9uID09PSAnaHVydCcpIHtcbiAgICAgIHAuYWN0aW9uVGltZXIgLT0gZHQ7XG4gICAgICBpZiAocC5hY3Rpb25UaW1lciA8PSAwKSB7XG4gICAgICAgIHAuYWN0aW9uID0gJ2lkbGUnO1xuICAgICAgfVxuICAgICAgdGhpcy5zeW5jUGxheWVyVHJhbnNmb3JtKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU3BlY2lhbCBNb3ZlXG4gICAgaWYgKFxuICAgICAgc3BlY2lhbEp1c3QgJiZcbiAgICAgIHAuanVtcFkgPT09IDAgJiZcbiAgICAgIHAuaHAgPiAxNSAmJlxuICAgICAgcC5hY3Rpb24gIT09ICdzcGVjaWFsJyAmJlxuICAgICAgcC5hY3Rpb24gIT09ICd0aHJvdydcbiAgICApIHtcbiAgICAgIHRoaXMuc3RhcnRTcGVjaWFsTW92ZSgpO1xuICAgICAgdGhpcy5zeW5jUGxheWVyVHJhbnNmb3JtKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIGF0dGFjayAvIHNwZWNpYWwgLyB0aHJvdyB0aW1lcnNcbiAgICBpZiAoXG4gICAgICBwLmFjdGlvbiA9PT0gJ2F0dGFjazEnIHx8XG4gICAgICBwLmFjdGlvbiA9PT0gJ2F0dGFjazInIHx8XG4gICAgICBwLmFjdGlvbiA9PT0gJ2F0dGFjazMnIHx8XG4gICAgICBwLmFjdGlvbiA9PT0gJ3dlYXBvbl9zd2luZycgfHxcbiAgICAgIHAuYWN0aW9uID09PSAnc3BlY2lhbCcgfHxcbiAgICAgIHAuYWN0aW9uID09PSAnZ3JhYl9rbmVlJyB8fFxuICAgICAgcC5hY3Rpb24gPT09ICd0aHJvdydcbiAgICApIHtcbiAgICAgIC8vIEFsbG93IGJ1ZmZlcmluZyBuZXh0IGNvbWJvIHB1bmNoXG4gICAgICBpZiAoXG4gICAgICAgIGF0dGFja0p1c3QgJiZcbiAgICAgICAgKHAuYWN0aW9uID09PSAnYXR0YWNrMScgfHwgcC5hY3Rpb24gPT09ICdhdHRhY2syJykgJiZcbiAgICAgICAgcC53ZWFwb24gPT09ICdub25lJ1xuICAgICAgKSB7XG4gICAgICAgIHAuY29tYm9CdWZmZXIgPSB0cnVlO1xuICAgICAgfVxuXG4gICAgICBwLmFjdGlvblRpbWVyIC09IGR0O1xuXG4gICAgICAvLyBBY3RpdmUgaGl0IGNoZWNrIGhhbGZ3YXkgdGhyb3VnaCBzdHJpa2VcbiAgICAgIGlmICghcC5hdHRhY2tIaXRBcHBsaWVkICYmIHAuYWN0aW9uVGltZXIgPD0gdGhpcy5nZXRIaXRDaGVja1RocmVzaG9sZChwLmFjdGlvbikpIHtcbiAgICAgICAgcC5hdHRhY2tIaXRBcHBsaWVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5wZXJmb3JtUGxheWVySGl0Q2hlY2socC5hY3Rpb24pO1xuICAgICAgfVxuXG4gICAgICBpZiAocC5hY3Rpb25UaW1lciA8PSAwKSB7XG4gICAgICAgIGlmIChwLmNvbWJvQnVmZmVyICYmIHAuYWN0aW9uID09PSAnYXR0YWNrMScpIHtcbiAgICAgICAgICB0aGlzLnN0YXJ0UGxheWVyQ29tYm9BdHRhY2soMSk7XG4gICAgICAgIH0gZWxzZSBpZiAocC5jb21ib0J1ZmZlciAmJiBwLmFjdGlvbiA9PT0gJ2F0dGFjazInKSB7XG4gICAgICAgICAgdGhpcy5zdGFydFBsYXllckNvbWJvQXR0YWNrKDIpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHAuYWN0aW9uID0gJ2lkbGUnO1xuICAgICAgICAgIHAuY29tYm9XaW5kb3cgPSAwLjI1O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLnN5bmNQbGF5ZXJUcmFuc2Zvcm0oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBKdW1wIEtpY2sgdHJpZ2dlciBtaWQtYWlyXG4gICAgaWYgKHAuanVtcFkgPiAwKSB7XG4gICAgICBwLnggKz0gZGlyWCAqIDI2NSAqIGR0O1xuICAgICAgcC5ncm91bmRZICs9IGRpclogKiA5NSAqIGR0O1xuICAgICAgaWYgKGF0dGFja0p1c3QgJiYgcC5hY3Rpb24gPT09ICdqdW1wJykge1xuICAgICAgICBwLmFjdGlvbiA9ICdqdW1wX2tpY2snO1xuICAgICAgICBwLmF0dGFja0hpdEFwcGxpZWQgPSBmYWxzZTtcbiAgICAgICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3N3aW5nJywgMC41NSk7XG4gICAgICAgIHBsYXlTY2FsZWRBbmltKHAuc3ByaXRlLCAnaGVyb19qdW1wX2tpY2tfYW5pbScsICdoZXJvX2p1bXAnLCBmYWxzZSk7XG4gICAgICB9XG4gICAgICBpZiAocC5hY3Rpb24gPT09ICdqdW1wX2tpY2snICYmICFwLmF0dGFja0hpdEFwcGxpZWQpIHtcbiAgICAgICAgaWYgKHRoaXMucGVyZm9ybVBsYXllckhpdENoZWNrKCdqdW1wX2tpY2snKSkge1xuICAgICAgICAgIHAuYXR0YWNrSGl0QXBwbGllZCA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuY2xhbXBQbGF5ZXJCb3VuZHMoKTtcbiAgICAgIHRoaXMuc3luY1BsYXllclRyYW5zZm9ybSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEdyb3VuZGVkIEF0dGFjayAvIFBpY2t1cFxuICAgIGlmIChhdHRhY2tKdXN0KSB7XG4gICAgICBpZiAodGhpcy50cnlQaWNrdXBOZWFyYnkoKSkge1xuICAgICAgICB0aGlzLnN5bmNQbGF5ZXJUcmFuc2Zvcm0oKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHAud2VhcG9uICE9PSAnbm9uZScpIHtcbiAgICAgICAgdGhpcy5zdGFydFdlYXBvblN3aW5nKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBuZXh0U3RlcCA9IHAuY29tYm9XaW5kb3cgPiAwID8gKChwLmNvbWJvU3RlcCArIDEpICUgMykgYXMgMCB8IDEgfCAyIDogMDtcbiAgICAgICAgdGhpcy5zdGFydFBsYXllckNvbWJvQXR0YWNrKG5leHRTdGVwKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3luY1BsYXllclRyYW5zZm9ybSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEdyb3VuZGVkIEp1bXBcbiAgICBpZiAoanVtcEp1c3QpIHtcbiAgICAgIHAudnkgPSA2MDU7XG4gICAgICBwLmp1bXBZID0gMjtcbiAgICAgIHAuYWN0aW9uID0gJ2p1bXAnO1xuICAgICAgcC5hdHRhY2tIaXRBcHBsaWVkID0gZmFsc2U7XG4gICAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnanVtcCcsIDAuNTUpO1xuICAgICAgcGxheVNjYWxlZEFuaW0ocC5zcHJpdGUsICdoZXJvX2p1bXBfdXBfYW5pbScsICdoZXJvX2p1bXAnLCBmYWxzZSk7XG4gICAgICB0aGlzLnN5bmNQbGF5ZXJUcmFuc2Zvcm0oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBHcm91bmRlZCBNb3ZlbWVudFxuICAgIGlmIChkaXJYICE9PSAwIHx8IGRpclogIT09IDApIHtcbiAgICAgIGlmIChkaXJYICE9PSAwKSBwLmZhY2luZyA9IGRpclggPiAwID8gMSA6IC0xO1xuICAgICAgY29uc3Qgc3BkWCA9IDI4NTtcbiAgICAgIGNvbnN0IHNwZFogPSAxNzU7XG4gICAgICBwLnggKz0gZGlyWCAqIHNwZFggKiBkdDtcbiAgICAgIHAuZ3JvdW5kWSArPSBkaXJaICogc3BkWiAqIGR0O1xuICAgICAgcC5hY3Rpb24gPSAnd2Fsayc7XG4gICAgICBwbGF5U2NhbGVkQW5pbShwLnNwcml0ZSwgJ2hlcm9fd2Fsa19hbmltJywgJ2hlcm9fd2FsaycsIHRydWUpO1xuXG4gICAgICAvLyBDaGVjayBjbG9zZSBncmFwcGxlIGluaXRpYXRpb24gd2hlbiB3YWxraW5nIHN0cmFpZ2h0IGludG8gYSBub24tYm9zcyBwdW5rXG4gICAgICBpZiAoZGlyWCAhPT0gMCAmJiBwLndlYXBvbiA9PT0gJ25vbmUnKSB7XG4gICAgICAgIGNvbnN0IGdyYWJDYW5kaWRhdGUgPSB0aGlzLmVuZW1pZXMuZmluZChcbiAgICAgICAgICAoZSkgPT5cbiAgICAgICAgICAgIGUua2luZCAhPT0gJ2Jvc3MnICYmXG4gICAgICAgICAgICBlLmhwID4gMCAmJlxuICAgICAgICAgICAgZS5qdW1wWSA9PT0gMCAmJlxuICAgICAgICAgICAgKGUuYWN0aW9uID09PSAnaWRsZScgfHwgZS5hY3Rpb24gPT09ICd3YWxrJyB8fCBlLmFjdGlvbiA9PT0gJ2h1cnQnKSAmJlxuICAgICAgICAgICAgTWF0aC5hYnMoZS54IC0gcC54KSA8IDQyICYmXG4gICAgICAgICAgICBNYXRoLmFicyhlLmdyb3VuZFkgLSBwLmdyb3VuZFkpIDwgMjIgJiZcbiAgICAgICAgICAgIE1hdGguc2lnbihlLnggLSBwLngpID09PSBwLmZhY2luZ1xuICAgICAgICApO1xuICAgICAgICBpZiAoZ3JhYkNhbmRpZGF0ZSkge1xuICAgICAgICAgIHRoaXMuZW5nYWdlR3JhYihncmFiQ2FuZGlkYXRlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBwLmFjdGlvbiA9ICdpZGxlJztcbiAgICAgIHAuc3ByaXRlLmFuaW1zLnN0b3AoKTtcbiAgICAgIGlmIChwLndlYXBvbiAhPT0gJ25vbmUnKSB7XG4gICAgICAgIGFwcGx5VGV4dHVyZUFuZFNjYWxlKHAuc3ByaXRlLCAnaGVyb19waXBlJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhcHBseVRleHR1cmVBbmRTY2FsZShwLnNwcml0ZSwgJ2hlcm9faWRsZScpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuY2xhbXBQbGF5ZXJCb3VuZHMoKTtcbiAgICB0aGlzLnN5bmNQbGF5ZXJUcmFuc2Zvcm0oKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xhbXBQbGF5ZXJCb3VuZHMoKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIGNvbnN0IG1pblggPSB0aGlzLmNhbU1pblggKyA0MjtcbiAgICBjb25zdCBtYXhYID0gdGhpcy5jYW1NYXhYIC0gNDI7XG4gICAgcC54ID0gUGhhc2VyLk1hdGguQ2xhbXAocC54LCBtaW5YLCBtYXhYKTtcbiAgICBwLmdyb3VuZFkgPSBQaGFzZXIuTWF0aC5DbGFtcChwLmdyb3VuZFksIExBTkVfWV9NSU4sIExBTkVfWV9NQVgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jUGxheWVyVHJhbnNmb3JtKCk6IHZvaWQge1xuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcjtcbiAgICBwLnNwcml0ZS5zZXRQb3NpdGlvbihwLngsIHAuZ3JvdW5kWSAtIHAuanVtcFkpO1xuICAgIHAuc3ByaXRlLnNldEZsaXBYKHAuZmFjaW5nIDwgMCk7XG4gICAgcC5zcHJpdGUuc2V0RGVwdGgocC5ncm91bmRZKTtcblxuICAgIHAuc2hhZG93LnNldFBvc2l0aW9uKHAueCwgcC5ncm91bmRZKTtcbiAgICBjb25zdCBzaGFkb3dTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKDEgLSBwLmp1bXBZIC8gMjYwLCAwLjQ1LCAxKTtcbiAgICBwLnNoYWRvdy5zZXRTY2FsZShzaGFkb3dTY2FsZSwgc2hhZG93U2NhbGUgKiAwLjkpO1xuICAgIHAuc2hhZG93LnNldERlcHRoKHAuZ3JvdW5kWSAtIDEpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRIaXRDaGVja1RocmVzaG9sZChhY3Rpb246IEZpZ2h0ZXJBY3Rpb24pOiBudW1iZXIge1xuICAgIHN3aXRjaCAoYWN0aW9uKSB7XG4gICAgICBjYXNlICdhdHRhY2sxJzpcbiAgICAgICAgcmV0dXJuIDAuMTc7XG4gICAgICBjYXNlICdhdHRhY2syJzpcbiAgICAgICAgcmV0dXJuIDAuMTk7XG4gICAgICBjYXNlICdhdHRhY2szJzpcbiAgICAgICAgcmV0dXJuIDAuMjQ7XG4gICAgICBjYXNlICd3ZWFwb25fc3dpbmcnOlxuICAgICAgICByZXR1cm4gMC4yMjtcbiAgICAgIGNhc2UgJ3NwZWNpYWwnOlxuICAgICAgICByZXR1cm4gMC4zMDtcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiAwLjE0O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRQbGF5ZXJDb21ib0F0dGFjayhzdGVwOiAwIHwgMSB8IDIpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgcC5jb21ib1N0ZXAgPSBzdGVwO1xuICAgIHAuY29tYm9CdWZmZXIgPSBmYWxzZTtcbiAgICBwLmF0dGFja0hpdEFwcGxpZWQgPSBmYWxzZTtcbiAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnc3dpbmcnLCAwLjU1KTtcblxuICAgIGlmIChzdGVwID09PSAwKSB7XG4gICAgICBwLmFjdGlvbiA9ICdhdHRhY2sxJztcbiAgICAgIHAuYWN0aW9uVGltZXIgPSAwLjIyO1xuICAgICAgcGxheVNjYWxlZEFuaW0ocC5zcHJpdGUsICdoZXJvX2phYl9hbmltJywgJ2hlcm9fY29tYm8nLCBmYWxzZSk7XG4gICAgfSBlbHNlIGlmIChzdGVwID09PSAxKSB7XG4gICAgICBwLmFjdGlvbiA9ICdhdHRhY2syJztcbiAgICAgIHAuYWN0aW9uVGltZXIgPSAwLjI2O1xuICAgICAgcGxheVNjYWxlZEFuaW0ocC5zcHJpdGUsICdoZXJvX2Nyb3NzX2FuaW0nLCAnaGVyb19jb21ibycsIGZhbHNlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcC5hY3Rpb24gPSAnYXR0YWNrMyc7XG4gICAgICBwLmFjdGlvblRpbWVyID0gMC4zODtcbiAgICAgIHBsYXlTY2FsZWRBbmltKHAuc3ByaXRlLCAnaGVyb19raWNrX2FuaW0nLCAnaGVyb19jb21ibycsIGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0V2VhcG9uU3dpbmcoKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIHAuYWN0aW9uID0gJ3dlYXBvbl9zd2luZyc7XG4gICAgcC5hY3Rpb25UaW1lciA9IDAuMzQ7XG4gICAgcC5hdHRhY2tIaXRBcHBsaWVkID0gZmFsc2U7XG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3N3aW5nJywgMC42NSk7XG4gICAgcGxheVNjYWxlZEFuaW0ocC5zcHJpdGUsICdoZXJvX3BpcGVfc3dpbmdfYW5pbScsICdoZXJvX3BpcGVfc3dpbmcnLCBmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0U3BlY2lhbE1vdmUoKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIHAuaHAgPSBNYXRoLm1heCgxLCBwLmhwIC0gMTApO1xuICAgIHAuYWN0aW9uID0gJ3NwZWNpYWwnO1xuICAgIHAuYWN0aW9uVGltZXIgPSAwLjQyO1xuICAgIHAuaW52dWxuVGltZXIgPSAwLjU1O1xuICAgIHAuYXR0YWNrSGl0QXBwbGllZCA9IGZhbHNlO1xuICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdzcGVjaWFsJywgMC43Mik7XG4gICAgcGxheVNjYWxlZEFuaW0ocC5zcHJpdGUsICdoZXJvX2tpY2tfYW5pbScsICdoZXJvX2NvbWJvJywgZmFsc2UpO1xuXG4gICAgLy8gRXhwYW5kaW5nIG5lb24gY3lhbiBzaG9ja3dhdmUgcmluZyBvbiB0aGUgZ3JvdW5kXG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZShwLngsIHAuZ3JvdW5kWSAtIDQwLCAyNiwgMHgzOGY4ZmYsIDAuMzUpLnNldFN0cm9rZVN0eWxlKDQsIDB4MzhmOGZmKS5zZXREZXB0aChwLmdyb3VuZFkgKyA1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgIHNjYWxlWDogNC41LFxuICAgICAgc2NhbGVZOiAyLjIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAzNjAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaW5nLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbChwLngsIHAuZ3JvdW5kWSAtIDE3MCwgJ1x1MzBCNVx1MzBBNFx1MzBBRlx1MzBFRFx1MzBGM1x1MzBGQlx1MzBENlx1MzBFQ1x1MzBBNFx1MzBBRlx1RkYwMScsICcjMzhmOGZmJyk7XG4gIH1cblxuICBwcml2YXRlIGVuZ2FnZUdyYWIoZW5lbXk6IEVuZW15RW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIHAuYWN0aW9uID0gJ2dyYWInO1xuICAgIHAuYWN0aW9uVGltZXIgPSAxLjM1O1xuICAgIHAuZ3JhYlRhcmdldCA9IGVuZW15O1xuICAgIHAuZ3JhYkhpdHMgPSAwO1xuICAgIGVuZW15LmFjdGlvbiA9ICdodXJ0JztcbiAgICBlbmVteS5hY3Rpb25UaW1lciA9IDEuNDtcbiAgICBwLnNwcml0ZS5hbmltcy5zdG9wKCk7XG4gICAgYXBwbHlUZXh0dXJlQW5kU2NhbGUocC5zcHJpdGUsICdoZXJvX2dyYWInKTtcbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZUdyYWJLbmVlKHRhcmdldDogRW5lbXlFbnRpdHkpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgcC5ncmFiSGl0cyArPSAxO1xuICAgIHAuYWN0aW9uID0gJ2dyYWJfa25lZSc7XG4gICAgcC5hY3Rpb25UaW1lciA9IDAuMjI7XG4gICAgcC5hdHRhY2tIaXRBcHBsaWVkID0gdHJ1ZTtcbiAgICBhcHBseVRleHR1cmVBbmRTY2FsZShwLnNwcml0ZSwgJ2hlcm9fZ3JhYicpO1xuICAgIGNvbnN0IGlzRmluaXNoZXIgPSBwLmdyYWJIaXRzID49IDI7XG4gICAgdGhpcy5hcHBseUhpdFRvRW5lbXkodGFyZ2V0LCBpc0ZpbmlzaGVyID8gMjIgOiAxNiwgaXNGaW5pc2hlciwgJ2tuZWUnKTtcbiAgICBpZiAoaXNGaW5pc2hlciB8fCB0YXJnZXQuaHAgPD0gMCkge1xuICAgICAgcC5ncmFiVGFyZ2V0ID0gbnVsbDtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gUmV0dXJuIHNtb290aGx5IHRvIGdyYWIgYWZ0ZXIga25lZVxuICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDE4MCwgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBwLmdyYWJUYXJnZXQgPT09IHRhcmdldCAmJiB0YXJnZXQuaHAgPiAwKSB7XG4gICAgICAgICAgcC5hY3Rpb24gPSAnZ3JhYic7XG4gICAgICAgICAgcC5hY3Rpb25UaW1lciA9IDAuOTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBleGVjdXRlVGhyb3codGFyZ2V0OiBFbmVteUVudGl0eSk6IHZvaWQge1xuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcjtcbiAgICBjb25zdCB0aHJvd0RpciA9IC1wLmZhY2luZyBhcyAxIHwgLTE7XG4gICAgcC5mYWNpbmcgPSB0aHJvd0RpcjtcbiAgICBwLmFjdGlvbiA9ICd0aHJvdyc7XG4gICAgcC5hY3Rpb25UaW1lciA9IDAuMzI7XG4gICAgcC5hdHRhY2tIaXRBcHBsaWVkID0gdHJ1ZTtcbiAgICBwLmludnVsblRpbWVyID0gMC40O1xuICAgIHAuZ3JhYlRhcmdldCA9IG51bGw7XG4gICAgYXBwbHlUZXh0dXJlQW5kU2NhbGUocC5zcHJpdGUsICdoZXJvX2dyYWInKTtcblxuICAgIHRhcmdldC5hY3Rpb24gPSAna25vY2tkb3duJztcbiAgICB0YXJnZXQua25vY2tkb3duVGltZXIgPSAxLjE7XG4gICAgdGFyZ2V0Lmp1bXBZID0gMjQ7XG4gICAgdGFyZ2V0LnZ5ID0gMzIwO1xuICAgIHRhcmdldC52eCA9IHRocm93RGlyICogNDUwO1xuICAgIHRhcmdldC50aHJvd25CeVBsYXllciA9IHRydWU7XG4gICAgdGFyZ2V0LmZhY2luZyA9ICgtdGhyb3dEaXIpIGFzIDEgfCAtMTtcblxuICAgIHRoaXMuYXBwbHlIaXRUb0VuZW15KHRhcmdldCwgMjgsIHRydWUsICd0aHJvdycpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKHAueCwgcC5ncm91bmRZIC0gMTc1LCAnXHU0RTAwXHU2NzJDXHU4MENDXHU4Q0EwXHUzMDQ0XHVGRjAxJywgJyNmZmQ4NGQnKTtcbiAgfVxuXG4gIHByaXZhdGUgcGVyZm9ybVBsYXllckhpdENoZWNrKGFjdGlvbjogRmlnaHRlckFjdGlvbik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcjtcbiAgICBjb25zdCBpc1NwZWNpYWwgPSBhY3Rpb24gPT09ICdzcGVjaWFsJztcbiAgICBjb25zdCBpc1dlYXBvbiA9IGFjdGlvbiA9PT0gJ3dlYXBvbl9zd2luZyc7XG4gICAgY29uc3QgaXNKdW1wS2ljayA9IGFjdGlvbiA9PT0gJ2p1bXBfa2ljayc7XG4gICAgY29uc3QgaXNGaW5pc2hlciA9IGFjdGlvbiA9PT0gJ2F0dGFjazMnO1xuXG4gICAgY29uc3QgcmVhY2hYID0gaXNTcGVjaWFsID8gMTM1IDogaXNXZWFwb24gPyAxMjQgOiBpc0p1bXBLaWNrID8gOTYgOiA5MjtcbiAgICBjb25zdCByZWFjaFogPSBpc1NwZWNpYWwgPyA1NiA6IEhJVF9aX1RPTEVSQU5DRTtcbiAgICBjb25zdCBiYXNlRG1nID0gaXNTcGVjaWFsXG4gICAgICA/IDMwXG4gICAgICA6IGlzV2VhcG9uXG4gICAgICAgID8gcC53ZWFwb24gPT09ICdiYXRvbidcbiAgICAgICAgICA/IDMyXG4gICAgICAgICAgOiAyNlxuICAgICAgICA6IGlzRmluaXNoZXJcbiAgICAgICAgICA/IDI0XG4gICAgICAgICAgOiBpc0p1bXBLaWNrXG4gICAgICAgICAgICA/IDIyXG4gICAgICAgICAgICA6IGFjdGlvbiA9PT0gJ2F0dGFjazInXG4gICAgICAgICAgICAgID8gMTZcbiAgICAgICAgICAgICAgOiAxMztcblxuICAgIGxldCBoaXRTb21ldGhpbmcgPSBmYWxzZTtcblxuICAgIC8vIENoZWNrIGJyZWFrYWJsZSBzdHJlZXQgcHJvcHMgZmlyc3RcbiAgICBmb3IgKGNvbnN0IHByb3Agb2YgdGhpcy5wcm9wcykge1xuICAgICAgaWYgKHByb3AuYnJva2VuKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGR4ID0gcHJvcC54IC0gcC54O1xuICAgICAgY29uc3QgZHogPSBNYXRoLmFicyhwcm9wLmdyb3VuZFkgLSBwLmdyb3VuZFkpO1xuICAgICAgY29uc3QgaW5Gcm9udCA9IGlzU3BlY2lhbCB8fCBkeCAqIHAuZmFjaW5nID49IC0xODtcbiAgICAgIGlmIChpbkZyb250ICYmIE1hdGguYWJzKGR4KSA8PSByZWFjaFggJiYgZHogPD0gcmVhY2haKSB7XG4gICAgICAgIHRoaXMuZGFtYWdlUHJvcChwcm9wKTtcbiAgICAgICAgaGl0U29tZXRoaW5nID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayBlbmVtaWVzXG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgaWYgKGUuaHAgPD0gMCB8fCBlLmFjdGlvbiA9PT0gJ2tub2NrZG93bicgfHwgZS5hY3Rpb24gPT09ICdkZWFkJykgY29udGludWU7XG4gICAgICBjb25zdCBkeCA9IGUueCAtIHAueDtcbiAgICAgIGNvbnN0IGR6ID0gTWF0aC5hYnMoZS5ncm91bmRZIC0gcC5ncm91bmRZKTtcbiAgICAgIGNvbnN0IGluRnJvbnQgPSBpc1NwZWNpYWwgfHwgZHggKiBwLmZhY2luZyA+PSAtMjI7XG4gICAgICBpZiAoIWluRnJvbnQgfHwgTWF0aC5hYnMoZHgpID4gcmVhY2hYIHx8IGR6ID4gcmVhY2haKSBjb250aW51ZTtcblxuICAgICAgLy8gQm9zcyBjb3VudGVyIHN0YW5jZSBjaGVjayFcbiAgICAgIGlmIChlLmtpbmQgPT09ICdib3NzJyAmJiBlLmFjdGlvbiA9PT0gJ2NvdW50ZXInKSB7XG4gICAgICAgIGNvbnN0IGhpdEZyb21Gcm9udCA9IE1hdGguc2lnbihwLnggLSBlLngpID09PSBlLmZhY2luZztcbiAgICAgICAgY29uc3QgYnJlYWtzQ291bnRlciA9IGlzU3BlY2lhbCB8fCBpc0p1bXBLaWNrIHx8IGlzV2VhcG9uIHx8ICFoaXRGcm9tRnJvbnQ7XG4gICAgICAgIGlmIChicmVha3NDb3VudGVyKSB7XG4gICAgICAgICAgZS5hY3Rpb24gPSAnaHVydCc7XG4gICAgICAgICAgZS5jb3VudGVyVGltZXIgPSAwO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKGUueCwgZS5ncm91bmRZIC0gMTkwLCAnXHU4OThCXHU1MjA3XHUzMDhBXHU1RDI5XHUzMDU3XHVGRjAxJywgJyMzOGY4ZmYnKTtcbiAgICAgICAgICB0aGlzLmFwcGx5SGl0VG9FbmVteShlLCBNYXRoLnJvdW5kKGJhc2VEbWcgKiAxLjM1KSwgdHJ1ZSwgaXNXZWFwb24gPyAncGlwZScgOiAnaGVhdnknKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBCb3NzIHBhcnJpZXMgYmFzaWMgZnJvbnRhbCBwdW5jaCFcbiAgICAgICAgICB0aGlzLnRyaWdnZXJCb3NzQ291bnRlckF0dGFjayhlKTtcbiAgICAgICAgfVxuICAgICAgICBoaXRTb21ldGhpbmcgPSB0cnVlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qga2luZFRhZyA9IGlzV2VhcG9uXG4gICAgICAgID8gJ3BpcGUnXG4gICAgICAgIDogaXNGaW5pc2hlciB8fCBpc0p1bXBLaWNrIHx8IGlzU3BlY2lhbFxuICAgICAgICAgID8gJ2hlYXZ5J1xuICAgICAgICAgIDogJ2xpZ2h0JztcbiAgICAgIHRoaXMuYXBwbHlIaXRUb0VuZW15KGUsIGJhc2VEbWcsIGlzRmluaXNoZXIgfHwgaXNKdW1wS2ljayB8fCBpc1NwZWNpYWwgfHwgaXNXZWFwb24sIGtpbmRUYWcpO1xuICAgICAgaGl0U29tZXRoaW5nID0gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBDb25zdW1lIHdlYXBvbiBkdXJhYmlsaXR5IG9uY2UgcGVyIHN3aW5nIHRoYXQgaGl0c1xuICAgIGlmIChoaXRTb21ldGhpbmcgJiYgaXNXZWFwb24gJiYgcC53ZWFwb24gIT09ICdub25lJykge1xuICAgICAgcC53ZWFwb25Vc2VzIC09IDE7XG4gICAgICBpZiAocC53ZWFwb25Vc2VzIDw9IDApIHtcbiAgICAgICAgcC53ZWFwb24gPSAnbm9uZSc7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKHAueCwgcC5ncm91bmRZIC0gMTY1LCAnXHU2QjY2XHU1NjY4XHU3ODM0XHU2NDBEXHVGRjAxJywgJyNmZjgwODAnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gaGl0U29tZXRoaW5nO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQm9zc0NvdW50ZXJBdHRhY2soYm9zczogRW5lbXlFbnRpdHkpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgYm9zcy5jb3VudGVyVGltZXIgPSAwO1xuICAgIGJvc3MuYWN0aW9uID0gJ2F0dGFjazInO1xuICAgIGJvc3MuYWN0aW9uVGltZXIgPSAwLjQyO1xuICAgIGJvc3MuYXR0YWNrSGl0QXBwbGllZCA9IHRydWU7XG4gICAgYm9zcy5mYWNpbmcgPSBwLnggPj0gYm9zcy54ID8gMSA6IC0xO1xuICAgIHBsYXlTY2FsZWRBbmltKGJvc3Muc3ByaXRlLCAnYm9zc19raWNrX2FuaW0nLCAnYm9zc19jb21ibycsIGZhbHNlKTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbChib3NzLngsIGJvc3MuZ3JvdW5kWSAtIDE5NSwgJ1x1ODk4Qlx1NTIwN1x1MzA4QVx1NTNDRFx1NjQ4M1x1RkYwMScsICcjZmYzODY0Jyk7XG4gICAgdGhpcy5kYW1hZ2VQbGF5ZXIoMTQsIGJvc3MuZmFjaW5nKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlIaXRUb0VuZW15KFxuICAgIGU6IEVuZW15RW50aXR5LFxuICAgIGRtZzogbnVtYmVyLFxuICAgIGtub2NrZG93bjogYm9vbGVhbixcbiAgICBoaXRUeXBlOiAnbGlnaHQnIHwgJ2hlYXZ5JyB8ICdwaXBlJyB8ICdrbmVlJyB8ICd0aHJvdydcbiAgKTogdm9pZCB7XG4gICAgZS5ocCA9IE1hdGgubWF4KDAsIGUuaHAgLSBkbWcpO1xuICAgIGUuZmxhc2hUaW1lciA9IDAuMTI7XG4gICAgZS5zcHJpdGUuc2V0VGludCgweGZmZmZmZikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICB0aGlzLmxhc3RUYXJnZXRFbmVteSA9IGU7XG5cbiAgICB0aGlzLmNvbWJvQ291bnQgKz0gMTtcbiAgICB0aGlzLmNvbWJvVGltZXIgPSAyLjQ7XG4gICAgY29uc3Qgc2NvcmVHYWluID0gZG1nICogMTAgKyAodGhpcy5jb21ib0NvdW50ID49IDMgPyB0aGlzLmNvbWJvQ291bnQgKiAxNSA6IDApO1xuICAgIHRoaXMuYWRkU2NvcmUoc2NvcmVHYWluKTtcblxuICAgIC8vIEhpdC1zdG9wICsgY2FtZXJhIHNoYWtlICsgc3BhcmtzXG4gICAgdGhpcy5oaXRTdG9wVGltZXIgPSBoaXRUeXBlID09PSAnbGlnaHQnID8gMC4wNDUgOiAwLjA4O1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKGhpdFR5cGUgPT09ICdsaWdodCcgPyA3NSA6IDEzMCwgaGl0VHlwZSA9PT0gJ2xpZ2h0JyA/IDAuMDA0IDogMC4wMDkpO1xuXG4gICAgY29uc3Qgc3BhcmtDb2xvciA9XG4gICAgICB0aGlzLnBsYXllci53ZWFwb24gPT09ICdiYXRvbidcbiAgICAgICAgPyAweDM4ZjhmZlxuICAgICAgICA6IGhpdFR5cGUgPT09ICdwaXBlJ1xuICAgICAgICAgID8gMHhmZmU0NWVcbiAgICAgICAgICA6IGhpdFR5cGUgPT09ICdoZWF2eSdcbiAgICAgICAgICAgID8gMHhmZjRmZDhcbiAgICAgICAgICAgIDogMHhmZmQyNGQ7XG4gICAgdGhpcy5zcGF3blNwYXJrcyhlLngsIGUuZ3JvdW5kWSAtIDk1LCBzcGFya0NvbG9yLCBoaXRUeXBlID09PSAnbGlnaHQnID8gOCA6IDE0KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbChcbiAgICAgIGUueCxcbiAgICAgIGUuZ3JvdW5kWSAtIDE0NSxcbiAgICAgIGhpdFR5cGUgPT09ICdwaXBlJyA/IGBcdTc1REJcdTYwNjggLSR7ZG1nfSFgIDogYC0ke2RtZ31gLFxuICAgICAgaGl0VHlwZSA9PT0gJ2xpZ2h0JyA/ICcjZmZmZmZmJyA6ICcjZmZkODRkJ1xuICAgICk7XG5cbiAgICBpZiAoaGl0VHlwZSA9PT0gJ3BpcGUnKSBhdWRpb01hbmFnZXIucGxheVNmeCgnaGl0X3BpcGUnLCAwLjcyKTtcbiAgICBlbHNlIGlmIChoaXRUeXBlID09PSAnbGlnaHQnKSBhdWRpb01hbmFnZXIucGxheVNmeCgnaGl0X2xpZ2h0JywgMC42NSk7XG4gICAgZWxzZSBhdWRpb01hbmFnZXIucGxheVNmeCgnaGl0X2hlYXZ5JywgMC43NSk7XG5cbiAgICBpZiAoZS5ocCA8PSAwKSB7XG4gICAgICB0aGlzLmhhbmRsZUVuZW15S08oZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcHVzaERpciA9IHRoaXMucGxheWVyLmZhY2luZztcbiAgICBpZiAoa25vY2tkb3duKSB7XG4gICAgICBlLmFjdGlvbiA9ICdrbm9ja2Rvd24nO1xuICAgICAgZS5rbm9ja2Rvd25UaW1lciA9IGUua2luZCA9PT0gJ2Jvc3MnID8gMC42NSA6IDAuOTU7XG4gICAgICBpZiAoaGl0VHlwZSAhPT0gJ3Rocm93Jykge1xuICAgICAgICBlLnZ4ID0gcHVzaERpciAqIChlLmtpbmQgPT09ICdib3NzJyA/IDE4NSA6IDI1MCk7XG4gICAgICAgIGUudnkgPSAyMzA7XG4gICAgICAgIGUuanVtcFkgPSBNYXRoLm1heChlLmp1bXBZLCA0KTtcbiAgICAgIH1cbiAgICAgIGlmIChlLmtpbmQgIT09ICdib3NzJykge1xuICAgICAgICBwbGF5U2NhbGVkQW5pbShlLnNwcml0ZSwgJ3B1bmtfa25vY2tkb3duX2FuaW0nLCAncHVua19odXJ0JywgZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZS5zcHJpdGUuYW5pbXMuc3RvcCgpO1xuICAgICAgICBhcHBseVRleHR1cmVBbmRTY2FsZShlLnNwcml0ZSwgJ2Jvc3NfaWRsZScpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBlLmFjdGlvbiA9ICdodXJ0JztcbiAgICAgIGUuYWN0aW9uVGltZXIgPSAwLjI4O1xuICAgICAgZS54ICs9IHB1c2hEaXIgKiAxNDtcbiAgICAgIGlmIChlLmtpbmQgIT09ICdib3NzJykge1xuICAgICAgICBwbGF5U2NhbGVkQW5pbShlLnNwcml0ZSwgJ3B1bmtfaHVydF9hbmltJywgJ3B1bmtfaHVydCcsIGZhbHNlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGUuc3ByaXRlLmFuaW1zLnN0b3AoKTtcbiAgICAgICAgYXBwbHlUZXh0dXJlQW5kU2NhbGUoZS5zcHJpdGUsICdib3NzX2lkbGUnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUVuZW15S08oZTogRW5lbXlFbnRpdHkpOiB2b2lkIHtcbiAgICBhdWRpb01hbmFnZXIucGxheVNmeCgna28nLCAwLjc1KTtcbiAgICB0aGlzLmFkZFNjb3JlKGUua2luZCA9PT0gJ2Jvc3MnID8gMjAwMCA6IGUua2luZCA9PT0gJ3BpcGVfcHVuaycgPyA0MDAgOiAyNTApO1xuICAgIGUuYWN0aW9uID0gJ2RlYWQnO1xuICAgIGUua25vY2tkb3duVGltZXIgPSAwLjk7XG4gICAgZS52eCA9IHRoaXMucGxheWVyLmZhY2luZyAqIDI2MDtcbiAgICBlLnZ5ID0gMjYwO1xuICAgIGUuanVtcFkgPSBNYXRoLm1heChlLmp1bXBZLCA0KTtcbiAgICBlLnRocm93bkJ5UGxheWVyID0gZmFsc2U7XG5cbiAgICBpZiAoZS5raW5kID09PSAncGlwZV9wdW5rJyAmJiAhZS5oYXNEcm9wcGVkV2VhcG9uKSB7XG4gICAgICBlLmhhc0Ryb3BwZWRXZWFwb24gPSB0cnVlO1xuICAgICAgdGhpcy5zcGF3blBpY2t1cCgncGlwZScsIGUueCwgZS5ncm91bmRZKTtcbiAgICB9XG5cbiAgICBpZiAoZS5raW5kICE9PSAnYm9zcycpIHtcbiAgICAgIHBsYXlTY2FsZWRBbmltKGUuc3ByaXRlLCAncHVua19rbm9ja2Rvd25fYW5pbScsICdwdW5rX2h1cnQnLCBmYWxzZSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbChlLngsIGUuZ3JvdW5kWSAtIDE2MCwgJ1x1NjQ4M1x1NzgzNFx1RkYwMScsICcjZmY1MmQ5Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEJvc3MgS08hXG4gICAgICB0aGlzLmhpdFN0b3BUaW1lciA9IDAuMTY7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5mbGFzaCgzMjAsIDI1NSwgMjU1LCAyNTUpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nTGFiZWwoZS54LCBlLmdyb3VuZFkgLSAxOTAsICdCT1NTIFx1NjQ4M1x1NzgzNFx1RkYwMVx1RkYwMScsICcjZmZkODRkJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFbmVtaWVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5lbmVtaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBlID0gdGhpcy5lbmVtaWVzW2ldO1xuXG4gICAgICBpZiAoZS5mbGFzaFRpbWVyID4gMCkge1xuICAgICAgICBlLmZsYXNoVGltZXIgLT0gZHQ7XG4gICAgICAgIGlmIChlLmZsYXNoVGltZXIgPD0gMCkge1xuICAgICAgICAgIGUuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChlLmF1cmFSaW5nKSB7XG4gICAgICAgIGUuYXVyYVJpbmcuc2V0UG9zaXRpb24oZS54LCBlLmdyb3VuZFkgLSA5NSk7XG4gICAgICAgIGUuYXVyYVJpbmcuc2V0VmlzaWJsZShlLmFjdGlvbiA9PT0gJ2NvdW50ZXInKTtcbiAgICAgIH1cblxuICAgICAgLy8gQWlyYm9ybmUgLyBrbm9ja2JhY2sgcGh5c2ljc1xuICAgICAgaWYgKGUuanVtcFkgPiAwIHx8IGUudnkgIT09IDApIHtcbiAgICAgICAgZS52eSAtPSAxMjUwICogZHQ7XG4gICAgICAgIGUuanVtcFkgKz0gZS52eSAqIGR0O1xuICAgICAgICBlLnggKz0gZS52eCAqIGR0O1xuICAgICAgICBlLnZ4ICo9IDAuOTY7XG5cbiAgICAgICAgLy8gVGhyb3duIGVuZW15IGJvd2xpbmcgY29sbGlzaW9uIGFnYWluc3Qgb3RoZXIgdGh1Z3MhXG4gICAgICAgIGlmIChlLnRocm93bkJ5UGxheWVyICYmIGUuanVtcFkgPiAyKSB7XG4gICAgICAgICAgZm9yIChjb25zdCBvdGhlciBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgICAgICAgIGlmIChvdGhlciA9PT0gZSB8fCBvdGhlci5ocCA8PSAwIHx8IG90aGVyLmFjdGlvbiA9PT0gJ2tub2NrZG93bicgfHwgb3RoZXIuYWN0aW9uID09PSAnZGVhZCcpIGNvbnRpbnVlO1xuICAgICAgICAgICAgaWYgKE1hdGguYWJzKG90aGVyLnggLSBlLngpIDwgNTUgJiYgTWF0aC5hYnMob3RoZXIuZ3JvdW5kWSAtIGUuZ3JvdW5kWSkgPCA0Mikge1xuICAgICAgICAgICAgICB0aGlzLmFwcGx5SGl0VG9FbmVteShvdGhlciwgMjAsIHRydWUsICdoZWF2eScpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChlLmp1bXBZIDw9IDApIHtcbiAgICAgICAgICBlLmp1bXBZID0gMDtcbiAgICAgICAgICBlLnZ5ID0gMDtcbiAgICAgICAgICBlLnZ4ID0gMDtcbiAgICAgICAgICBlLnRocm93bkJ5UGxheWVyID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgZS54ID0gUGhhc2VyLk1hdGguQ2xhbXAoZS54LCB0aGlzLmNhbU1pblggKyAzNSwgdGhpcy5jYW1NYXhYIC0gMzUpO1xuICAgICAgZS5ncm91bmRZID0gUGhhc2VyLk1hdGguQ2xhbXAoZS5ncm91bmRZLCBMQU5FX1lfTUlOLCBMQU5FX1lfTUFYKTtcblxuICAgICAgLy8gRGVhZCBjbGVhbnVwIGZhZGVcbiAgICAgIGlmIChlLmFjdGlvbiA9PT0gJ2RlYWQnKSB7XG4gICAgICAgIGUua25vY2tkb3duVGltZXIgLT0gZHQ7XG4gICAgICAgIGlmIChlLmtub2NrZG93blRpbWVyIDwgMC40KSB7XG4gICAgICAgICAgZS5zcHJpdGUuc2V0QWxwaGEoTWF0aC5tYXgoMCwgZS5rbm9ja2Rvd25UaW1lciAvIDAuNCkpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChlLmtub2NrZG93blRpbWVyIDw9IDApIHtcbiAgICAgICAgICBlLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgICAgZS5zaGFkb3cuZGVzdHJveSgpO1xuICAgICAgICAgIGUuYXVyYVJpbmc/LmRlc3Ryb3koKTtcbiAgICAgICAgICBpZiAodGhpcy5sYXN0VGFyZ2V0RW5lbXkgPT09IGUpIHRoaXMubGFzdFRhcmdldEVuZW15ID0gbnVsbDtcbiAgICAgICAgICB0aGlzLmVuZW1pZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3luY0VuZW15VHJhbnNmb3JtKGUpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gS25vY2tkb3duIC0+IEdldHVwXG4gICAgICBpZiAoZS5hY3Rpb24gPT09ICdrbm9ja2Rvd24nKSB7XG4gICAgICAgIGUua25vY2tkb3duVGltZXIgLT0gZHQ7XG4gICAgICAgIGlmIChlLmtub2NrZG93blRpbWVyIDw9IDAgJiYgZS5qdW1wWSA9PT0gMCkge1xuICAgICAgICAgIGUuYWN0aW9uID0gJ2dldHVwJztcbiAgICAgICAgICBlLmFjdGlvblRpbWVyID0gMC4zODtcbiAgICAgICAgICBpZiAoZS5raW5kICE9PSAnYm9zcycpIHtcbiAgICAgICAgICAgIHBsYXlTY2FsZWRBbmltKGUuc3ByaXRlLCAncHVua19nZXR1cF9hbmltJywgJ3B1bmtfaHVydCcsIGZhbHNlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zeW5jRW5lbXlUcmFuc2Zvcm0oZSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoZS5hY3Rpb24gPT09ICdnZXR1cCcgfHwgZS5hY3Rpb24gPT09ICdodXJ0Jykge1xuICAgICAgICBlLmFjdGlvblRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoZS5hY3Rpb25UaW1lciA8PSAwKSB7XG4gICAgICAgICAgZS5hY3Rpb24gPSAnaWRsZSc7XG4gICAgICAgICAgZS5haUNvb2xkb3duID0gMC4yNTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnN5bmNFbmVteVRyYW5zZm9ybShlKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIEJvc3MgY291bnRlciBzdGFuY2VcbiAgICAgIGlmIChlLmtpbmQgPT09ICdib3NzJyAmJiBlLmFjdGlvbiA9PT0gJ2NvdW50ZXInKSB7XG4gICAgICAgIGUuY291bnRlclRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoZS5jb3VudGVyVGltZXIgPD0gMCkge1xuICAgICAgICAgIGUuYWN0aW9uID0gJ2lkbGUnO1xuICAgICAgICAgIGUuY291bnRlckNvb2xkb3duID0gNC4yO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3luY0VuZW15VHJhbnNmb3JtKGUpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gRW5lbXkgYXR0YWNrIGV4ZWN1dGlvblxuICAgICAgaWYgKGUuYWN0aW9uID09PSAnYXR0YWNrMScgfHwgZS5hY3Rpb24gPT09ICdhdHRhY2syJykge1xuICAgICAgICBlLmFjdGlvblRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoIWUuYXR0YWNrSGl0QXBwbGllZCAmJiBlLmFjdGlvblRpbWVyIDw9IDAuMjApIHtcbiAgICAgICAgICBlLmF0dGFja0hpdEFwcGxpZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMucGVyZm9ybUVuZW15SGl0Q2hlY2soZSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGUuYWN0aW9uVGltZXIgPD0gMCkge1xuICAgICAgICAgIGUuYWN0aW9uID0gJ2lkbGUnO1xuICAgICAgICAgIGUuYWlDb29sZG93biA9IGUua2luZCA9PT0gJ2Jvc3MnID8gMC41NSA6IDAuOTU7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zeW5jRW5lbXlUcmFuc2Zvcm0oZSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBBSSBNb3ZlbWVudCAmIERlY2lzaW9uXG4gICAgICBpZiAoZS5haUNvb2xkb3duID4gMCkgZS5haUNvb2xkb3duIC09IGR0O1xuICAgICAgaWYgKGUuY291bnRlckNvb2xkb3duID4gMCkgZS5jb3VudGVyQ29vbGRvd24gLT0gZHQ7XG5cbiAgICAgIGNvbnN0IGR4VG9QID0gcC54IC0gZS54O1xuICAgICAgY29uc3QgZHpUb1AgPSBwLmdyb3VuZFkgLSBlLmdyb3VuZFk7XG4gICAgICBlLmZhY2luZyA9IGR4VG9QID49IDAgPyAxIDogLTE7XG5cbiAgICAgIC8vIEJvc3MgQ291bnRlciB0cmlnZ2VyIHdoZW4gcGxheWVyIGFwcHJvYWNoZXMgY2xvc2VseVxuICAgICAgaWYgKFxuICAgICAgICBlLmtpbmQgPT09ICdib3NzJyAmJlxuICAgICAgICBlLmhwIDwgZS5tYXhIcCAqIDAuODUgJiZcbiAgICAgICAgZS5jb3VudGVyQ29vbGRvd24gPD0gMCAmJlxuICAgICAgICBNYXRoLmFicyhkeFRvUCkgPCAxNjUgJiZcbiAgICAgICAgTWF0aC5hYnMoZHpUb1ApIDwgNTVcbiAgICAgICkge1xuICAgICAgICBlLmFjdGlvbiA9ICdjb3VudGVyJztcbiAgICAgICAgZS5jb3VudGVyVGltZXIgPSAxLjE1O1xuICAgICAgICBlLnNwcml0ZS5hbmltcy5zdG9wKCk7XG4gICAgICAgIGFwcGx5VGV4dHVyZUFuZFNjYWxlKGUuc3ByaXRlLCAnYm9zc19jb3VudGVyJyk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKGUueCwgZS5ncm91bmRZIC0gMTkwLCAnXHU4OThCXHU1MjA3XHUzMDhBXHU2OUNCXHUzMDQ4XHVGRjAxJywgJyNmZjM4NjQnKTtcbiAgICAgICAgdGhpcy5zeW5jRW5lbXlUcmFuc2Zvcm0oZSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBhdHRhY2tSZWFjaCA9IGUua2luZCA9PT0gJ3BpcGVfcHVuaycgPyAxMDIgOiBlLmtpbmQgPT09ICdib3NzJyA/IDk4IDogODI7XG4gICAgICBjb25zdCBvdGhlckF0dGFja2luZyA9XG4gICAgICAgIGUua2luZCAhPT0gJ2Jvc3MnICYmXG4gICAgICAgIHRoaXMuZW5lbWllcy5zb21lKChvKSA9PiBvICE9PSBlICYmIChvLmFjdGlvbiA9PT0gJ2F0dGFjazEnIHx8IG8uYWN0aW9uID09PSAnYXR0YWNrMicpKTtcblxuICAgICAgaWYgKFxuICAgICAgICAhb3RoZXJBdHRhY2tpbmcgJiZcbiAgICAgICAgZS5haUNvb2xkb3duIDw9IDAgJiZcbiAgICAgICAgTWF0aC5hYnMoZHhUb1ApIDw9IGF0dGFja1JlYWNoICYmXG4gICAgICAgIE1hdGguYWJzKGR6VG9QKSA8PSAyOCAmJlxuICAgICAgICBwLmludnVsblRpbWVyIDw9IDBcbiAgICAgICkge1xuICAgICAgICBlLmFjdGlvbiA9IGUua2luZCA9PT0gJ2Jvc3MnICYmIE1hdGgucmFuZG9tKCkgPCAwLjQ1ID8gJ2F0dGFjazInIDogJ2F0dGFjazEnO1xuICAgICAgICBlLmFjdGlvblRpbWVyID0gZS5raW5kID09PSAnYm9zcycgPyAwLjQ0IDogMC41NjtcbiAgICAgICAgZS5hdHRhY2tIaXRBcHBsaWVkID0gZmFsc2U7XG4gICAgICAgIGlmIChlLmtpbmQgPT09ICdwdW5rJykge1xuICAgICAgICAgIHBsYXlTY2FsZWRBbmltKGUuc3ByaXRlLCAncHVua19hdHRhY2tfYW5pbScsICdwdW5rX2F0dGFjaycsIGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIGlmIChlLmtpbmQgPT09ICdwaXBlX3B1bmsnKSB7XG4gICAgICAgICAgcGxheVNjYWxlZEFuaW0oZS5zcHJpdGUsICdwdW5rX3BpcGVfYXR0YWNrX2FuaW0nLCAncHVua19waXBlX2F0dGFjaycsIGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBwbGF5U2NhbGVkQW5pbShcbiAgICAgICAgICAgIGUuc3ByaXRlLFxuICAgICAgICAgICAgZS5hY3Rpb24gPT09ICdhdHRhY2syJyA/ICdib3NzX2tpY2tfYW5pbScgOiAnYm9zc19wYWxtX2FuaW0nLFxuICAgICAgICAgICAgJ2Jvc3NfY29tYm8nLFxuICAgICAgICAgICAgZmFsc2VcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3luY0VuZW15VHJhbnNmb3JtKGUpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gRmxhbmsgcG9zaXRpb25pbmcgc28gZW5lbWllcyBmYW4gb3V0IGNsZWFubHkgaW5zdGVhZCBvZiBzdGFja2luZ1xuICAgICAgY29uc3QgelNwcmVhZCA9IGUua2luZCA9PT0gJ2Jvc3MnID8gMCA6ICgoZS5pZCAlIDMpIC0gMSkgKiAxODtcbiAgICAgIGNvbnN0IHRhcmdldFggPSBwLnggKyBlLmZsYW5rU2lkZSAqIChhdHRhY2tSZWFjaCAtIDE0ICsgKGUuaWQgJSAyKSAqIDEwKTtcbiAgICAgIGNvbnN0IHRhcmdldFogPSBQaGFzZXIuTWF0aC5DbGFtcChwLmdyb3VuZFkgKyB6U3ByZWFkLCBMQU5FX1lfTUlOLCBMQU5FX1lfTUFYKTtcbiAgICAgIGNvbnN0IG1vdmVEWCA9IHRhcmdldFggLSBlLng7XG4gICAgICBjb25zdCBtb3ZlRFogPSB0YXJnZXRaIC0gZS5ncm91bmRZO1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QobW92ZURYLCBtb3ZlRFopO1xuXG4gICAgICBpZiAoZGlzdCA+IDE0KSB7XG4gICAgICAgIGNvbnN0IHNwZWVkID0gZS5raW5kID09PSAnYm9zcycgPyAxODUgOiBlLmtpbmQgPT09ICdwaXBlX3B1bmsnID8gMTI4IDogMTQyO1xuICAgICAgICBlLnggKz0gKG1vdmVEWCAvIGRpc3QpICogc3BlZWQgKiBkdDtcbiAgICAgICAgZS5ncm91bmRZICs9IChtb3ZlRFogLyBkaXN0KSAqIChzcGVlZCAqIDAuNjUpICogZHQ7XG4gICAgICAgIGUuYWN0aW9uID0gJ3dhbGsnO1xuICAgICAgICBpZiAoZS5raW5kID09PSAncHVuaycpIHtcbiAgICAgICAgICBwbGF5U2NhbGVkQW5pbShlLnNwcml0ZSwgJ3B1bmtfd2Fsa19hbmltJywgJ3B1bmtfd2FsaycsIHRydWUpO1xuICAgICAgICB9IGVsc2UgaWYgKGUua2luZCA9PT0gJ3BpcGVfcHVuaycpIHtcbiAgICAgICAgICBwbGF5U2NhbGVkQW5pbShlLnNwcml0ZSwgJ3B1bmtfcGlwZV93YWxrX2FuaW0nLCAncHVua19waXBlX3dhbGsnLCB0cnVlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBwbGF5U2NhbGVkQW5pbShlLnNwcml0ZSwgJ2Jvc3Nfd2Fsa19hbmltJywgJ2Jvc3Nfd2FsaycsIHRydWUpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBlLmFjdGlvbiA9ICdpZGxlJztcbiAgICAgICAgZS5zcHJpdGUuYW5pbXMuc3RvcCgpO1xuICAgICAgICBjb25zdCBpZGxlS2V5ID1cbiAgICAgICAgICBlLmtpbmQgPT09ICdib3NzJ1xuICAgICAgICAgICAgPyAnYm9zc19pZGxlJ1xuICAgICAgICAgICAgOiBlLmtpbmQgPT09ICdwaXBlX3B1bmsnXG4gICAgICAgICAgICAgID8gJ3B1bmtfcGlwZV9pZGxlJ1xuICAgICAgICAgICAgICA6ICdwdW5rX2lkbGUnO1xuICAgICAgICBhcHBseVRleHR1cmVBbmRTY2FsZShlLnNwcml0ZSwgaWRsZUtleSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuc3luY0VuZW15VHJhbnNmb3JtKGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGVyZm9ybUVuZW15SGl0Q2hlY2soZTogRW5lbXlFbnRpdHkpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgaWYgKHAuaW52dWxuVGltZXIgPiAwIHx8IHAuanVtcFkgPiA0OCkgcmV0dXJuO1xuICAgIGNvbnN0IGR4ID0gcC54IC0gZS54O1xuICAgIGNvbnN0IGR6ID0gTWF0aC5hYnMocC5ncm91bmRZIC0gZS5ncm91bmRZKTtcbiAgICBjb25zdCByZWFjaCA9IGUua2luZCA9PT0gJ3BpcGVfcHVuaycgPyAxMDggOiBlLmtpbmQgPT09ICdib3NzJyA/IDEwNCA6IDg2O1xuXG4gICAgaWYgKGR4ICogZS5mYWNpbmcgPj0gLTE2ICYmIE1hdGguYWJzKGR4KSA8PSByZWFjaCAmJiBkeiA8PSBISVRfWl9UT0xFUkFOQ0UpIHtcbiAgICAgIGNvbnN0IGRtZyA9IGUua2luZCA9PT0gJ2Jvc3MnID8gMTYgOiBlLmtpbmQgPT09ICdwaXBlX3B1bmsnID8gMTMgOiA5O1xuICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoZG1nLCBlLmZhY2luZyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkYW1hZ2VQbGF5ZXIoZG1nOiBudW1iZXIsIGRpcjogMSB8IC0xKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIGlmIChwLmludnVsblRpbWVyID4gMCB8fCB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBwLmhwID0gTWF0aC5tYXgoMCwgcC5ocCAtIGRtZyk7XG4gICAgcC5ncmFiVGFyZ2V0ID0gbnVsbDtcbiAgICBwLmFjdGlvbiA9ICdodXJ0JztcbiAgICBwLmFjdGlvblRpbWVyID0gMC4yNjtcbiAgICBwLmludnVsblRpbWVyID0gMC42NTtcbiAgICBwLmZsYXNoVGltZXIgPSAwLjE0O1xuICAgIHAueCA9IFBoYXNlci5NYXRoLkNsYW1wKHAueCArIGRpciAqIDIwLCB0aGlzLmNhbU1pblggKyA0MiwgdGhpcy5jYW1NYXhYIC0gNDIpO1xuICAgIHAuc3ByaXRlLmFuaW1zLnN0b3AoKTtcbiAgICBhcHBseVRleHR1cmVBbmRTY2FsZShwLnNwcml0ZSwgJ2hlcm9faHVydCcpO1xuICAgIHAuc3ByaXRlLnNldFRpbnQoMHhmZjRkNmQpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG5cbiAgICB0aGlzLmNvbWJvQ291bnQgPSAwO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDEyMCwgMC4wMDgpO1xuICAgIHRoaXMuc3Bhd25TcGFya3MocC54LCBwLmdyb3VuZFkgLSA5NSwgMHhmZjM4NjQsIDEwKTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbChwLngsIHAuZ3JvdW5kWSAtIDE1MCwgYC0ke2RtZ31gLCAnI2ZmNGQ2ZCcpO1xuICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdoaXRfaGVhdnknLCAwLjY1KTtcblxuICAgIGlmIChwLmhwIDw9IDApIHtcbiAgICAgIHRoaXMubGl2ZXMgLT0gMTtcbiAgICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdrbycsIDAuNzgpO1xuICAgICAgaWYgKHRoaXMubGl2ZXMgPiAwKSB7XG4gICAgICAgIHAuaHAgPSBwLm1heEhwO1xuICAgICAgICBwLmludnVsblRpbWVyID0gMi4wO1xuICAgICAgICBwLmp1bXBZID0gNjA7XG4gICAgICAgIHAudnkgPSAyMDA7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKHAueCwgcC5ncm91bmRZIC0gMTgwLCBgXHU1RkE5XHU2RDNCXHVGRjAxIFx1NkI4Qlx1NkE1RiBcdTAwRDcke3RoaXMubGl2ZXN9YCwgJyMzOGY4ZmYnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgc2V0VG91Y2hHYW1lcGFkRm9yR2FtZXBsYXkoZmFsc2UpO1xuICAgICAgICB0aGlzLnBlcnNpc3RTY29yZSgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0VuZW15VHJhbnNmb3JtKGU6IEVuZW15RW50aXR5KTogdm9pZCB7XG4gICAgZS5zcHJpdGUuc2V0UG9zaXRpb24oZS54LCBlLmdyb3VuZFkgLSBlLmp1bXBZKTtcbiAgICBlLnNwcml0ZS5zZXRGbGlwWChlLmZhY2luZyA8IDApO1xuICAgIGUuc3ByaXRlLnNldERlcHRoKGUuZ3JvdW5kWSk7XG5cbiAgICBlLnNoYWRvdy5zZXRQb3NpdGlvbihlLngsIGUuZ3JvdW5kWSk7XG4gICAgY29uc3Qgc1NjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoMSAtIGUuanVtcFkgLyAyNjAsIDAuNDUsIDEpO1xuICAgIGUuc2hhZG93LnNldFNjYWxlKHNTY2FsZSwgc1NjYWxlICogMC45KTtcbiAgICBlLnNoYWRvdy5zZXREZXB0aChlLmdyb3VuZFkgLSAxKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25FbmVteShcbiAgICBraW5kOiBFbmVteUtpbmQsXG4gICAgbmFtZTogc3RyaW5nLFxuICAgIHg6IG51bWJlcixcbiAgICBncm91bmRZOiBudW1iZXIsXG4gICAgbWF4SHA6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCB0ZXhLZXkgPVxuICAgICAga2luZCA9PT0gJ2Jvc3MnID8gJ2Jvc3NfaWRsZScgOiBraW5kID09PSAncGlwZV9wdW5rJyA/ICdwdW5rX3BpcGVfaWRsZScgOiAncHVua19pZGxlJztcbiAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKHgsIGdyb3VuZFksIGtpbmQgPT09ICdib3NzJyA/IDkwIDogNzQsIDIyLCAweDAwMDAwMCwgMC41Mikuc2V0RGVwdGgoZ3JvdW5kWSAtIDEpO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSh4LCBncm91bmRZLCB0ZXhLZXkpLnNldE9yaWdpbigwLjUsIDEpLnNldERlcHRoKGdyb3VuZFkpO1xuICAgIGFwcGx5VGV4dHVyZUFuZFNjYWxlKHNwcml0ZSwgdGV4S2V5KTtcblxuICAgIGxldCBhdXJhUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2UgfCB1bmRlZmluZWQ7XG4gICAgaWYgKGtpbmQgPT09ICdib3NzJykge1xuICAgICAgYXVyYVJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAuZWxsaXBzZSh4LCBncm91bmRZIC0gOTUsIDExMCwgMTc1LCAweGZmMjI1NSwgMC4xNilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmYzODY0LCAwLjkpXG4gICAgICAgIC5zZXREZXB0aChncm91bmRZICsgMSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cblxuICAgIGNvbnN0IGVuZW15OiBFbmVteUVudGl0eSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbmVteUlkKyssXG4gICAgICBraW5kLFxuICAgICAgbmFtZSxcbiAgICAgIHgsXG4gICAgICBncm91bmRZLFxuICAgICAganVtcFk6IDAsXG4gICAgICB2eTogMCxcbiAgICAgIHZ4OiAwLFxuICAgICAgdno6IDAsXG4gICAgICBmYWNpbmc6IHggPj0gdGhpcy5wbGF5ZXIueCA/IC0xIDogMSxcbiAgICAgIGhwOiBtYXhIcCxcbiAgICAgIG1heEhwLFxuICAgICAgYWN0aW9uOiAnaWRsZScsXG4gICAgICBhY3Rpb25UaW1lcjogMCxcbiAgICAgIGFpQ29vbGRvd246IDAuNCxcbiAgICAgIGF0dGFja0hpdEFwcGxpZWQ6IGZhbHNlLFxuICAgICAgZmxhc2hUaW1lcjogMCxcbiAgICAgIGtub2NrZG93blRpbWVyOiAwLFxuICAgICAgY291bnRlclRpbWVyOiAwLFxuICAgICAgY291bnRlckNvb2xkb3duOiAzLjUsXG4gICAgICBoYXNEcm9wcGVkV2VhcG9uOiBmYWxzZSxcbiAgICAgIGZsYW5rU2lkZTogdGhpcy5uZXh0RW5lbXlJZCAlIDIgPT09IDAgPyAxIDogLTEsXG4gICAgICB0aHJvd25CeVBsYXllcjogZmFsc2UsXG4gICAgICBzcHJpdGUsXG4gICAgICBzaGFkb3csXG4gICAgICBhdXJhUmluZyxcbiAgICB9O1xuICAgIHRoaXMuZW5lbWllcy5wdXNoKGVuZW15KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Qcm9wKGtpbmQ6IFByb3BLaW5kLCB4OiBudW1iZXIsIGdyb3VuZFk6IG51bWJlciwgZHJvcDogUGlja3VwS2luZCk6IHZvaWQge1xuICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuYWRkLmVsbGlwc2UoeCwgZ3JvdW5kWSwgNzQsIDIwLCAweDAwMDAwMCwgMC40OCkuc2V0RGVwdGgoZ3JvdW5kWSAtIDEpO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSh4LCBncm91bmRZLCBraW5kLCAwKS5zZXRPcmlnaW4oMC41LCAxKS5zZXREZXB0aChncm91bmRZKTtcbiAgICBhcHBseVRleHR1cmVBbmRTY2FsZShzcHJpdGUsIGtpbmQsIDApO1xuICAgIHRoaXMucHJvcHMucHVzaCh7XG4gICAgICBraW5kLFxuICAgICAgeCxcbiAgICAgIGdyb3VuZFksXG4gICAgICBkcm9wLFxuICAgICAgaHA6IDEsXG4gICAgICBicm9rZW46IGZhbHNlLFxuICAgICAgZmFkZVRpbWVyOiAxLjQsXG4gICAgICBzcHJpdGUsXG4gICAgICBzaGFkb3csXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRhbWFnZVByb3AocHJvcDogUHJvcEVudGl0eSk6IHZvaWQge1xuICAgIGlmIChwcm9wLmJyb2tlbikgcmV0dXJuO1xuICAgIHByb3AuYnJva2VuID0gdHJ1ZTtcbiAgICBwcm9wLnNwcml0ZS5zZXRGcmFtZSgxKTtcbiAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnY3JhdGVfYnJlYWsnLCAwLjcyKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSg5MCwgMC4wMDUpO1xuICAgIHRoaXMuc3Bhd25TcGFya3MocHJvcC54LCBwcm9wLmdyb3VuZFkgLSA0NSwgMHhmZmI4NGQsIDEyKTtcbiAgICB0aGlzLmFkZFNjb3JlKDEwMCk7XG4gICAgdGhpcy5zcGF3blBpY2t1cChwcm9wLmRyb3AsIHByb3AueCwgcHJvcC5ncm91bmRZKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUHJvcHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnByb3BzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwcm9wID0gdGhpcy5wcm9wc1tpXTtcbiAgICAgIGlmICghcHJvcC5icm9rZW4pIGNvbnRpbnVlO1xuICAgICAgcHJvcC5mYWRlVGltZXIgLT0gZHQ7XG4gICAgICBpZiAocHJvcC5mYWRlVGltZXIgPCAwLjUpIHtcbiAgICAgICAgcHJvcC5zcHJpdGUuc2V0QWxwaGEoTWF0aC5tYXgoMCwgcHJvcC5mYWRlVGltZXIgLyAwLjUpKTtcbiAgICAgICAgcHJvcC5zaGFkb3cuc2V0QWxwaGEoTWF0aC5tYXgoMCwgKHByb3AuZmFkZVRpbWVyIC8gMC41KSAqIDAuNDgpKTtcbiAgICAgIH1cbiAgICAgIGlmIChwcm9wLmZhZGVUaW1lciA8PSAwKSB7XG4gICAgICAgIHByb3Auc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgcHJvcC5zaGFkb3cuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnByb3BzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduUGlja3VwKGtpbmQ6IFBpY2t1cEtpbmQsIHg6IG51bWJlciwgZ3JvdW5kWTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdGV4S2V5ID1cbiAgICAgIGtpbmQgPT09ICdyYW1lbicgPyAnZm9vZF9yYW1lbicgOiBraW5kID09PSAnYmF0b24nID8gJ3dlYXBvbl9iYXRvbicgOiAnd2VhcG9uX3BpcGUnO1xuICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuYWRkLmVsbGlwc2UoeCwgZ3JvdW5kWSwgNDQsIDE0LCAweDAwMDAwMCwgMC40Mikuc2V0RGVwdGgoZ3JvdW5kWSAtIDEpO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSh4LCBncm91bmRZIC0gNCwgdGV4S2V5KS5zZXRPcmlnaW4oMC41LCAxKS5zZXREZXB0aChncm91bmRZKTtcbiAgICBhcHBseVRleHR1cmVBbmRTY2FsZShzcHJpdGUsIHRleEtleSk7XG5cbiAgICBjb25zdCBoaW50TGFiZWwgPSBraW5kID09PSAncmFtZW4nID8gJ1x1NTZERVx1NUZBOVx1MzBFOVx1MzBGQ1x1MzBFMVx1MzBGMycgOiBraW5kID09PSAnYmF0b24nID8gJ1x1OEI2Nlx1NjhEMiBbXHU2NTNCXHU2NDgzXHUzMDY3XHU2MkZFXHUzMDQ2XScgOiAnXHU5MjQ0XHUzMEQxXHUzMEE0XHUzMEQ3IFtcdTY1M0JcdTY0ODNcdTMwNjdcdTYyRkVcdTMwNDZdJztcbiAgICBjb25zdCBoaW50VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCBncm91bmRZIC0gNjQsIGhpbnRMYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBjb2xvcjoga2luZCA9PT0gJ3JhbWVuJyA/ICcjNWRmZjllJyA6ICcjMzhmOGZmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzA2MDUxMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aChncm91bmRZICsgMjApO1xuXG4gICAgdGhpcy5waWNrdXBzLnB1c2goeyBraW5kLCB4LCBncm91bmRZLCBib2JUaW1lOiAwLCBzcHJpdGUsIHNoYWRvdywgaGludFRleHQgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBpY2t1cHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcjtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5waWNrdXBzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwayA9IHRoaXMucGlja3Vwc1tpXTtcbiAgICAgIHBrLmJvYlRpbWUgKz0gZHQgKiA0LjU7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbihway5ib2JUaW1lKSAqIDQ7XG4gICAgICBway5zcHJpdGUuc2V0UG9zaXRpb24ocGsueCwgcGsuZ3JvdW5kWSAtIDQgKyBib2IpO1xuICAgICAgcGsuaGludFRleHQuc2V0UG9zaXRpb24ocGsueCwgcGsuZ3JvdW5kWSAtIDY4ICsgYm9iKTtcblxuICAgICAgLy8gQXV0by1waWNrdXAgcmFtZW4gd2hlbiB3YWxraW5nIG92ZXIgaXQgaWYgaHVydFxuICAgICAgaWYgKFxuICAgICAgICBway5raW5kID09PSAncmFtZW4nICYmXG4gICAgICAgIHAuanVtcFkgPCAyMCAmJlxuICAgICAgICBwLmhwIDwgcC5tYXhIcCAmJlxuICAgICAgICBNYXRoLmFicyhway54IC0gcC54KSA8IDQyICYmXG4gICAgICAgIE1hdGguYWJzKHBrLmdyb3VuZFkgLSBwLmdyb3VuZFkpIDwgMjhcbiAgICAgICkge1xuICAgICAgICB0aGlzLmNvbGxlY3RQaWNrdXAoaSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cnlQaWNrdXBOZWFyYnkoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBpY2t1cHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHBrID0gdGhpcy5waWNrdXBzW2ldO1xuICAgICAgaWYgKE1hdGguYWJzKHBrLnggLSBwLngpIDwgNjIgJiYgTWF0aC5hYnMocGsuZ3JvdW5kWSAtIHAuZ3JvdW5kWSkgPCAzNikge1xuICAgICAgICB0aGlzLmNvbGxlY3RQaWNrdXAoaSk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIGNvbGxlY3RQaWNrdXAoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHBrID0gdGhpcy5waWNrdXBzW2luZGV4XTtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3BpY2t1cCcsIDAuNzIpO1xuXG4gICAgaWYgKHBrLmtpbmQgPT09ICdyYW1lbicpIHtcbiAgICAgIHAuaHAgPSBNYXRoLm1pbihwLm1heEhwLCBwLmhwICsgNDUpO1xuICAgICAgdGhpcy5hZGRTY29yZSgzMDApO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nTGFiZWwocC54LCBwLmdyb3VuZFkgLSAxNjAsICdcdTRGNTNcdTUyOUJcdTU2REVcdTVGQTkgKzQ1IScsICcjNGRmZjk5Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHAud2VhcG9uID0gcGsua2luZDtcbiAgICAgIHAud2VhcG9uVXNlcyA9IDg7XG4gICAgICB0aGlzLmFkZFNjb3JlKDE1MCk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbChcbiAgICAgICAgcC54LFxuICAgICAgICBwLmdyb3VuZFkgLSAxNjAsXG4gICAgICAgIHBrLmtpbmQgPT09ICdiYXRvbicgPyAnXHUzMEI1XHUzMEE0XHUzMEQwXHUzMEZDXHU4QjY2XHU2OEQyIFx1ODhDNVx1NTA5OVx1RkYwMScgOiAnXHU5MjQ0XHUzMEQxXHUzMEE0XHUzMEQ3IFx1ODhDNVx1NTA5OVx1RkYwMScsXG4gICAgICAgICcjMzhmOGZmJ1xuICAgICAgKTtcbiAgICB9XG5cbiAgICBway5zcHJpdGUuZGVzdHJveSgpO1xuICAgIHBrLnNoYWRvdy5kZXN0cm95KCk7XG4gICAgcGsuaGludFRleHQuZGVzdHJveSgpO1xuICAgIHRoaXMucGlja3Vwcy5zcGxpY2UoaW5kZXgsIDEpO1xuICB9XG5cbiAgcHJpdmF0ZSBhY3RpdmF0ZVdhdmUoaWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndhdmVJbmRleCA9IGlkeDtcbiAgICB0aGlzLndhdmVTcGF3bmVkID0gdHJ1ZTtcbiAgICB0aGlzLndhdmVDbGVhcmVkID0gZmFsc2U7XG4gICAgY29uc3Qgd2F2ZSA9IFdBVkVTW2lkeF07XG4gICAgdGhpcy5jYW1NaW5YID0gd2F2ZS5sb2NrTWluWDtcbiAgICB0aGlzLmNhbU1heFggPSB3YXZlLmxvY2tNYXhYO1xuXG4gICAgaWYgKHdhdmUuaXNCb3NzV2F2ZSkge1xuICAgICAgdGhpcy5ib3NzQmFubmVyVGltZXIgPSAyLjg7XG4gICAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnYm9zc193YXJuJywgMC42NSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBzcCBvZiB3YXZlLmVuZW1pZXMpIHtcbiAgICAgIGlmICgoc3AuZGVsYXlNcyA/PyAwKSA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3Bhd25FbmVteShzcC5raW5kLCBzcC5uYW1lLCBzcC5vZmZzZXRYLCBzcC5ncm91bmRZLCBzcC5tYXhIcCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnBlbmRpbmdTcGF3bnMucHVzaCh7XG4gICAgICAgICAga2luZDogc3Aua2luZCxcbiAgICAgICAgICBuYW1lOiBzcC5uYW1lLFxuICAgICAgICAgIHg6IHNwLm9mZnNldFgsXG4gICAgICAgICAgZ3JvdW5kWTogc3AuZ3JvdW5kWSxcbiAgICAgICAgICBtYXhIcDogc3AubWF4SHAsXG4gICAgICAgICAgcmVtYWluaW5nU2VjOiAoc3AuZGVsYXlNcyA/PyAwKSAvIDEwMDAsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlV2F2ZVByb2dyZXNzaW9uKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy53YXZlU3Bhd25lZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgYWN0aXZlQ291bnQgPSB0aGlzLmVuZW1pZXMubGVuZ3RoICsgdGhpcy5wZW5kaW5nU3Bhd25zLmxlbmd0aDtcbiAgICBpZiAoIXRoaXMud2F2ZUNsZWFyZWQgJiYgYWN0aXZlQ291bnQgPT09IDApIHtcbiAgICAgIHRoaXMud2F2ZUNsZWFyZWQgPSB0cnVlO1xuXG4gICAgICBpZiAodGhpcy53YXZlSW5kZXggPT09IFdBVkVTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgLy8gU3RhZ2UgQ2xlYXIhIFJlc2N1ZSBNaWthIVxuICAgICAgICB0aGlzLnRyaWdnZXJTdGFnZVZpY3RvcnkoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBVbmxvY2sgbmV4dCBhcmVhICYgY3VlIEdPIC0+IGFycm93XG4gICAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnZ29fY2hpbWUnLCAwLjY1KTtcbiAgICAgIGNvbnN0IG5leHRXYXZlID0gV0FWRVNbdGhpcy53YXZlSW5kZXggKyAxXTtcbiAgICAgIHRoaXMuY2FtTWF4WCA9IG5leHRXYXZlLmxvY2tNYXhYO1xuICAgIH1cblxuICAgIGlmICh0aGlzLndhdmVDbGVhcmVkICYmIHRoaXMud2F2ZUluZGV4IDwgV0FWRVMubGVuZ3RoIC0gMSkge1xuICAgICAgY29uc3QgbmV4dFdhdmUgPSBXQVZFU1t0aGlzLndhdmVJbmRleCArIDFdO1xuICAgICAgaWYgKHRoaXMucGxheWVyLnggPj0gbmV4dFdhdmUudHJpZ2dlclgpIHtcbiAgICAgICAgdGhpcy5hY3RpdmF0ZVdhdmUodGhpcy53YXZlSW5kZXggKyAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJTdGFnZVZpY3RvcnkoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgc2V0VG91Y2hHYW1lcGFkRm9yR2FtZXBsYXkoZmFsc2UpO1xuICAgIHRoaXMuYWRkU2NvcmUoMTUwMCArIHRoaXMubGl2ZXMgKiA1MDApO1xuICAgIHRoaXMucGVyc2lzdFNjb3JlKCk7XG5cbiAgICAvLyBTcGF3biByZXNjdWVkIGZyaWVuZCBNaWthIHJ1bm5pbmcgaW4gZnJvbSB0aGUgcmlnaHQhXG4gICAgY29uc3Qgc3Bhd25YID0gTWF0aC5taW4oV09STERfV0lEVEggLSA0MCwgdGhpcy5wbGF5ZXIueCArIDM2MCk7XG4gICAgY29uc3QgZ3JvdW5kWSA9IHRoaXMucGxheWVyLmdyb3VuZFk7XG4gICAgdGhpcy5taWthU2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZShzcGF3blgsIGdyb3VuZFksIDY4LCAyMCwgMHgwMDAwMDAsIDAuNDgpLnNldERlcHRoKGdyb3VuZFkgLSAxKTtcbiAgICB0aGlzLm1pa2FTcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoc3Bhd25YLCBncm91bmRZLCAnbWlrYScpLnNldE9yaWdpbigwLjUsIDEpLnNldERlcHRoKGdyb3VuZFkpO1xuICAgIGFwcGx5VGV4dHVyZUFuZFNjYWxlKHRoaXMubWlrYVNwcml0ZSwgJ21pa2EnKTtcblxuICAgIHRoaXMucGxheWVyLmFjdGlvbiA9ICdpZGxlJztcbiAgICB0aGlzLnBsYXllci5mYWNpbmcgPSAxO1xuICAgIHRoaXMucGxheWVyLnNwcml0ZS5hbmltcy5zdG9wKCk7XG4gICAgYXBwbHlUZXh0dXJlQW5kU2NhbGUodGhpcy5wbGF5ZXIuc3ByaXRlLCAnaGVyb19pZGxlJyk7XG4gICAgdGhpcy5zeW5jUGxheWVyVHJhbnNmb3JtKCk7XG5cbiAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci5ncm91bmRZIC0gMTc1LCAnXHUzMERGXHUzMEFCXHU2NTUxXHU1MUZBXHU2MjEwXHU1MjlGXHVGRjAxJywgJyNmZmQ4NGQnKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkU2NvcmUocG9pbnRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNjb3JlICs9IHBvaW50cztcbiAgICBpZiAodGhpcy5zY29yZSA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHRoaXMuc2NvcmU7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwZXJzaXN0U2NvcmUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NvcmUgPj0gdGhpcy5oaWdoU2NvcmUpIHtcbiAgICAgIHRoaXMuaGlnaFNjb3JlID0gdGhpcy5zY29yZTtcbiAgICAgIHNhdmVIaWdoU2NvcmUodGhpcy5oaWdoU2NvcmUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TcGFya3MoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvbG9yOiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBnZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDk5MCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIGNvdW50ICsgTWF0aC5yYW5kb20oKSAqIDAuNDtcbiAgICAgIGNvbnN0IGxlbiA9IDE0ICsgTWF0aC5yYW5kb20oKSAqIDI2O1xuICAgICAgZ2Z4LmxpbmVTdHlsZSgzLCBjb2xvciwgMSk7XG4gICAgICBnZnguYmVnaW5QYXRoKCk7XG4gICAgICBnZngubW92ZVRvKHggKyBNYXRoLmNvcyhhbmcpICogNCwgeSArIE1hdGguc2luKGFuZykgKiA0KTtcbiAgICAgIGdmeC5saW5lVG8oeCArIE1hdGguY29zKGFuZykgKiBsZW4sIHkgKyBNYXRoLnNpbihhbmcpICogbGVuKTtcbiAgICAgIGdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICAgIGdmeC5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOSk7XG4gICAgZ2Z4LmZpbGxDaXJjbGUoeCwgeSwgMTApO1xuICAgIHRoaXMuc3BhcmtCdXJzdHMucHVzaCh7IGdmeCwgbGlmZTogMC4xNiwgbWF4TGlmZTogMC4xNiB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ0xhYmVsKHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzA3MDUxMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg5OTUpO1xuICAgIHRoaXMuZmxvYXRpbmdMYWJlbHMucHVzaCh7IHRleHQ6IHR4dCwgdnk6IC01MiwgbGlmZTogMC44NSB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlVmlzdWFsRlgoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnNwYXJrQnVyc3RzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBzID0gdGhpcy5zcGFya0J1cnN0c1tpXTtcbiAgICAgIHMubGlmZSAtPSBkdDtcbiAgICAgIHMuZ2Z4LnNldEFscGhhKE1hdGgubWF4KDAsIHMubGlmZSAvIHMubWF4TGlmZSkpO1xuICAgICAgaWYgKHMubGlmZSA8PSAwKSB7XG4gICAgICAgIHMuZ2Z4LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zcGFya0J1cnN0cy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZmxvYXRpbmdMYWJlbHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGZsID0gdGhpcy5mbG9hdGluZ0xhYmVsc1tpXTtcbiAgICAgIGZsLmxpZmUgLT0gZHQ7XG4gICAgICBmbC50ZXh0LnkgKz0gZmwudnkgKiBkdDtcbiAgICAgIGlmIChmbC5saWZlIDwgMC4zKSB7XG4gICAgICAgIGZsLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgZmwubGlmZSAvIDAuMykpO1xuICAgICAgfVxuICAgICAgaWYgKGZsLmxpZmUgPD0gMCkge1xuICAgICAgICBmbC50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5mbG9hdGluZ0xhYmVscy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdpbmRvd1N0YXRlKCkge1xuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcjtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgaGlnaFNjb3JlOiB0aGlzLmhpZ2hTY29yZSxcbiAgICAgIGxpdmVzOiB0aGlzLmxpdmVzLFxuICAgICAgd2F2ZTogdGhpcy53YXZlSW5kZXggKyAxLFxuICAgICAgZW5lbWllc1JlbWFpbmluZzogdGhpcy5lbmVtaWVzLmxlbmd0aCArIHRoaXMucGVuZGluZ1NwYXducy5sZW5ndGgsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogTWF0aC5yb3VuZChwLngpLFxuICAgICAgICBncm91bmRZOiBNYXRoLnJvdW5kKHAuZ3JvdW5kWSksXG4gICAgICAgIGp1bXBZOiBNYXRoLnJvdW5kKHAuanVtcFkpLFxuICAgICAgICBocDogcC5ocCxcbiAgICAgICAgbWF4SHA6IHAubWF4SHAsXG4gICAgICAgIHdlYXBvbjogcC53ZWFwb24sXG4gICAgICAgIGFjdGlvbjogcC5hY3Rpb24sXG4gICAgICAgIGNvbWJvOiB0aGlzLmNvbWJvQ291bnQsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN5bmNFeHBvcnRzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlID0gdGhpcy5idWlsZFdpbmRvd1N0YXRlKCk7XG4gICAgfVxuXG4gICAgY29uc3QgYWN0aXZlQm9zcyA9IHRoaXMuZW5lbWllcy5maW5kKChlKSA9PiBlLmtpbmQgPT09ICdib3NzJyAmJiBlLmhwID4gMCk7XG4gICAgY29uc3QgdGFyZ2V0ID0gYWN0aXZlQm9zcyA/PyAodGhpcy5sYXN0VGFyZ2V0RW5lbXkgJiYgdGhpcy5sYXN0VGFyZ2V0RW5lbXkuaHAgPiAwID8gdGhpcy5sYXN0VGFyZ2V0RW5lbXkgOiBudWxsKTtcblxuICAgIGNvbnN0IHNuYXA6IEh1ZFNuYXBzaG90ID0ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIGhwOiB0aGlzLnBsYXllci5ocCxcbiAgICAgIG1heEhwOiB0aGlzLnBsYXllci5tYXhIcCxcbiAgICAgIGxpdmVzOiB0aGlzLmxpdmVzLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBoaWdoU2NvcmU6IHRoaXMuaGlnaFNjb3JlLFxuICAgICAgd2VhcG9uOiB0aGlzLnBsYXllci53ZWFwb24sXG4gICAgICB3ZWFwb25Vc2VzOiB0aGlzLnBsYXllci53ZWFwb25Vc2VzLFxuICAgICAgY29tYm9Db3VudDogdGhpcy5jb21ib0NvdW50LFxuICAgICAgY29tYm9UaW1lcjogdGhpcy5jb21ib1RpbWVyLFxuICAgICAgd2F2ZUluZGV4OiB0aGlzLndhdmVJbmRleCxcbiAgICAgIHRvdGFsV2F2ZXM6IFdBVkVTLmxlbmd0aCxcbiAgICAgIHpvbmVOYW1lOiBXQVZFU1t0aGlzLndhdmVJbmRleF0uem9uZU5hbWUsXG4gICAgICBzaG93R29BcnJvdzogdGhpcy53YXZlQ2xlYXJlZCAmJiB0aGlzLndhdmVJbmRleCA8IFdBVkVTLmxlbmd0aCAtIDEsXG4gICAgICB0YXJnZXRFbmVteTogdGFyZ2V0XG4gICAgICAgID8ge1xuICAgICAgICAgICAgbmFtZTogdGFyZ2V0Lm5hbWUsXG4gICAgICAgICAgICBocDogdGFyZ2V0LmhwLFxuICAgICAgICAgICAgbWF4SHA6IHRhcmdldC5tYXhIcCxcbiAgICAgICAgICAgIGlzQm9zczogdGFyZ2V0LmtpbmQgPT09ICdib3NzJyxcbiAgICAgICAgICB9XG4gICAgICAgIDogbnVsbCxcbiAgICAgIGJvc3NCYW5uZXJUaW1lcjogdGhpcy5ib3NzQmFubmVyVGltZXIsXG4gICAgICBtdXRlZDogYXVkaW9NYW5hZ2VyLmlzTXV0ZWQoKSxcbiAgICB9O1xuXG4gICAgdGhpcy5odWRTY2VuZT8uc3luY0h1ZChzbmFwLCBkdCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBGT05UX1BJWEVMLCBGT05UX1VJIH0gZnJvbSAnLi4vbGV2ZWxzJztcbmltcG9ydCB7IEh1ZFNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgYXVkaW9NYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgSHVkU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHJvb3QhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuXG4gIC8vIFRvcC1sZWZ0IHBsYXllciBwYW5lbFxuICBwcml2YXRlIHBQYW5lbEJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBwTmFtZVR4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGxpdmVzVHh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaHBCYXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgaHBCYXJGaWxsITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBocE51bVR4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHdlYXBvblR4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHNjb3JlVHh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaGlTY29yZVR4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIFRvcC1jZW50ZXIgd2F2ZSAmIGNvbWJvXG4gIHByaXZhdGUgd2F2ZUJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSB3YXZlVHh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgY29tYm9UeHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICAvLyBUb3AtcmlnaHQgYnV0dG9uc1xuICBwcml2YXRlIG11dGVCdG5CZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgbXV0ZUJ0blR4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHBhdXNlQnRuQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHBhdXNlQnRuVHh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gQm90dG9tLWNlbnRlciBlbmVteSAvIGJvc3MgYmFyXG4gIHByaXZhdGUgZW5lbXlCYXJHcm91cCE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgZUJhckJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBlQmFyRmlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgZU5hbWVUeHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICAvLyBHTyBhcnJvdyAmIEJvc3Mgd2FybmluZ1xuICBwcml2YXRlIGdvR3JvdXAhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGdvQXJyb3dUeHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBib3NzQmFubmVyR3JvdXAhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGJvc3NCYW5uZXJUeHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICAvLyBNb2RhbCBvdmVybGF5IChQYXVzZSAvIFZpY3RvcnkgLyBHYW1lIE92ZXIpXG4gIHByaXZhdGUgbW9kYWxHcm91cCE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbW9kYWxEaW0hOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIG1vZGFsQm94ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBtb2RhbFRpdGxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgbW9kYWxCb2R5ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcHJpbWFyeUJ0bkJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBwcmltYXJ5QnRuVHh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc2Vjb25kYXJ5QnRuQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHNlY29uZGFyeUJ0blR4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgbGFzdE1vZGFsU3RhdGU6IHN0cmluZyA9ICdub25lJztcbiAgcHJpdmF0ZSBnb1B1bHNlVGltZSA9IDA7XG5cbiAgLy8gQ2FsbGJhY2tzIHdpcmVkIGJ5IEdhbWVTY2VuZVxuICBwdWJsaWMgb25Ub2dnbGVQYXVzZT86ICgpID0+IHZvaWQ7XG4gIHB1YmxpYyBvblJldHJ5PzogKCkgPT4gdm9pZDtcbiAgcHVibGljIG9uQmFja1RvVGl0bGU/OiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdIdWRTY2VuZScpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMubGFzdE1vZGFsU3RhdGUgPSAnbm9uZSc7XG4gICAgdGhpcy5yb290ID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuXG4gICAgLy8gVG9wLWxlZnQgcGxheWVyIHBhbmVsXG4gICAgdGhpcy5wUGFuZWxCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCAyOTAsIDkyLCAweDA5MDgxYiwgMC44NCkuc2V0T3JpZ2luKDAsIDApLnNldFN0cm9rZVN0eWxlKDIsIDB4MzhmOGZmLCAwLjg1KTtcbiAgICB0aGlzLnBOYW1lVHh0ID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnXHUzMEVDXHUzMEYzJywge1xuICAgICAgZm9udEZhbWlseTogRk9OVF9VSSxcbiAgICAgIGZvbnRTaXplOiAnMTdweCcsXG4gICAgICBjb2xvcjogJyMzOGY4ZmYnLFxuICAgICAgc3Ryb2tlOiAnIzA1MDYxMCcsXG4gICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgfSk7XG4gICAgdGhpcy5saXZlc1R4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ1x1NkI4Qlx1NkE1RiBcdTAwRDczJywge1xuICAgICAgZm9udEZhbWlseTogRk9OVF9VSSxcbiAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICBjb2xvcjogJyNmZmQ4NGQnLFxuICAgICAgc3Ryb2tlOiAnIzA1MDYxMCcsXG4gICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgfSk7XG4gICAgdGhpcy5ocEJhckJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDIwMCwgMTQsIDB4MWUxODM4KS5zZXRPcmlnaW4oMCwgMCkuc2V0U3Ryb2tlU3R5bGUoMiwgMHg2MmY2ZmYsIDAuNyk7XG4gICAgdGhpcy5ocEJhckZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTk2LCAxMCwgMHgyMmZmOTkpLnNldE9yaWdpbigwLCAwKTtcbiAgICB0aGlzLmhwTnVtVHh0ID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnMTAwLzEwMCcsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfUElYRUwsXG4gICAgICBmb250U2l6ZTogJzlweCcsXG4gICAgICBjb2xvcjogJyNkOGZiZmYnLFxuICAgICAgc3Ryb2tlOiAnIzA1MDYxMCcsXG4gICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgfSk7XG4gICAgdGhpcy53ZWFwb25UeHQgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICdcdTZCNjZcdTg4QzU6IFx1N0QyMFx1NjI0QicsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgY29sb3I6ICcjYzhlY2ZmJyxcbiAgICB9KTtcbiAgICB0aGlzLnNjb3JlVHh0ID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnXHUzMEI5XHUzMEIzXHUzMEEyIDAwMDAwMCcsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfUElYRUwsXG4gICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgIHN0cm9rZTogJyMwNTA2MTAnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgIH0pO1xuICAgIHRoaXMuaGlTY29yZVR4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ1x1NjcwMFx1OUFEOCAwMDAwMDAnLCB7XG4gICAgICBmb250RmFtaWx5OiBGT05UX1BJWEVMLFxuICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgIGNvbG9yOiAnI2ZmOGVlOCcsXG4gICAgICBzdHJva2U6ICcjMDUwNjEwJyxcbiAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICB9KTtcblxuICAgIC8vIFRvcC1jZW50ZXIgV2F2ZSAmIENvbWJvXG4gICAgdGhpcy53YXZlQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMjUwLCAzNCwgMHgwYTA5MjAsIDAuODYpLnNldE9yaWdpbigwLjUsIDApLnNldFN0cm9rZVN0eWxlKDIsIDB4ZmY1MmQ5LCAwLjgpO1xuICAgIHRoaXMud2F2ZVR4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ1x1MzBBOFx1MzBFQVx1MzBBMiAxLzQnLCB7XG4gICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgfSkuc2V0T3JpZ2luKDAuNSwgMCk7XG4gICAgdGhpcy5jb21ib1R4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJycsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICBmb250U2l6ZTogJzI2cHgnLFxuICAgICAgY29sb3I6ICcjZmZkODRkJyxcbiAgICAgIHN0cm9rZTogJyMxOTA2MjQnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA2LFxuICAgIH0pLnNldE9yaWdpbigwLjUsIDApLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gVG9wLXJpZ2h0IEJ1dHRvbnMgKGNlbnRlcmVkIG9yaWdpbiBhdm9pZHMgUGhhc2VyIDQgUmVjdGFuZ2xlIHJlc2l6ZSBza2V3KVxuICAgIHRoaXMubXV0ZUJ0bkJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDg4LCAzMiwgMHgxMDExMmEsIDAuOSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHgzOGY4ZmYsIDAuODUpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMubXV0ZUJ0blR4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ1x1OTdGM1x1NThGMCBPTicsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgY29sb3I6ICcjZThmOGZmJyxcbiAgICB9KS5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLm11dGVCdG5CZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBjb25zdCBtID0gYXVkaW9NYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMubXV0ZUJ0blR4dC5zZXRUZXh0KG0gPyAnXHU5N0YzXHU1OEYwIE9GRicgOiAnXHU5N0YzXHU1OEYwIE9OJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnBhdXNlQnRuQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgODgsIDMyLCAweDEwMTEyYSwgMC45KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweGZmNTJkOSwgMC44NSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5wYXVzZUJ0blR4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ1x1NEUwMFx1NjY0Mlx1NTA1Q1x1NkI2MicsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICB9KS5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLnBhdXNlQnRuQmcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5vblRvZ2dsZVBhdXNlPy4oKTtcbiAgICB9KTtcblxuICAgIC8vIEJvdHRvbS1jZW50ZXIgRW5lbXkvQm9zcyBiYXIgKGNsZWFyIG9mIHRvdWNoIGdhbWVwYWQgY29ybmVycyEpXG4gICAgdGhpcy5lbmVteUJhckdyb3VwID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnN0IGVQbGF0ZSA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCAzNDAsIDQ4LCAweDBhMDgxZCwgMC44OCkuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZjNjNzgsIDAuOSk7XG4gICAgdGhpcy5lTmFtZVR4dCA9IHRoaXMuYWRkLnRleHQoLTE1NiwgLTE4LCAnXHU2NTc1Jywge1xuICAgICAgZm9udEZhbWlseTogRk9OVF9VSSxcbiAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICBjb2xvcjogJyNmZjkwYjMnLFxuICAgICAgc3Ryb2tlOiAnIzA3MDUxMCcsXG4gICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgfSkuc2V0T3JpZ2luKDAsIDApO1xuICAgIHRoaXMuZUJhckJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKC0xNTYsIDQsIDMxMiwgMTMsIDB4MjYwYzFmKS5zZXRPcmlnaW4oMCwgMCkuc2V0U3Ryb2tlU3R5bGUoMSwgMHhmZjVhOTEsIDAuOCk7XG4gICAgdGhpcy5lQmFyRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZSgtMTU0LCA2LCAzMDgsIDksIDB4ZmYzMDY4KS5zZXRPcmlnaW4oMCwgMCk7XG4gICAgdGhpcy5lbmVteUJhckdyb3VwLmFkZChbZVBsYXRlLCB0aGlzLmVOYW1lVHh0LCB0aGlzLmVCYXJCZywgdGhpcy5lQmFyRmlsbF0pO1xuXG4gICAgLy8gR08gLT4gaW5kaWNhdG9yXG4gICAgdGhpcy5nb0dyb3VwID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnN0IGdvQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTI4LCA1NiwgMHgwYzE5MzIsIDAuODgpLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZkODRkKTtcbiAgICB0aGlzLmdvQXJyb3dUeHQgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICdcdTMwNTlcdTMwNTlcdTMwODFcdUZGMDFcXG5HTyBcdTI3OTQnLCB7XG4gICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgIGNvbG9yOiAnI2ZmZDg0ZCcsXG4gICAgICBzdHJva2U6ICcjMDkwOTE4JyxcbiAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICB9KS5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLmdvR3JvdXAuYWRkKFtnb0JnLCB0aGlzLmdvQXJyb3dUeHRdKTtcblxuICAgIC8vIEJvc3Mgd2FybmluZyBiYW5uZXJcbiAgICB0aGlzLmJvc3NCYW5uZXJHcm91cCA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBiQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgNTIwLCA1MiwgMHgyYTA2MTgsIDAuOTIpLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmYzODY0KTtcbiAgICB0aGlzLmJvc3NCYW5uZXJUeHQgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICdcdTI2QTAgXHU4QjY2XHU1NDRBXHVGRjFBXHU5MjQ0XHU3MjU5XHU1NkUzIFx1N0RDRlx1NUUyNVx1MzAwQ1x1MzBBQlx1MzBCMlx1MzBFRFx1MzBBNlx1MzAwRFx1NTFGQVx1NzNGRVx1RkYwMSBcdTI2QTAnLCB7XG4gICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgIGNvbG9yOiAnI2ZmZDg0ZCcsXG4gICAgICBzdHJva2U6ICcjMTIwMzA5JyxcbiAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICB9KS5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLmJvc3NCYW5uZXJHcm91cC5hZGQoW2JCZywgdGhpcy5ib3NzQmFubmVyVHh0XSk7XG5cbiAgICAvLyBNb2RhbCBvdmVybGF5XG4gICAgdGhpcy5tb2RhbEdyb3VwID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMubW9kYWxEaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgNDAwMCwgMzAwMCwgMHgwNDAzMGMsIDAuNzIpLnNldE9yaWdpbigwLjUpLnNldEludGVyYWN0aXZlKCk7XG4gICAgdGhpcy5tb2RhbEJveCA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCA0NjAsIDI5MCwgMHgwZDBjMjQsIDAuOTYpLnNldFN0cm9rZVN0eWxlKDMsIDB4MzhmOGZmKTtcbiAgICB0aGlzLm1vZGFsVGl0bGUgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICBmb250RmFtaWx5OiBGT05UX1VJLFxuICAgICAgZm9udFNpemU6ICczMnB4JyxcbiAgICAgIGNvbG9yOiAnIzM4ZjhmZicsXG4gICAgICBzdHJva2U6ICcjMDUwNjEyJyxcbiAgICAgIHN0cm9rZVRoaWNrbmVzczogNixcbiAgICB9KS5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLm1vZGFsQm9keSA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJycsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgY29sb3I6ICcjZTZmNGZmJyxcbiAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIGxpbmVTcGFjaW5nOiA4LFxuICAgIH0pLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5wcmltYXJ5QnRuQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTkwLCA0NiwgMHgxNjMzNWMsIDEpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHgzOGY4ZmYpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMucHJpbWFyeUJ0blR4dCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ1x1MzBFQVx1MzBDOFx1MzBFOVx1MzBBNCcsIHtcbiAgICAgIGZvbnRGYW1pbHk6IEZPTlRfVUksXG4gICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICB9KS5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuc2Vjb25kYXJ5QnRuQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTkwLCA0NiwgMHgyNDEyMzYsIDEpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZjUyZDkpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMuc2Vjb25kYXJ5QnRuVHh0ID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnXHUzMEJGXHUzMEE0XHUzMEM4XHUzMEVCXHUzMDc4Jywge1xuICAgICAgZm9udEZhbWlseTogRk9OVF9VSSxcbiAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICBjb2xvcjogJyNmZmQ2ZjcnLFxuICAgIH0pLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5wcmltYXJ5QnRuQmcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3VpX2NvbmZpcm0nLCAwLjY1KTtcbiAgICAgIGlmICh0aGlzLmxhc3RNb2RhbFN0YXRlID09PSAncGF1c2VkJykge1xuICAgICAgICB0aGlzLm9uVG9nZ2xlUGF1c2U/LigpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5vblJldHJ5Py4oKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLnNlY29uZGFyeUJ0bkJnLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCd1aV9jb25maXJtJywgMC42NSk7XG4gICAgICB0aGlzLm9uQmFja1RvVGl0bGU/LigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tb2RhbEdyb3VwLmFkZChbXG4gICAgICB0aGlzLm1vZGFsRGltLFxuICAgICAgdGhpcy5tb2RhbEJveCxcbiAgICAgIHRoaXMubW9kYWxUaXRsZSxcbiAgICAgIHRoaXMubW9kYWxCb2R5LFxuICAgICAgdGhpcy5wcmltYXJ5QnRuQmcsXG4gICAgICB0aGlzLnByaW1hcnlCdG5UeHQsXG4gICAgICB0aGlzLnNlY29uZGFyeUJ0bkJnLFxuICAgICAgdGhpcy5zZWNvbmRhcnlCdG5UeHQsXG4gICAgXSk7XG5cbiAgICB0aGlzLnJvb3QuYWRkKFtcbiAgICAgIHRoaXMucFBhbmVsQmcsXG4gICAgICB0aGlzLnBOYW1lVHh0LFxuICAgICAgdGhpcy5saXZlc1R4dCxcbiAgICAgIHRoaXMuaHBCYXJCZyxcbiAgICAgIHRoaXMuaHBCYXJGaWxsLFxuICAgICAgdGhpcy5ocE51bVR4dCxcbiAgICAgIHRoaXMud2VhcG9uVHh0LFxuICAgICAgdGhpcy5zY29yZVR4dCxcbiAgICAgIHRoaXMuaGlTY29yZVR4dCxcbiAgICAgIHRoaXMud2F2ZUJnLFxuICAgICAgdGhpcy53YXZlVHh0LFxuICAgICAgdGhpcy5jb21ib1R4dCxcbiAgICAgIHRoaXMubXV0ZUJ0bkJnLFxuICAgICAgdGhpcy5tdXRlQnRuVHh0LFxuICAgICAgdGhpcy5wYXVzZUJ0bkJnLFxuICAgICAgdGhpcy5wYXVzZUJ0blR4dCxcbiAgICAgIHRoaXMuZW5lbXlCYXJHcm91cCxcbiAgICAgIHRoaXMuZ29Hcm91cCxcbiAgICAgIHRoaXMuYm9zc0Jhbm5lckdyb3VwLFxuICAgICAgdGhpcy5tb2RhbEdyb3VwLFxuICAgIF0pO1xuXG4gICAgdGhpcy5sYXlvdXRIdWQodGhpcy5zY2FsZS53aWR0aCB8fCAxMjgwLCB0aGlzLnNjYWxlLmhlaWdodCB8fCA3MjApO1xuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNjZW5lLmlzQWN0aXZlKCdIdWRTY2VuZScpKSByZXR1cm47XG4gICAgICB0aGlzLmxheW91dEh1ZChzaXplLndpZHRoLCBzaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRIdWQodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwYWQgPSB3IDwgNjQwID8gMTAgOiAxNjtcbiAgICBjb25zdCBjb21wYWN0ID0gdyA8IDkwMCB8fCBoIDwgNTIwO1xuXG4gICAgLy8gVG9wLWxlZnQgcGxheWVyIHBhbmVsXG4gICAgY29uc3QgcGFuZWxXID0gY29tcGFjdCA/IE1hdGgubWluKDIzMiwgdyAqIDAuMzQpIDogMjg0O1xuICAgIGNvbnN0IHBhbmVsSCA9IGNvbXBhY3QgPyA4OCA6IDk2O1xuICAgIHRoaXMucFBhbmVsQmcuc2V0UG9zaXRpb24ocGFkLCBwYWQpLnNldFNpemUocGFuZWxXLCBwYW5lbEgpO1xuXG4gICAgdGhpcy5wTmFtZVR4dC5zZXRQb3NpdGlvbihwYWQgKyAxMCwgcGFkICsgNikuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxNHB4JyA6ICcxN3B4Jyk7XG4gICAgdGhpcy5ocE51bVR4dC5zZXRQb3NpdGlvbihwYWQgKyA3OCwgcGFkICsgMTEpLnNldE9yaWdpbigwLCAwKS5zZXRGb250U2l6ZShjb21wYWN0ID8gJzhweCcgOiAnOXB4Jyk7XG4gICAgdGhpcy5saXZlc1R4dC5zZXRQb3NpdGlvbihwYWQgKyBwYW5lbFcgLSAxMCwgcGFkICsgNykuc2V0T3JpZ2luKDEsIDApLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTNweCcgOiAnMTVweCcpO1xuXG4gICAgY29uc3QgYmFyVyA9IHBhbmVsVyAtIDIwO1xuICAgIHRoaXMuaHBCYXJCZy5zZXRQb3NpdGlvbihwYWQgKyAxMCwgcGFkICsgMzEpLnNldFNpemUoYmFyVywgMTQpO1xuICAgIHRoaXMuaHBCYXJGaWxsLnNldFBvc2l0aW9uKHBhZCArIDEyLCBwYWQgKyAzMyk7XG5cbiAgICB0aGlzLndlYXBvblR4dC5zZXRQb3NpdGlvbihwYWQgKyAxMCwgcGFkICsgNTEpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTJweCcgOiAnMTRweCcpO1xuICAgIHRoaXMuc2NvcmVUeHQuc2V0UG9zaXRpb24ocGFkICsgMTAsIHBhZCArIDczKS5zZXRGb250U2l6ZShjb21wYWN0ID8gJzlweCcgOiAnMTBweCcpO1xuICAgIGlmICghY29tcGFjdCkge1xuICAgICAgdGhpcy5oaVNjb3JlVHh0LnNldFZpc2libGUodHJ1ZSkuc2V0UG9zaXRpb24ocGFkICsgcGFuZWxXIC0gMTAsIHBhZCArIDc0KS5zZXRPcmlnaW4oMSwgMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGlTY29yZVR4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICAvLyBUb3AtcmlnaHQgYnV0dG9ucyAoa2VlcCBmaXhlZCBnZW9tIDg4eDMyIGFuZCBzY2FsZSBzbGlnaHRseSBvbiBjb21wYWN0KVxuICAgIGNvbnN0IGJ0blcgPSBjb21wYWN0ID8gNzQgOiA4ODtcbiAgICBjb25zdCBidG5IID0gMzI7XG4gICAgY29uc3QgYnRuU2NhbGVYID0gYnRuVyAvIDg4O1xuICAgIHRoaXMucGF1c2VCdG5CZy5zZXRQb3NpdGlvbih3IC0gcGFkIC0gYnRuVyAvIDIsIHBhZCArIGJ0bkggLyAyKS5zZXRTY2FsZShidG5TY2FsZVgsIDEpO1xuICAgIHRoaXMucGF1c2VCdG5UeHQuc2V0UG9zaXRpb24odGhpcy5wYXVzZUJ0bkJnLngsIHRoaXMucGF1c2VCdG5CZy55KS5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExcHgnIDogJzEzcHgnKTtcbiAgICB0aGlzLm11dGVCdG5CZy5zZXRQb3NpdGlvbih3IC0gcGFkIC0gYnRuVyAtIDggLSBidG5XIC8gMiwgcGFkICsgYnRuSCAvIDIpLnNldFNjYWxlKGJ0blNjYWxlWCwgMSk7XG4gICAgdGhpcy5tdXRlQnRuVHh0LnNldFBvc2l0aW9uKHRoaXMubXV0ZUJ0bkJnLngsIHRoaXMubXV0ZUJ0bkJnLnkpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTFweCcgOiAnMTNweCcpO1xuXG4gICAgLy8gVG9wLWNlbnRlciB3YXZlIGluZGljYXRvciAocGxhY2VkIHNhZmVseSBiZXR3ZWVuIHRvcC1sZWZ0IGFuZCB0b3AtcmlnaHQhKVxuICAgIGNvbnN0IGNlbnRlckF2YWlsYWJsZSA9IHcgLSAocGFkICsgcGFuZWxXICsgMTYpIC0gKHBhZCArIGJ0blcgKiAyICsgMjQpO1xuICAgIGlmIChjZW50ZXJBdmFpbGFibGUgPj0gMTcwKSB7XG4gICAgICBjb25zdCB3Qm94VyA9IE1hdGgubWluKDI1MCwgY2VudGVyQXZhaWxhYmxlKTtcbiAgICAgIHRoaXMud2F2ZUJnLnNldFBvc2l0aW9uKHcgLyAyLCBwYWQpLnNldFNpemUod0JveFcsIDM0KTtcbiAgICAgIHRoaXMud2F2ZVR4dC5zZXRQb3NpdGlvbih3IC8gMiwgcGFkICsgOCkuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxMnB4JyA6ICcxNHB4Jyk7XG4gICAgICB0aGlzLmNvbWJvVHh0LnNldFBvc2l0aW9uKHcgLyAyLCBwYWQgKyA0NCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIE5hcnJvdyBwb3J0cmFpdDogcGxhY2Ugd2F2ZSBiYWRnZSBuZWF0bHkgYmVsb3cgdG9wLWxlZnQgcGFuZWxcbiAgICAgIHRoaXMud2F2ZUJnLnNldFBvc2l0aW9uKHcgLyAyLCBwYWQgKyBwYW5lbEggKyA4KS5zZXRTaXplKE1hdGgubWluKDI2MCwgdyAtIHBhZCAqIDIpLCAzMCk7XG4gICAgICB0aGlzLndhdmVUeHQuc2V0UG9zaXRpb24odyAvIDIsIHBhZCArIHBhbmVsSCArIDE0KS5zZXRGb250U2l6ZSgnMTJweCcpO1xuICAgICAgdGhpcy5jb21ib1R4dC5zZXRQb3NpdGlvbih3IC8gMiwgcGFkICsgcGFuZWxIICsgNDYpO1xuICAgIH1cblxuICAgIC8vIEJvdHRvbS1jZW50ZXIgRW5lbXkvQm9zcyBiYXJcbiAgICB0aGlzLmVuZW15QmFyR3JvdXAuc2V0UG9zaXRpb24odyAvIDIsIGggLSAoY29tcGFjdCA/IDM2IDogNDIpKTtcblxuICAgIC8vIEdPIGFycm93IG9uIHJpZ2h0IHNpZGVcbiAgICB0aGlzLmdvR3JvdXAuc2V0UG9zaXRpb24odyAtIChjb21wYWN0ID8gNzQgOiA4OCksIGggKiAwLjQyKTtcblxuICAgIC8vIEJvc3MgYmFubmVyXG4gICAgdGhpcy5ib3NzQmFubmVyR3JvdXAuc2V0UG9zaXRpb24odyAvIDIsIGggKiAwLjI4KTtcblxuICAgIC8vIE1vZGFsXG4gICAgY29uc3QgbVcgPSBNYXRoLm1pbig0NjAsIHcgLSAzMik7XG4gICAgY29uc3QgbUggPSBjb21wYWN0ID8gMjYwIDogMjg1O1xuICAgIHRoaXMubW9kYWxEaW0uc2V0UG9zaXRpb24odyAvIDIsIGggLyAyKTtcbiAgICB0aGlzLm1vZGFsQm94LnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMikuc2V0U2l6ZShtVywgbUgpO1xuICAgIHRoaXMubW9kYWxUaXRsZS5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIgLSBtSCAqIDAuMzEpLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMjRweCcgOiAnMzJweCcpO1xuICAgIHRoaXMubW9kYWxCb2R5LnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMiAtIG1IICogMC4wMykuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxNHB4JyA6ICcxNnB4Jykuc2V0V29yZFdyYXBXaWR0aChtVyAtIDM2KTtcblxuICAgIGNvbnN0IGJXID0gTWF0aC5taW4oMTgwLCAobVcgLSA0OCkgLyAyKTtcbiAgICB0aGlzLnByaW1hcnlCdG5CZy5zZXRQb3NpdGlvbih3IC8gMiAtIGJXIC8gMiAtIDEwLCBoIC8gMiArIG1IICogMC4zMCkuc2V0U2l6ZShiVywgNDQpO1xuICAgIHRoaXMucHJpbWFyeUJ0blR4dC5zZXRQb3NpdGlvbih0aGlzLnByaW1hcnlCdG5CZy54LCB0aGlzLnByaW1hcnlCdG5CZy55KTtcbiAgICB0aGlzLnNlY29uZGFyeUJ0bkJnLnNldFBvc2l0aW9uKHcgLyAyICsgYlcgLyAyICsgMTAsIGggLyAyICsgbUggKiAwLjMwKS5zZXRTaXplKGJXLCA0NCk7XG4gICAgdGhpcy5zZWNvbmRhcnlCdG5UeHQuc2V0UG9zaXRpb24odGhpcy5zZWNvbmRhcnlCdG5CZy54LCB0aGlzLnNlY29uZGFyeUJ0bkJnLnkpO1xuICB9XG5cbiAgcHVibGljIHN5bmNIdWQoc25hcDogSHVkU25hcHNob3QsIGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2NlbmUuaXNBY3RpdmUoJ0h1ZFNjZW5lJykpIHJldHVybjtcblxuICAgIGNvbnN0IGhwRnJhYyA9IFBoYXNlci5NYXRoLkNsYW1wKHNuYXAuaHAgLyBNYXRoLm1heCgxLCBzbmFwLm1heEhwKSwgMCwgMSk7XG4gICAgY29uc3QgZnVsbFcgPSBNYXRoLm1heCgxMCwgdGhpcy5ocEJhckJnLndpZHRoIC0gNCk7XG4gICAgdGhpcy5ocEJhckZpbGwud2lkdGggPSBNYXRoLm1heCgwLCBmdWxsVyAqIGhwRnJhYyk7XG4gICAgdGhpcy5ocEJhckZpbGwuc2V0RmlsbFN0eWxlKGhwRnJhYyA+IDAuNSA/IDB4MjJmZjk5IDogaHBGcmFjID4gMC4yNSA/IDB4ZmZjODMzIDogMHhmZjMzNTUpO1xuICAgIHRoaXMuaHBOdW1UeHQuc2V0VGV4dChgJHtNYXRoLmNlaWwoc25hcC5ocCl9LyR7c25hcC5tYXhIcH1gKTtcblxuICAgIHRoaXMubGl2ZXNUeHQuc2V0VGV4dChgXHU2QjhCXHU2QTVGIFx1MDBENyR7c25hcC5saXZlc31gKTtcbiAgICB0aGlzLnNjb3JlVHh0LnNldFRleHQoYFx1MzBCOVx1MzBCM1x1MzBBMiAke1N0cmluZyhzbmFwLnNjb3JlKS5wYWRTdGFydCg2LCAnMCcpfWApO1xuICAgIHRoaXMuaGlTY29yZVR4dC5zZXRUZXh0KGBcdTY3MDBcdTlBRDggJHtTdHJpbmcoc25hcC5oaWdoU2NvcmUpLnBhZFN0YXJ0KDYsICcwJyl9YCk7XG5cbiAgICBjb25zdCB3ZWFwb25MYWJlbCA9XG4gICAgICBzbmFwLndlYXBvbiA9PT0gJ3BpcGUnXG4gICAgICAgID8gYFx1OTI0NFx1MzBEMVx1MzBBNFx1MzBENyAoXHU2QjhCJHtzbmFwLndlYXBvblVzZXN9KWBcbiAgICAgICAgOiBzbmFwLndlYXBvbiA9PT0gJ2JhdG9uJ1xuICAgICAgICAgID8gYFx1MzBCNVx1MzBBNFx1MzBEMFx1MzBGQ1x1OEI2Nlx1NjhEMiAoXHU2QjhCJHtzbmFwLndlYXBvblVzZXN9KWBcbiAgICAgICAgICA6ICdcdTdEMjBcdTYyNEJcdTMwQjNcdTMwRjNcdTMwREMnO1xuICAgIHRoaXMud2VhcG9uVHh0LnNldFRleHQoYFx1NkI2Nlx1ODhDNTogJHt3ZWFwb25MYWJlbH1gKTtcbiAgICB0aGlzLndlYXBvblR4dC5zZXRDb2xvcihzbmFwLndlYXBvbiA9PT0gJ2JhdG9uJyA/ICcjNGRmOGZmJyA6IHNuYXAud2VhcG9uID09PSAncGlwZScgPyAnI2ZmZDg2YicgOiAnI2M4ZWNmZicpO1xuXG4gICAgdGhpcy53YXZlVHh0LnNldFRleHQoYCR7c25hcC56b25lTmFtZX0gKCR7c25hcC53YXZlSW5kZXggKyAxfS8ke3NuYXAudG90YWxXYXZlc30pYCk7XG5cbiAgICBpZiAoc25hcC5jb21ib0NvdW50ID49IDIgJiYgc25hcC5jb21ib1RpbWVyID4gMCkge1xuICAgICAgdGhpcy5jb21ib1R4dC5zZXRWaXNpYmxlKHRydWUpLnNldFRleHQoYCR7c25hcC5jb21ib0NvdW50fSBISVQgXHUzMEIzXHUzMEYzXHUzMERDIWApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNvbWJvVHh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cblxuICAgIHRoaXMubXV0ZUJ0blR4dC5zZXRUZXh0KHNuYXAubXV0ZWQgPyAnXHU5N0YzXHU1OEYwIE9GRicgOiAnXHU5N0YzXHU1OEYwIE9OJyk7XG5cbiAgICBpZiAoc25hcC50YXJnZXRFbmVteSAmJiBzbmFwLnRhcmdldEVuZW15LmhwID4gMCkge1xuICAgICAgdGhpcy5lbmVteUJhckdyb3VwLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICBjb25zdCBmcmFjID0gUGhhc2VyLk1hdGguQ2xhbXAoc25hcC50YXJnZXRFbmVteS5ocCAvIE1hdGgubWF4KDEsIHNuYXAudGFyZ2V0RW5lbXkubWF4SHApLCAwLCAxKTtcbiAgICAgIHRoaXMuZUJhckZpbGwud2lkdGggPSBNYXRoLm1heCgwLCAzMDggKiBmcmFjKTtcbiAgICAgIHRoaXMuZUJhckZpbGwuc2V0RmlsbFN0eWxlKHNuYXAudGFyZ2V0RW5lbXkuaXNCb3NzID8gMHhmZmFhMjIgOiAweGZmMzA2OCk7XG4gICAgICB0aGlzLmVOYW1lVHh0LnNldFRleHQoXG4gICAgICAgIHNuYXAudGFyZ2V0RW5lbXkuaXNCb3NzXG4gICAgICAgICAgPyBgXHUzMDEwQk9TU1x1MzAxMSR7c25hcC50YXJnZXRFbmVteS5uYW1lfWBcbiAgICAgICAgICA6IHNuYXAudGFyZ2V0RW5lbXkubmFtZVxuICAgICAgKTtcbiAgICAgIHRoaXMuZU5hbWVUeHQuc2V0Q29sb3Ioc25hcC50YXJnZXRFbmVteS5pc0Jvc3MgPyAnI2ZmZDg0ZCcgOiAnI2ZmOTBiMycpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZW15QmFyR3JvdXAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgaWYgKHNuYXAuc2hvd0dvQXJyb3cgJiYgc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5nb1B1bHNlVGltZSArPSBkdDtcbiAgICAgIGNvbnN0IGJsaW5rID0gTWF0aC5mbG9vcih0aGlzLmdvUHVsc2VUaW1lICogMy41KSAlIDIgPT09IDA7XG4gICAgICB0aGlzLmdvR3JvdXAuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMuZ29Hcm91cC5zZXRBbHBoYShibGluayA/IDEgOiAwLjM1KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5nb0dyb3VwLnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cblxuICAgIHRoaXMuYm9zc0Jhbm5lckdyb3VwLnNldFZpc2libGUoc25hcC5ib3NzQmFubmVyVGltZXIgPiAwICYmIHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuXG4gICAgLy8gTW9kYWwgc3RhdGUgdHJhbnNpdGlvbnNcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdwYXVzZWQnKSB7XG4gICAgICB0aGlzLm1vZGFsR3JvdXAuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIGlmICh0aGlzLmxhc3RNb2RhbFN0YXRlICE9PSAncGF1c2VkJykge1xuICAgICAgICB0aGlzLmxhc3RNb2RhbFN0YXRlID0gJ3BhdXNlZCc7XG4gICAgICAgIHRoaXMubW9kYWxCb3guc2V0U3Ryb2tlU3R5bGUoMywgMHgzOGY4ZmYpO1xuICAgICAgICB0aGlzLm1vZGFsVGl0bGUuc2V0VGV4dCgnXHU0RTAwXHU2NjQyXHU1MDVDXHU2QjYyJykuc2V0Q29sb3IoJyMzOGY4ZmYnKTtcbiAgICAgICAgdGhpcy5tb2RhbEJvZHkuc2V0VGV4dCgnXHU3OUZCXHU1MkQ1OiBcdTc3RTJcdTUzNzAgLyBXQVNEXHUzMDAwXHU2NTNCXHU2NDgzXHUzMEZCXHU2MkZFXHUzMDQ2OiBKIC8gWlxcblx1MzBCOFx1MzBFM1x1MzBGM1x1MzBENzogSyAvIFggLyBTcGFjZVx1MzAwMFx1NUZDNVx1NkJCQVx1NjI4MDogTCAvIEMnKTtcbiAgICAgICAgdGhpcy5wcmltYXJ5QnRuVHh0LnNldFRleHQoJ1x1NTE4RFx1OTU4Qlx1MzA1OVx1MzA4QicpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMubW9kYWxHcm91cC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgaWYgKHRoaXMubGFzdE1vZGFsU3RhdGUgIT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgdGhpcy5sYXN0TW9kYWxTdGF0ZSA9ICdnYW1lb3Zlcic7XG4gICAgICAgIHRoaXMubW9kYWxCb3guc2V0U3Ryb2tlU3R5bGUoMywgMHhmZjM4NjQpO1xuICAgICAgICB0aGlzLm1vZGFsVGl0bGUuc2V0VGV4dCgnXHUzMEIyXHUzMEZDXHUzMEUwXHUzMEFBXHUzMEZDXHUzMEQwXHUzMEZDJykuc2V0Q29sb3IoJyNmZjQ5NzQnKTtcbiAgICAgICAgdGhpcy5tb2RhbEJvZHkuc2V0VGV4dChcbiAgICAgICAgICBgXHU3MzcyXHU1Rjk3XHUzMEI5XHUzMEIzXHUzMEEyOiAke3NuYXAuc2NvcmV9XFxuXHU2NzAwXHU5QUQ4XHUzMEI5XHUzMEIzXHUzMEEyOiAke3NuYXAuaGlnaFNjb3JlfVxcblx1MzA4Mlx1MzA0Nlx1NEUwMFx1NUVBNlx1NjMxMVx1NjIyNlx1MzA1N1x1MzA2Nlx1MzBERlx1MzBBQlx1MzA5Mlx1NjU1MVx1MzA0NFx1NTFGQVx1MzA1RFx1MzA0Nlx1RkYwMWBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5wcmltYXJ5QnRuVHh0LnNldFRleHQoJ1x1MzBFQVx1MzBDOFx1MzBFOVx1MzBBNCcpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5Jykge1xuICAgICAgdGhpcy5tb2RhbEdyb3VwLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICBpZiAodGhpcy5sYXN0TW9kYWxTdGF0ZSAhPT0gJ3ZpY3RvcnknKSB7XG4gICAgICAgIHRoaXMubGFzdE1vZGFsU3RhdGUgPSAndmljdG9yeSc7XG4gICAgICAgIHRoaXMubW9kYWxCb3guc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmQ4NGQpO1xuICAgICAgICB0aGlzLm1vZGFsVGl0bGUuc2V0VGV4dCgnXHUzMERGXHUzMEMzXHUzMEI3XHUzMEU3XHUzMEYzXHU1QjhDXHU0RTg2XHVGRjAxJykuc2V0Q29sb3IoJyNmZmQ4NGQnKTtcbiAgICAgICAgdGhpcy5tb2RhbEJvZHkuc2V0VGV4dChcbiAgICAgICAgICBgXHU0RUYyXHU5NTkzXHUzMERGXHUzMEFCXHUzMDZFXHU2NTUxXHU1MUZBXHUzMDZCXHU2MjEwXHU1MjlGXHUzMDU3XHUzMDVGXHVGRjAxXFxuXHU5MjQ0XHU3MjU5XHU1NkUzXHUzMDZFXHUzMERDXHUzMEI5XHUzMDBDXHUzMEFCXHUzMEIyXHUzMEVEXHUzMEE2XHUzMDBEXHUzMDkyXHU2NDgzXHU3ODM0XHVGRjAxXFxuXHU2NzAwXHU3RDQyXHUzMEI5XHUzMEIzXHUzMEEyOiAke3NuYXAuc2NvcmV9XHVGRjA4XHU2NzAwXHU5QUQ4OiAke3NuYXAuaGlnaFNjb3JlfVx1RkYwOWBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5wcmltYXJ5QnRuVHh0LnNldFRleHQoJ1x1MzA4Mlx1MzA0Nlx1NEUwMFx1NUVBNlx1OTA0QVx1MzA3NicpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmxhc3RNb2RhbFN0YXRlID0gJ25vbmUnO1xuICAgICAgdGhpcy5tb2RhbEdyb3VwLnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUNBbkIsc0JBQW1COzs7QUNFWixNQUFNLGNBQWM7QUFDcEIsTUFBTSxpQkFBaUI7QUFDdkIsTUFBTSxhQUFhO0FBQ25CLE1BQU0sYUFBYTtBQUNuQixNQUFNLGtCQUFrQjtBQUV4QixNQUFNLFVBQVU7QUFDaEIsTUFBTSxhQUFhO0FBRW5CLE1BQU0sUUFBc0I7QUFBQSxJQUNqQztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsU0FBUztBQUFBLFFBQ1AsRUFBRSxNQUFNLFFBQVEsTUFBTSxvREFBWSxTQUFTLEtBQUssU0FBUyxLQUFLLE9BQU8sR0FBRztBQUFBLFFBQ3hFLEVBQUUsTUFBTSxRQUFRLE1BQU0sOENBQVcsU0FBUyxNQUFNLFNBQVMsS0FBSyxPQUFPLElBQUksU0FBUyxJQUFJO0FBQUEsUUFDdEYsRUFBRSxNQUFNLFFBQVEsTUFBTSxvREFBWSxTQUFTLE1BQU0sU0FBUyxLQUFLLE9BQU8sSUFBSSxTQUFTLElBQUk7QUFBQSxNQUN6RjtBQUFBLE1BQ0EsT0FBTztBQUFBLFFBQ0wsRUFBRSxNQUFNLFNBQVMsR0FBRyxLQUFLLFNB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VSxHQUFHLGlCQUFpQjtBQUNuQyxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLFdBQVcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUM5RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLFdBQVcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUM5RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN0RCxXQUFLLFdBQVcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUM5RCxXQUFLLFNBQVMsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsR0FBRztBQUMxRCxXQUFLLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUd0RCxVQUFJLEtBQUssTUFBTSxTQUFTLFVBQVUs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TUFDRixXQUFXLEtBQUssV0FBVyxZQUFZO0FBQ3JDLGFBQUssV0FBVyxXQUFXLElBQUk7QUFDL0IsWUFBSSxLQUFLLG1CQUFtQixZQUFZO0FBQ3RDLGVBQUssaUJBQWlCO0FBQ3RCLGVBQUssU0FBUyxlQUFlLEdBQUcsUUFBUTtBQUN4QyxlQUFLLFdBQVcsUUFBUSw0Q0FBUyxFQUFFLFNBQVMsU0FBUztBQUNyRCxlQUFLLFVBQVU7QUFBQSxZQUNiLG1DQUFVLEtBQUssS0FBSztBQUFBLGtDQUFZLEtBQUssU0FBUztBQUFBO0FBQUEsVUFDaEQ7QUFDQSxlQUFLLGNBQWMsUUFBUSwwQkFBTTtBQUFBLFFBQ25DO0FBQUEsTUFDRixXQUFXLEtBQUssV0FBVyxXQUFXO0FBQ3BDLGFBQUssV0FBVyxXQUFXLElBQUk7QUFDL0IsWUFBSSxLQUFLLG1CQUFtQixXQUFXO0FBQ3JDLGVBQUssaUJBQWlCO0FBQ3RCLGVBQUssU0FBUyxlQUFlLEdBQUcsUUFBUTtBQUN4QyxlQUFLLFdBQVcsUUFBUSxrREFBVSxFQUFFLFNBQVMsU0FBUztBQUN0RCxlQUFLLFVBQVU7QUFBQSxZQUNiO0FBQUE7QUFBQSxrQ0FBMkMsS0FBSyxLQUFLLHVCQUFRLEtBQUssU0FBUztBQUFBLFVBQzdFO0FBQ0EsZUFBSyxjQUFjLFFBQVEsc0NBQVE7QUFBQSxRQUNyQztBQUFBLE1BQ0YsT0FBTztBQUNMLGFBQUssaUJBQWlCO0FBQ3RCLGFBQUssV0FBVyxXQUFXLEtBQUs7QUFBQSxNQUNsQztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QVJyY0EsTUFBTSxTQUF1QztBQUFBLElBQzNDLE1BQU0sZUFBQUMsUUFBTztBQUFBLElBQ2IsUUFBUTtBQUFBLElBQ1IsT0FBTyxPQUFPLGNBQWM7QUFBQSxJQUM1QixRQUFRLE9BQU8sZUFBZTtBQUFBLElBQzlCLGlCQUFpQjtBQUFBLElBQ2pCLFVBQVU7QUFBQSxJQUNWLGFBQWE7QUFBQSxJQUNiLE9BQU87QUFBQSxNQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxJQUMzQjtBQUFBLElBQ0EsT0FBTyxDQUFDLFdBQVcsWUFBWSxXQUFXLFFBQVE7QUFBQSxFQUNwRDtBQUVBLE1BQU0sT0FBTyxJQUFJLGVBQUFBLFFBQU8sS0FBSyxNQUFNOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
