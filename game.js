(() => {
  "use strict";

  // =========================================================================
  // CONSTANTS & DIRECTIONS
  // =========================================================================
  const DIR = { N: 0, E: 1, S: 2, W: 3 };
  const DX = [0, 1, 0, -1];
  const DY = [-1, 0, 1, 0];
  const OPPOSITE = [2, 3, 0, 1];

  const STORAGE_KEY = "cobalt_interferometer_save_v1";

  // =========================================================================
  // LEVEL DEFINITIONS
  // Legend:
  //   # = Rock wall
  //   . = Empty floor (movable pieces allowed)
  //   O = Magnetic Ore Crystal (obstacle)
  //   C = Narrow Energy Channel (waves pass, pieces cannot sit)
  //   S = Cobalt Energy Source (emits E)
  //   R = Destructive Ripple Emitter (emits W)
  //   T = Target Core
  // =========================================================================
  const LEVELS = [
    {
      id: 0,
      name: "LEVEL 1 – COBALT MINES",
      shortName: "Cobalt Mines",
      difficulty: "EASY",
      description: "Two-node interferometer. Learn to split waves, cancel a destructive ripple, and stabilize the target channel.",
      cols: 8,
      rows: 6,
      moves: 5,
      tremorInterval: 0, // No tremors in Level 1
      tutorial: true,
      map: [
        "#####T##",
        "#....C.#",
        "S......#",
        "#......#",
        "#......R",
        "########"
      ],
      sources: [{ x: 0, y: 2, dir: DIR.E, phase: 1 }],
      ripples: [{ id: "r1", x: 7, y: 4, dir: DIR.W, phase: 1 }],
      pieces: [
        { id: "p1", type: "SPLITTER", x: 2, y: 3 },
        { id: "p2", type: "MIRROR_NW", x: 3, y: 4 },
        { id: "p3", type: "MIRROR_NE", x: 5, y: 3 }
      ]
    },
    {
      id: 1,
      name: "LEVEL 2 – DEEP CRUST CHAMBER",
      shortName: "Deep Crust Chamber",
      difficulty: "MEDIUM",
      description: "Multiple interferometer nodes, strict move budget, and periodic magnetic ore tremors that disturb splitter positions.",
      cols: 9,
      rows: 7,
      moves: 6,
      tremorInterval: 12.0, // Seconds between magnetic ore tremors
      tutorial: false,
      map: [
        "###O#O###",
        "#.......R",
        "#.......#",
        "S....O.CT",
        "#.......#",
        "#.......R",
        "###O#O###"
      ],
      sources: [{ x: 0, y: 3, dir: DIR.E, phase: 1 }],
      ripples: [
        { id: "r1", x: 8, y: 1, dir: DIR.W, phase: 1 },
        { id: "r2", x: 8, y: 5, dir: DIR.W, phase: 1 }
      ],
      pieces: [
        { id: "p1", type: "SPLITTER", x: 2, y: 2 },
        { id: "p2", type: "MIRROR_NE", x: 1, y: 1 },
        { id: "p3", type: "MIRROR_NW", x: 1, y: 5 },
        { id: "p4", type: "MIRROR_NE", x: 4, y: 4 },
        { id: "p5", type: "MIRROR_NW", x: 4, y: 2 },
        { id: "p6", type: "MIRROR_NW", x: 6, y: 2 },
        { id: "p7", type: "MIRROR_NE", x: 6, y: 4 }
      ]
    },
    {
      id: 2,
      name: "LEVEL 3 – RESONANCE VAULT",
      shortName: "Resonance Vault",
      difficulty: "HARD",
      description: "Three-way interference vault. Route dual vertical and horizontal branches to neutralize three opposing ripples.",
      cols: 10,
      rows: 7,
      moves: 5,
      tremorInterval: 15.0,
      tutorial: false,
      map: [
        "###R#O####",
        "#........#",
        "#........R",
        "S.......CT",
        "#........R",
        "#........#",
        "##########"
      ],
      sources: [{ x: 0, y: 3, dir: DIR.E, phase: 1 }],
      ripples: [
        { id: "r1", x: 3, y: 0, dir: DIR.S, phase: 1 },
        { id: "r2", x: 9, y: 2, dir: DIR.W, phase: 1 },
        { id: "r3", x: 9, y: 4, dir: DIR.W, phase: 1 }
      ],
      pieces: [
        { id: "p1", type: "SPLITTER", x: 2, y: 2 },
        { id: "p2", type: "MIRROR_NE", x: 2, y: 1 },
        { id: "p3", type: "SPLITTER", x: 3, y: 2 },
        { id: "p4", type: "MIRROR_NW", x: 5, y: 1 },
        { id: "p5", type: "MIRROR_NW", x: 6, y: 2 },
        { id: "p6", type: "MIRROR_NW", x: 1, y: 4 }
      ]
    },
    {
      id: 3,
      name: "LEVEL 4 – PHASE CORRIDOR",
      shortName: "Phase Corridor",
      difficulty: "HARD",
      description: "Route energy around magnetic ore blocks to feed the vertical target channel while cancelling twin ripples.",
      cols: 10,
      rows: 7,
      moves: 6,
      tremorInterval: 14.0,
      tutorial: false,
      map: [
        "######T###",
        "#..O..C..#",
        "#........R",
        "S.....O..#",
        "#........R",
        "#..O.....#",
        "##########"
      ],
      sources: [{ x: 0, y: 3, dir: DIR.E, phase: 1 }],
      ripples: [
        { id: "r1", x: 9, y: 2, dir: DIR.W, phase: 1 },
        { id: "r2", x: 9, y: 4, dir: DIR.W, phase: 1 }
      ],
      pieces: [
        { id: "p1", type: "SPLITTER", x: 2, y: 2 },
        { id: "p2", type: "MIRROR_NE", x: 1, y: 1 },
        { id: "p3", type: "SPLITTER", x: 4, y: 1 },
        { id: "p4", type: "MIRROR_NW", x: 5, y: 3 },
        { id: "p5", type: "SPLITTER", x: 7, y: 2 },
        { id: "p6", type: "MIRROR_NW", x: 1, y: 4 }
      ]
    },
    {
      id: 4,
      name: "LEVEL 5 – COBALT CORE",
      shortName: "Cobalt Core",
      difficulty: "EXPERT",
      description: "Final deep-crust sector. Rapid ore tremors and three high-energy interference emitters guard the core.",
      cols: 10,
      rows: 8,
      moves: 6,
      tremorInterval: 11.0,
      tutorial: false,
      map: [
        "###R##R###",
        "#........#",
        "#..O...O.#",
        "S.......CT",
        "#..O...O.#",
        "#........R",
        "#........#",
        "##########"
      ],
      sources: [{ x: 0, y: 3, dir: DIR.E, phase: 1 }],
      ripples: [
        { id: "r1", x: 3, y: 0, dir: DIR.S, phase: 1 },
        { id: "r2", x: 6, y: 0, dir: DIR.S, phase: 1 },
        { id: "r3", x: 9, y: 5, dir: DIR.W, phase: 1 }
      ],
      pieces: [
        { id: "p1", type: "SPLITTER", x: 2, y: 2 },
        { id: "p2", type: "MIRROR_NE", x: 1, y: 1 },
        { id: "p3", type: "SPLITTER", x: 4, y: 1 },
        { id: "p4", type: "MIRROR_NE", x: 7, y: 1 },
        { id: "p5", type: "MIRROR_NW", x: 1, y: 5 }
      ]
    }
  ];

  // =========================================================================
  // PERSISTENCE (localStorage)
  // =========================================================================
  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedLevel: typeof parsed.unlockedLevel === "number" ? parsed.unlockedLevel : 0,
          bestScores: parsed.bestScores || {},
          bestStars: parsed.bestStars || {},
          muted: Boolean(parsed.muted),
          unlockAll: Boolean(parsed.unlockAll)
        };
      }
    } catch (_) {}
    return { unlockedLevel: 0, bestScores: {}, bestStars: {}, muted: false, unlockAll: false };
  }

  function writeSave(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  let saveData = loadSave();

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const screens = {
    menu: document.getElementById("screen-menu"),
    how: document.getElementById("screen-how"),
    levels: document.getElementById("screen-levels"),
    game: document.getElementById("screen-game")
  };

  const overlays = {
    pause: document.getElementById("overlay-pause"),
    victory: document.getElementById("overlay-victory"),
    gameover: document.getElementById("overlay-gameover")
  };

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const hudLevelName = document.getElementById("hud-level-name");
  const hudRipples = document.getElementById("hud-ripples");
  const hudTargetStatus = document.getElementById("hud-target-status");
  const hudMoves = document.getElementById("hud-moves");
  const movesBox = document.getElementById("moves-box");
  const tremorBox = document.getElementById("tremor-box");
  const tremorFill = document.getElementById("tremor-fill");
  const tutorialBanner = document.getElementById("tutorial-banner");
  const toastMsg = document.getElementById("toast-msg");
  const btnMute = document.getElementById("btn-mute");
  const btnUndo = document.getElementById("btn-undo");

  // =========================================================================
  // WEB AUDIO SYNTHESIZER
  // =========================================================================
  const SoundFX = (() => {
    let audioCtx = null;

    function ensureCtx() {
      if (saveData.muted) return null;
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    return {
      select: () => playTone(520, 0.06, "triangle", 0.05),
      move: () => playTone(320, 0.09, "sine", 0.07),
      cancel: () => {
        playTone(587.33, 0.14, "triangle", 0.08, 0);
        playTone(880, 0.22, "sine", 0.09, 0.06);
      },
      tremor: () => {
        playTone(95, 0.28, "sawtooth", 0.07, 0);
        playTone(72, 0.32, "triangle", 0.06, 0.08);
      },
      victory: () => {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          playTone(f, 0.28, "triangle", 0.08, idx * 0.08);
        });
      },
      gameover: () => {
        playTone(260, 0.22, "sawtooth", 0.07, 0);
        playTone(196, 0.35, "sawtooth", 0.07, 0.16);
      }
    };
  })();

  function updateMuteButton() {
    btnMute.textContent = saveData.muted ? "🔇 Muted" : "🔊 Sound";
  }
  updateMuteButton();

  const winScoreEl = document.getElementById("win-score");
  const winMovesEl = document.getElementById("win-moves");
  const winStarsEl = document.getElementById("win-stars");
  const winBreakdownEl = document.getElementById("win-breakdown");
  const btnNextLevel = document.getElementById("btn-next-level");

  const levelListEl = document.getElementById("level-list");

  // =========================================================================
  // GAME STATE
  // =========================================================================
  let state = {
    activeScreen: "menu",
    levelIndex: 0,
    level: null,
    grid: [],
    pieces: [],
    selectedId: null,
    movesLeft: 0,
    movesUsed: 0,
    score: 0,
    paused: false,
    ended: false,
    refundedRipples: new Set(),
    history: [],
    cancelledCount: 0,
    targetReached: false,
    // Wave simulation results
    stableSegments: [],
    rippleSegments: [],
    cancellations: [], // { x, y, rippleId }
    // Visual effects
    particles: [],
    bursts: [],
    ambientMotes: [],
    shakeTime: 0,
    tremorTimer: 0,
    tremorWarning: false,
    lastTime: 0,
    animTime: 0,
    // Canvas layout
    tileSize: 64,
    offsetX: 0,
    offsetY: 0,
    // Touch/drag tracking
    dragPieceId: null,
    dragStartCell: null,
    hoverCell: null
  };

  let toastTimeout = null;

  // =========================================================================
  // NAVIGATION & UI HELPERS
  // =========================================================================
  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    state.activeScreen = name;
    hideAllOverlays();
    if (name === "levels") {
      refreshLevelSelectUI();
    }
    if (name === "game") {
      resizeCanvas();
    }
  }

  function hideAllOverlays() {
    Object.values(overlays).forEach((o) => o.classList.add("hidden"));
  }

  function showToast(text, duration = 1800) {
    toastMsg.textContent = text;
    toastMsg.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastMsg.classList.add("hidden");
    }, duration);
  }

  function refreshLevelSelectUI() {
    levelListEl.innerHTML = "";
    const btnUnlockAll = document.getElementById("btn-unlock-all");
    if (btnUnlockAll) {
      btnUnlockAll.textContent = saveData.unlockAll ? "PRACTICE: ON" : "PRACTICE: OFF";
    }
    LEVELS.forEach((lvl, idx) => {
      const unlocked = saveData.unlockAll || idx <= saveData.unlockedLevel;
      const card = document.createElement("div");
      card.className = `level-card${unlocked ? "" : " locked"}`;
      card.dataset.level = idx;

      const best = saveData.bestScores[idx];
      const stars = saveData.bestStars[idx] || 0;
      const starText = stars > 0 ? "★".repeat(stars) + "☆".repeat(3 - stars) : "";
      card.innerHTML = `
        <div class="level-meta">
          <span class="level-tag">LEVEL ${idx + 1} • ${lvl.difficulty}</span>
          <h3>${lvl.shortName}</h3>
          <p>${lvl.description}</p>
        </div>
        <div class="level-status">
          ${starText ? `<span class="level-stars">${starText}</span>` : ""}
          <span class="best-score">${best ? `BEST: ${best}` : ""}</span>
          <button class="btn btn-primary btn-select-level" data-level="${idx}" ${unlocked ? "" : "disabled"}>${unlocked ? "LAUNCH" : "LOCKED"}</button>
        </div>
      `;

      const btn = card.querySelector(".btn-select-level");
      btn.addEventListener("click", () => {
        if (saveData.unlockAll || idx <= saveData.unlockedLevel) {
          startLevel(idx);
        }
      });

      levelListEl.appendChild(card);
    });
  }

  // =========================================================================
  // LEVEL INITIALIZATION
  // =========================================================================
  function startLevel(index) {
    const lvl = LEVELS[index];
    state.levelIndex = index;
    state.level = lvl;
    state.grid = lvl.map.map((row) => row.split(""));
    state.pieces = lvl.pieces.map((p) => ({ ...p, renderX: p.x, renderY: p.y }));
    state.selectedId = state.pieces.length > 0 ? state.pieces[0].id : null;
    state.movesLeft = lvl.moves;
    state.movesUsed = 0;
    state.score = 0;
    state.paused = false;
    state.ended = false;
    state.refundedRipples = new Set();
    state.history = [];
    state.cancelledCount = 0;
    state.targetReached = false;
    state.particles = [];
    state.bursts = [];
    state.ambientMotes = Array.from({ length: 24 }, () => ({
      x: Math.random() * lvl.cols,
      y: Math.random() * lvl.rows,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.06 - Math.random() * 0.14,
      r: 1 + Math.random() * 1.4,
      alpha: 0.12 + Math.random() * 0.25
    }));
    state.shakeTime = 0;
    state.tremorTimer = lvl.tremorInterval;
    state.tremorWarning = false;

    hudLevelName.textContent = lvl.name;
    tutorialBanner.classList.toggle("hidden", !lvl.tutorial);
    tremorBox.classList.toggle("hidden", lvl.tremorInterval <= 0);

    showScreen("game");
    recomputeWaves(false);
    updateHUD();
  }

  function updateHUD() {
    hudMoves.textContent = state.movesLeft;
    movesBox.classList.toggle("low", state.movesLeft <= 1 && !state.ended);
    const totalRipples = state.level.ripples.length;
    hudRipples.textContent = `Ripples Cancelled: ${state.cancelledCount} / ${totalRipples}`;

    const allCancelled = state.cancelledCount === totalRipples;
    hudTargetStatus.classList.remove("aligned", "locked");
    if (state.targetReached && allCancelled) {
      hudTargetStatus.textContent = "CORE: LOCKED";
      hudTargetStatus.classList.add("locked");
    } else if (state.targetReached) {
      hudTargetStatus.textContent = "CORE: CLEAR RIPPLES";
      hudTargetStatus.classList.add("aligned");
    } else {
      hudTargetStatus.textContent = "CORE: UNALIGNED";
    }

    if (state.level.tremorInterval > 0) {
      const pct = Math.max(0, Math.min(100, ((state.level.tremorInterval - state.tremorTimer) / state.level.tremorInterval) * 100));
      tremorFill.style.width = `${pct}%`;
      tremorBox.classList.toggle("warning", state.tremorWarning && !state.ended);
    }

    btnUndo.disabled = state.history.length === 0 || state.ended;
  }

  function flashMoveRefund() {
    movesBox.classList.remove("refund");
    void movesBox.offsetWidth;
    movesBox.classList.add("refund");
    setTimeout(() => movesBox.classList.remove("refund"), 650);
  }

  // =========================================================================
  // GRID & PIECE HELPERS
  // =========================================================================
  function inBounds(x, y) {
    return x >= 0 && y >= 0 && x < state.level.cols && y < state.level.rows;
  }

  function getPieceAt(x, y) {
    return state.pieces.find((p) => p.x === x && p.y === y) || null;
  }

  function canOccupy(x, y) {
    if (!inBounds(x, y)) return false;
    if (state.grid[y][x] !== ".") return false;
    if (getPieceAt(x, y)) return false;
    return true;
  }

  function getAdjacentMoves(piece) {
    const valid = [];
    for (let d = 0; d < 4; d++) {
      const nx = piece.x + DX[d];
      const ny = piece.y + DY[d];
      if (canOccupy(nx, ny)) {
        valid.push({ x: nx, y: ny, dir: d });
      }
    }
    return valid;
  }

  // =========================================================================
  // WAVE PROPAGATION & EXACT CANCELLATION LOGIC
  // =========================================================================
  function getOutgoingDirs(piece, inDir) {
    if (piece.type === "SPLITTER") {
      // Splits into straight + 90 deg left + 90 deg right
      return [inDir, (inDir + 1) % 4, (inDir + 3) % 4];
    }
    if (piece.type === "MIRROR_NE") {
      // '/' : N<->E, S<->W
      const map = { [DIR.N]: DIR.E, [DIR.E]: DIR.N, [DIR.S]: DIR.W, [DIR.W]: DIR.S };
      return [map[inDir]];
    }
    if (piece.type === "MIRROR_NW") {
      // '\' : N<->W, S<->E
      const map = { [DIR.N]: DIR.W, [DIR.W]: DIR.N, [DIR.S]: DIR.E, [DIR.E]: DIR.S };
      return [map[inDir]];
    }
    return [inDir];
  }

  function isBlockingCell(ch) {
    return ch === "#" || ch === "O";
  }

  function recomputeWaves(triggerEffects = true) {
    const lvl = state.level;
    const stableSegs = [];
    const stableVisited = new Set();

    // 1. Propagate stable wave(s) from SOURCE
    const queue = [];
    for (const src of lvl.sources) {
      queue.push({ x: src.x, y: src.y, dir: src.dir, phase: src.phase });
    }

    while (queue.length > 0) {
      const cur = queue.shift();
      const nx = cur.x + DX[cur.dir];
      const ny = cur.y + DY[cur.dir];
      if (!inBounds(nx, ny)) continue;

      const cell = state.grid[ny][nx];
      if (isBlockingCell(cell)) continue;

      const edgeKey = `${cur.x},${cur.y}->${nx},${ny},${cur.dir}`;
      if (stableVisited.has(edgeKey)) continue;
      stableVisited.add(edgeKey);

      const seg = {
        x1: cur.x,
        y1: cur.y,
        x2: nx,
        y2: ny,
        dir: cur.dir,
        phase: cur.phase,
        trimmed: false
      };
      stableSegs.push(seg);

      // If it hits Target, stop propagating further
      if (cell === "T") continue;

      const piece = getPieceAt(nx, ny);
      if (piece) {
        const outDirs = getOutgoingDirs(piece, cur.dir);
        for (const od of outDirs) {
          queue.push({ x: nx, y: ny, dir: od, phase: cur.phase });
        }
      } else {
        queue.push({ x: nx, y: ny, dir: cur.dir, phase: cur.phase });
      }
    }

    // 2. Propagate ripple waves & check exact opposing-wave cancellations
    const rippleSegs = [];
    const cancellations = [];

    for (const rip of lvl.ripples) {
      const rVisited = new Set();
      const rQueue = [{ x: rip.x, y: rip.y, dir: rip.dir, phase: rip.phase }];
      let cancelledThisRipple = false;

      while (rQueue.length > 0 && !cancelledThisRipple) {
        const cur = rQueue.shift();
        const nx = cur.x + DX[cur.dir];
        const ny = cur.y + DY[cur.dir];
        if (!inBounds(nx, ny)) continue;

        const cell = state.grid[ny][nx];
        if (isBlockingCell(cell)) continue;

        const rKey = `${cur.x},${cur.y}->${nx},${ny},${cur.dir}`;
        if (rVisited.has(rKey)) continue;
        rVisited.add(rKey);

        // Check head-on collision with opposing stable wave on this exact edge
        const oppDir = OPPOSITE[cur.dir];
        const headOnEdge = stableSegs.find(
          (s) =>
            !s.trimmed &&
            s.x1 === nx &&
            s.y1 === ny &&
            s.x2 === cur.x &&
            s.y2 === cur.y &&
            s.dir === oppDir &&
            s.phase === cur.phase
        );

        if (headOnEdge) {
          // Exact cancellation at midpoint of edge
          cancelledThisRipple = true;
          headOnEdge.trimmed = true;
          cancellations.push({
            x: (cur.x + nx) / 2,
            y: (cur.y + ny) / 2,
            rippleId: rip.id
          });
          // Trim downstream stable segments from (cur.x, cur.y) along oppDir
          trimDownstreamStable(stableSegs, cur.x, cur.y, oppDir);
          break;
        }

        // Check meeting on destination cell (nx, ny) with opposing direction & matching phase
        const sameCellOpp = stableSegs.find(
          (s) =>
            !s.trimmed &&
            s.x2 === nx &&
            s.y2 === ny &&
            s.dir === oppDir &&
            s.phase === cur.phase
        );

        rippleSegs.push({
          x1: cur.x,
          y1: cur.y,
          x2: nx,
          y2: ny,
          dir: cur.dir,
          phase: cur.phase,
          rippleId: rip.id
        });

        if (sameCellOpp) {
          cancelledThisRipple = true;
          cancellations.push({ x: nx, y: ny, rippleId: rip.id });
          trimDownstreamStable(stableSegs, nx, ny, oppDir);
          break;
        }

        if (cell === "T") continue;

        const piece = getPieceAt(nx, ny);
        if (piece) {
          const outDirs = getOutgoingDirs(piece, cur.dir);
          for (const od of outDirs) {
            rQueue.push({ x: nx, y: ny, dir: od, phase: cur.phase });
          }
        } else {
          rQueue.push({ x: nx, y: ny, dir: cur.dir, phase: cur.phase });
        }
      }
    }

    state.stableSegments = stableSegs.filter((s) => !s.trimmed);
    state.rippleSegments = rippleSegs;
    state.cancellations = cancellations;
    state.cancelledCount = cancellations.length;

    // Check if Target ('T') is reached by an untrimmed stable segment
    state.targetReached = state.stableSegments.some(
      (s) => state.grid[s.y2][s.x2] === "T"
    );

    // Handle cancellation visual bursts & move refunds
    if (triggerEffects) {
      for (const c of cancellations) {
        if (!state.refundedRipples.has(c.rippleId)) {
          state.refundedRipples.add(c.rippleId);
          state.movesLeft += 1;
          state.score += 250;
          flashMoveRefund();
          showToast("EXACT CANCELLATION! +1 MOVE REFUNDED");
          spawnCancellationBurst(c.x, c.y);
          SoundFX.cancel();
        } else {
          spawnCancellationBurst(c.x, c.y, 10);
        }
      }
    }
  }

  function trimDownstreamStable(stableSegs, startX, startY, dir) {
    // Remove segments continuing past the cancellation point along that branch
    const toTrim = [{ x: startX, y: startY, dir }];
    const seen = new Set();
    while (toTrim.length > 0) {
      const cur = toTrim.shift();
      const key = `${cur.x},${cur.y},${cur.dir}`;
      if (seen.has(key)) continue;
      seen.add(key);

      for (const s of stableSegs) {
        if (!s.trimmed && s.x1 === cur.x && s.y1 === cur.y && s.dir === cur.dir) {
          s.trimmed = true;
          toTrim.push({ x: s.x2, y: s.y2, dir: s.dir });
        }
      }
    }
  }

  // =========================================================================
  // PLAYER MOVEMENT & WIN/LOSE CHECKS
  // =========================================================================
  function movePiece(piece, targetX, targetY) {
    if (state.paused || state.ended) return false;
    if (!canOccupy(targetX, targetY)) return false;

    const dist = Math.abs(piece.x - targetX) + Math.abs(piece.y - targetY);
    if (dist !== 1) return false;

    state.history.push({
      pieces: state.pieces.map((p) => ({ ...p })),
      movesLeft: state.movesLeft,
      movesUsed: state.movesUsed,
      score: state.score,
      refundedRipples: Array.from(state.refundedRipples),
      selectedId: state.selectedId
    });

    piece.x = targetX;
    piece.y = targetY;
    state.movesLeft -= 1;
    state.movesUsed += 1;

    spawnMoveParticles(targetX, targetY);
    SoundFX.move();
    recomputeWaves(true);
    updateHUD();
    checkEndConditions();
    return true;
  }

  function undoLastMove() {
    if (state.paused || state.ended || state.history.length === 0) return false;
    const prev = state.history.pop();
    state.pieces = prev.pieces.map((p) => ({ ...p, renderX: p.x, renderY: p.y }));
    state.movesLeft = prev.movesLeft;
    state.movesUsed = prev.movesUsed;
    state.score = prev.score;
    state.refundedRipples = new Set(prev.refundedRipples);
    state.selectedId = prev.selectedId;
    SoundFX.select();
    recomputeWaves(false);
    updateHUD();
    showToast("MOVE UNDONE", 1100);
    return true;
  }

  function checkEndConditions() {
    const allRipplesCancelled = state.cancelledCount === state.level.ripples.length;

    if (state.targetReached && allRipplesCancelled) {
      state.ended = true;
      const moveBonus = state.movesLeft * 150;
      const levelBonus = (state.levelIndex + 1) * 500;
      const finalScore = state.score + moveBonus + levelBonus;
      const earnedStars = state.movesLeft >= 4 ? 3 : state.movesLeft >= 2 ? 2 : 1;

      // Save progress
      if (saveData.unlockedLevel <= state.levelIndex && state.levelIndex + 1 < LEVELS.length) {
        saveData.unlockedLevel = state.levelIndex + 1;
      }
      const prevBest = saveData.bestScores[state.levelIndex] || 0;
      if (finalScore > prevBest) {
        saveData.bestScores[state.levelIndex] = finalScore;
      }
      const prevStars = saveData.bestStars[state.levelIndex] || 0;
      if (earnedStars > prevStars) {
        saveData.bestStars[state.levelIndex] = earnedStars;
      }
      writeSave(saveData);

      winStarsEl.textContent = "★".repeat(earnedStars) + "☆".repeat(3 - earnedStars);
      winScoreEl.textContent = finalScore;
      winMovesEl.textContent = state.movesUsed;
      winBreakdownEl.textContent = `Base: +${levelBonus} • Cancellations: +${state.score} • Move Bonus (${state.movesLeft} left): +${moveBonus}`;

      if (state.levelIndex + 1 < LEVELS.length) {
        btnNextLevel.textContent = "NEXT LEVEL";
        btnNextLevel.onclick = () => {
          hideAllOverlays();
          startLevel(state.levelIndex + 1);
        };
      } else {
        btnNextLevel.textContent = "PLAY AGAIN";
        btnNextLevel.onclick = () => {
          hideAllOverlays();
          startLevel(state.levelIndex);
        };
      }

      setTimeout(() => {
        if (state.ended) {
          SoundFX.victory();
          overlays.victory.classList.remove("hidden");
        }
      }, 450);
      return;
    }

    if (state.movesLeft <= 0) {
      state.ended = true;
      setTimeout(() => {
        if (state.ended) {
          SoundFX.gameover();
          overlays.gameover.classList.remove("hidden");
        }
      }, 300);
    }
  }

  // =========================================================================
  // MAGNETIC ORE TREMORS (LEVEL 2)
  // =========================================================================
  function triggerOreTremor() {
    state.shakeTime = 0.45;
    // Find movable pieces that have at least 1 adjacent empty cell
    const candidates = state.pieces.filter((p) => getAdjacentMoves(p).length > 0);
    if (candidates.length === 0) return;

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    const adj = getAdjacentMoves(chosen);
    // Prefer destination tiles that still leave room to maneuver
    const safeAdj = adj.filter((m) => {
      let openNeighbors = 0;
      for (let d = 0; d < 4; d++) {
        const nx = m.x + DX[d];
        const ny = m.y + DY[d];
        if (inBounds(nx, ny) && state.grid[ny][nx] === "." && (!getPieceAt(nx, ny) || (nx === chosen.x && ny === chosen.y))) {
          openNeighbors++;
        }
      }
      return openNeighbors >= 2;
    });
    const pool = safeAdj.length > 0 ? safeAdj : adj;
    const dest = pool[Math.floor(Math.random() * pool.length)];

    chosen.x = dest.x;
    chosen.y = dest.y;
    spawnTremorParticles(dest.x, dest.y);
    SoundFX.tremor();
    showToast("MAGNETIC ORE TREMOR! SPLITTER SHIFTED", 2000);

    recomputeWaves(true);
    updateHUD();
    checkEndConditions();
  }

  // =========================================================================
  // PARTICLES & VISUAL EFFECTS
  // =========================================================================
  function spawnCancellationBurst(gx, gy, count = 24) {
    state.bursts.push({ x: gx, y: gy, life: 1.0 });
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 1.2 + Math.random() * 2.8;
      state.particles.push({
        x: gx,
        y: gy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1.0,
        color: i % 2 === 0 ? "#00f0ff" : "#ffffff",
        size: 2.5 + Math.random() * 2.5
      });
    }
  }

  function spawnMoveParticles(gx, gy) {
    for (let i = 0; i < 8; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.6 + Math.random() * 1.2;
      state.particles.push({
        x: gx,
        y: gy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.7,
        color: "#38bdf8",
        size: 2
      });
    }
  }

  function spawnTremorParticles(gx, gy) {
    for (let i = 0; i < 14; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 1.8;
      state.particles.push({
        x: gx,
        y: gy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.9,
        color: "#f59e0b",
        size: 2.5
      });
    }
  }

  // =========================================================================
  // CANVAS RENDERING
  // =========================================================================
  function resizeCanvas() {
    if (!state.level) return;
    const wrap = canvas.parentElement;
    if (!wrap || wrap.clientWidth <= 0 || wrap.clientHeight <= 0) return;
    const maxW = wrap.clientWidth - 8;
    const maxH = wrap.clientHeight - 8;
    const tile = Math.floor(Math.min(maxW / state.level.cols, maxH / state.level.rows));
    state.tileSize = Math.max(36, Math.min(84, tile));
    canvas.width = state.tileSize * state.level.cols;
    canvas.height = state.tileSize * state.level.rows;
    state.offsetX = 0;
    state.offsetY = 0;
  }

  function cellCenter(gx, gy) {
    const ts = state.tileSize;
    return {
      cx: gx * ts + ts / 2,
      cy: gy * ts + ts / 2
    };
  }

  function draw(dt) {
    if (!state.level || state.activeScreen !== "game") return;

    const ts = state.tileSize;
    const cols = state.level.cols;
    const rows = state.level.rows;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Screen shake on magnetic ore tremor
    if (state.shakeTime > 0) {
      const mag = state.shakeTime * 12;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // 1. Draw Grid Cells
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const ch = state.grid[y][x];
        const px = x * ts;
        const py = y * ts;

        if (ch === "#") {
          // Deep-crust rock wall
          ctx.fillStyle = "#0b1120";
          ctx.fillRect(px, py, ts, ts);
          ctx.strokeStyle = "#162033";
          ctx.lineWidth = 1;
          ctx.strokeRect(px + 1, py + 1, ts - 2, ts - 2);
        } else if (ch === "O") {
          // Magnetic Ore Crystal
          ctx.fillStyle = "#0b1120";
          ctx.fillRect(px, py, ts, ts);
          drawOreCrystal(px, py, ts);
        } else if (ch === "C") {
          // Narrow Energy Channel
          ctx.fillStyle = "#091224";
          ctx.fillRect(px, py, ts, ts);
          ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
          ctx.fillRect(px + ts * 0.25, py + ts * 0.25, ts * 0.5, ts * 0.5);
          ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
          ctx.lineWidth = 2;
          ctx.strokeRect(px + ts * 0.22, py + ts * 0.22, ts * 0.56, ts * 0.56);
        } else {
          // Playable floor / node tile
          ctx.fillStyle = (x + y) % 2 === 0 ? "#0f172a" : "#111b31";
          ctx.fillRect(px, py, ts, ts);
          ctx.strokeStyle = "rgba(56, 189, 248, 0.1)";
          ctx.lineWidth = 1;
          ctx.strokeRect(px, py, ts, ts);
        }
      }
    }

    // 2. Highlight valid adjacent moves for selected piece
    const selectedPiece = state.pieces.find((p) => p.id === state.selectedId);
    if (selectedPiece && !state.ended) {
      const adj = getAdjacentMoves(selectedPiece);
      const pulse = 0.45 + 0.25 * Math.sin(state.animTime * 5);
      for (const m of adj) {
        const px = m.x * ts;
        const py = m.y * ts;
        const isHovered = state.hoverCell && state.hoverCell.x === m.x && state.hoverCell.y === m.y;
        ctx.fillStyle = `rgba(0, 240, 255, ${(isHovered ? 0.34 : pulse * 0.18)})`;
        ctx.fillRect(px + 3, py + 3, ts - 6, ts - 6);
        ctx.strokeStyle = `rgba(0, 240, 255, ${isHovered ? 0.95 : pulse})`;
        ctx.lineWidth = isHovered ? 2.5 : 2;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(px + 4, py + 4, ts - 8, ts - 8);
        ctx.setLineDash([]);
      }
    }

    // 3. Draw Animated Energy Waves
    drawWaveSegments(state.stableSegments, "#38bdf8", "#00f0ff", 1);
    drawWaveSegments(state.rippleSegments, "#f43f5e", "#fb7185", -1);

    // 4. Draw Sources, Ripples & Target
    for (const src of state.level.sources) {
      drawSourceNode(src.x, src.y, src.dir, ts);
    }
    for (const rip of state.level.ripples) {
      const isCancelled = state.cancellations.some((c) => c.rippleId === rip.id);
      drawRippleNode(rip.x, rip.y, rip.dir, ts, isCancelled);
    }
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (state.grid[y][x] === "T") {
          drawTargetNode(x, y, ts, state.targetReached && state.cancelledCount === state.level.ripples.length);
        }
      }
    }

    // 5. Draw Movable Wave-Splitters & Mirrors
    state.pieces.forEach((p, idx) => {
      drawPiece(p, p.id === state.selectedId, ts, idx + 1);
    });

    // 6. Draw Cancellation Glow Bursts & Particles
    for (const c of state.cancellations) {
      const { cx, cy } = cellCenter(c.x, c.y);
      const r = ts * (0.28 + 0.06 * Math.sin(state.animTime * 8));
      const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      grad.addColorStop(0.45, "rgba(0, 240, 255, 0.75)");
      grad.addColorStop(1, "rgba(0, 240, 255, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = state.bursts.length - 1; i >= 0; i--) {
      const b = state.bursts[i];
      b.life -= dt * 1.8;
      if (b.life <= 0) {
        state.bursts.splice(i, 1);
        continue;
      }
      const { cx, cy } = cellCenter(b.x, b.y);
      const rad = ts * (1.2 - b.life * 0.9);
      ctx.strokeStyle = `rgba(0, 240, 255, ${b.life})`;
      ctx.lineWidth = 3 * b.life;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt * 1.5;
      if (pt.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      const { cx, cy } = cellCenter(pt.x, pt.y);
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(cx, cy, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    for (const m of state.ambientMotes) {
      if (!state.paused && !state.ended) {
        m.x = (m.x + m.vx * dt + cols) % cols;
        m.y = (m.y + m.vy * dt + rows) % rows;
      }
      ctx.fillStyle = `rgba(56, 189, 248, ${m.alpha})`;
      ctx.beginPath();
      ctx.arc(m.x * ts, m.y * ts, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (state.tremorWarning && !state.ended) {
      const warnAlpha = 0.3 + 0.35 * Math.abs(Math.sin(state.animTime * 10));
      ctx.strokeStyle = `rgba(245, 158, 11, ${warnAlpha})`;
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
    }

    ctx.restore();
  }

  function drawOreCrystal(px, py, ts) {
    const cx = px + ts / 2;
    const cy = py + ts / 2;
    const pulse = state.tremorWarning ? 0.7 + 0.3 * Math.sin(state.animTime * 18) : 0.4;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = state.tremorWarning ? `rgba(245, 158, 11, ${pulse})` : "rgba(245, 158, 11, 0.35)";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -ts * 0.3);
    ctx.lineTo(ts * 0.24, -ts * 0.05);
    ctx.lineTo(ts * 0.16, ts * 0.28);
    ctx.lineTo(-ts * 0.18, ts * 0.25);
    ctx.lineTo(-ts * 0.25, -ts * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawWaveSegments(segs, baseColor, glowColor, speedSign) {
    if (segs.length === 0) return;
    const ts = state.tileSize;
    ctx.save();
    ctx.lineCap = "round";

    for (const s of segs) {
      const p1 = cellCenter(s.x1, s.y1);
      const p2 = cellCenter(s.x2, s.y2);

      // Outer glow beam
      ctx.strokeStyle = glowColor;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = Math.max(6, ts * 0.16);
      ctx.beginPath();
      ctx.moveTo(p1.cx, p1.cy);
      ctx.lineTo(p2.cx, p2.cy);
      ctx.stroke();

      // Core animated dashed wave showing direction
      ctx.globalAlpha = 0.95;
      ctx.strokeStyle = baseColor;
      ctx.lineWidth = Math.max(3, ts * 0.07);
      ctx.setLineDash([ts * 0.18, ts * 0.12]);
      ctx.lineDashOffset = -state.animTime * ts * 1.4 * speedSign;
      ctx.beginPath();
      ctx.moveTo(p1.cx, p1.cy);
      ctx.lineTo(p2.cx, p2.cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Traveling photon packet along segment
      const t = (state.animTime * 1.6) % 1;
      const px = p1.cx + (p2.cx - p1.cx) * t;
      const py = p1.cy + (p2.cy - p1.cy) * t;
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, py, Math.max(2, ts * 0.045), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawSourceNode(gx, gy, dir, ts) {
    const { cx, cy } = cellCenter(gx, gy);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = "#1e3a8a";
    ctx.strokeStyle = "#00f0ff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, ts * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner core
    ctx.fillStyle = "#00f0ff";
    ctx.beginPath();
    ctx.arc(0, 0, ts * 0.14, 0, Math.PI * 2);
    ctx.fill();

    // Direction arrow
    ctx.rotate((dir - 1) * (Math.PI / 2));
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(ts * 0.28, 0);
    ctx.lineTo(ts * 0.14, -ts * 0.09);
    ctx.lineTo(ts * 0.14, ts * 0.09);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawRippleNode(gx, gy, dir, ts, isCancelled) {
    const { cx, cy } = cellCenter(gx, gy);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = isCancelled ? "#064e3b" : "#4c0519";
    ctx.strokeStyle = isCancelled ? "#10b981" : "#f43f5e";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, ts * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isCancelled ? "#10b981" : "#fb7185";
    ctx.font = `bold ${Math.floor(ts * 0.26)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(isCancelled ? "✓" : "⚡", 0, 1);

    ctx.restore();
  }

  function drawTargetNode(gx, gy, ts, active) {
    const { cx, cy } = cellCenter(gx, gy);
    ctx.save();
    ctx.translate(cx, cy);
    const pulse = active ? 1 + 0.08 * Math.sin(state.animTime * 8) : 1;
    ctx.scale(pulse, pulse);

    ctx.fillStyle = active ? "#065f46" : "#0f172a";
    ctx.strokeStyle = active ? "#10b981" : "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, ts * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = active ? "#6ee7b7" : "#38bdf8";
    ctx.beginPath();
    ctx.arc(0, 0, ts * 0.15, 0, Math.PI * 2);
    ctx.fill();

    if (active) {
      ctx.strokeStyle = "rgba(110, 231, 183, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, ts * 0.43, state.animTime * 2, state.animTime * 2 + Math.PI * 1.3);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawPiece(piece, isSelected, ts, indexNum) {
    const rx = typeof piece.renderX === "number" ? piece.renderX : piece.x;
    const ry = typeof piece.renderY === "number" ? piece.renderY : piece.y;
    const { cx, cy } = cellCenter(rx, ry);
    ctx.save();
    ctx.translate(cx, cy);

    // Metallic housing
    const size = ts * 0.72;
    ctx.fillStyle = isSelected ? "#1e3a8a" : "#1e293b";
    ctx.strokeStyle = isSelected ? "#00f0ff" : "#64748b";
    ctx.lineWidth = isSelected ? 3 : 2;

    if (isSelected) {
      ctx.shadowColor = "#00f0ff";
      ctx.shadowBlur = 14;
    }

    ctx.beginPath();
    ctx.roundRect(-size / 2, -size / 2, size, size, 8);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Component symbol
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = Math.max(3, ts * 0.06);
    ctx.lineCap = "round";

    if (piece.type === "SPLITTER") {
      // Diamond + cross prism
      const r = ts * 0.22;
      ctx.fillStyle = "#00f0ff";
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.fill();
    } else if (piece.type === "MIRROR_NE") {
      // '/' mirror
      const r = ts * 0.22;
      ctx.beginPath();
      ctx.moveTo(-r, r);
      ctx.lineTo(r, -r);
      ctx.stroke();
    } else if (piece.type === "MIRROR_NW") {
      // '\' mirror
      const r = ts * 0.22;
      ctx.beginPath();
      ctx.moveTo(-r, -r);
      ctx.lineTo(r, r);
      ctx.stroke();
    }

    if (indexNum) {
      ctx.fillStyle = isSelected ? "#00f0ff" : "rgba(148, 163, 184, 0.75)";
      ctx.font = `bold ${Math.max(9, Math.floor(ts * 0.16))}px monospace`;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(String(indexNum), -size / 2 + 4, -size / 2 + 3);
    }

    ctx.restore();
  }

  // =========================================================================
  // MAIN ANIMATION LOOP
  // =========================================================================
  function loop(timestamp) {
    if (!state.lastTime) state.lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - state.lastTime) / 1000);
    state.lastTime = timestamp;

    if (state.activeScreen === "game" && !state.paused && !state.ended) {
      state.animTime += dt;
      const lerpFactor = Math.min(1, dt * 18);
      for (const p of state.pieces) {
        if (typeof p.renderX !== "number") p.renderX = p.x;
        if (typeof p.renderY !== "number") p.renderY = p.y;
        p.renderX += (p.x - p.renderX) * lerpFactor;
        p.renderY += (p.y - p.renderY) * lerpFactor;
      }
      if (state.shakeTime > 0) {
        state.shakeTime = Math.max(0, state.shakeTime - dt);
      }
      if (state.level && state.level.tremorInterval > 0) {
        state.tremorTimer -= dt;
        state.tremorWarning = state.tremorTimer <= 2.0;
        if (state.tremorTimer <= 0) {
          state.tremorTimer = state.level.tremorInterval;
          state.tremorWarning = false;
          triggerOreTremor();
        }
        updateHUD();
      }
    }

    draw(dt);
    requestAnimationFrame(loop);
  }

  // =========================================================================
  // INPUT HANDLING (Mouse, Keyboard, Touch Drag)
  // =========================================================================
  function getGridCoordsFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor(((clientX - rect.left) * scaleX) / state.tileSize);
    const y = Math.floor(((clientY - rect.top) * scaleY) / state.tileSize);
    return { x, y };
  }

  canvas.addEventListener("mousedown", (e) => {
    if (state.paused || state.ended) return;
    const { x, y } = getGridCoordsFromEvent(e);
    const clickedPiece = getPieceAt(x, y);

    if (clickedPiece) {
      state.selectedId = clickedPiece.id;
      state.dragPieceId = clickedPiece.id;
      state.dragStartCell = { x, y };
      return;
    }

    // If a piece is selected, clicking an adjacent valid tile moves it
    if (state.selectedId) {
      const sel = state.pieces.find((p) => p.id === state.selectedId);
      if (sel) {
        movePiece(sel, x, y);
      }
    }
  });

  canvas.addEventListener("mousemove", (e) => {
    if (state.paused || state.ended || !state.level) {
      canvas.style.cursor = "default";
      state.hoverCell = null;
      return;
    }
    const { x, y } = getGridCoordsFromEvent(e);
    if (!inBounds(x, y)) {
      canvas.style.cursor = "default";
      state.hoverCell = null;
      return;
    }
    state.hoverCell = { x, y };
    const overPiece = getPieceAt(x, y);
    const sel = state.pieces.find((p) => p.id === state.selectedId);
    const isAdjValid = sel && canOccupy(x, y) && Math.abs(sel.x - x) + Math.abs(sel.y - y) === 1;
    canvas.style.cursor = overPiece || isAdjValid ? "pointer" : "default";
  });

  canvas.addEventListener("mouseleave", () => {
    state.hoverCell = null;
    canvas.style.cursor = "default";
  });

  canvas.addEventListener("mouseup", (e) => {
    if (!state.dragPieceId) return;
    const { x, y } = getGridCoordsFromEvent(e);
    const piece = state.pieces.find((p) => p.id === state.dragPieceId);
    if (piece && (x !== piece.x || y !== piece.y)) {
      movePiece(piece, x, y);
    }
    state.dragPieceId = null;
    state.dragStartCell = null;
  });

  // Touch support for mobile drag & tap
  canvas.addEventListener("touchstart", (e) => {
    if (state.paused || state.ended) return;
    e.preventDefault();
    const { x, y } = getGridCoordsFromEvent(e);
    const touchedPiece = getPieceAt(x, y);
    if (touchedPiece) {
      state.selectedId = touchedPiece.id;
      state.dragPieceId = touchedPiece.id;
      state.dragStartCell = { x, y };
    } else if (state.selectedId) {
      const sel = state.pieces.find((p) => p.id === state.selectedId);
      if (sel) movePiece(sel, x, y);
    }
  }, { passive: false });

  canvas.addEventListener("touchmove", (e) => {
    if (!state.dragPieceId || state.paused || state.ended) return;
    e.preventDefault();
    const { x, y } = getGridCoordsFromEvent(e);
    const piece = state.pieces.find((p) => p.id === state.dragPieceId);
    if (piece && Math.abs(x - piece.x) + Math.abs(y - piece.y) === 1) {
      if (movePiece(piece, x, y)) {
        state.dragPieceId = null;
      }
    }
  }, { passive: false });

  canvas.addEventListener("touchend", () => {
    state.dragPieceId = null;
    state.dragStartCell = null;
  });

  window.addEventListener("keydown", (e) => {
    if (state.activeScreen !== "game") return;

    if (e.key === "Escape") {
      togglePause();
      return;
    }
    if (e.key === "r" || e.key === "R") {
      hideAllOverlays();
      startLevel(state.levelIndex);
      return;
    }
    if (e.key === "z" || e.key === "Z") {
      undoLastMove();
      return;
    }
    if (e.key === "m" || e.key === "M") {
      saveData.muted = !saveData.muted;
      writeSave(saveData);
      updateMuteButton();
      return;
    }
    if (state.paused || state.ended) return;

    if (e.key === "Tab") {
      e.preventDefault();
      if (state.pieces.length > 0) {
        const idx = state.pieces.findIndex((p) => p.id === state.selectedId);
        state.selectedId = state.pieces[(idx + 1) % state.pieces.length].id;
        SoundFX.select();
      }
      return;
    }

    if (/^[1-9]$/.test(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      if (idx < state.pieces.length) {
        state.selectedId = state.pieces[idx].id;
        SoundFX.select();
      }
      return;
    }

    const sel = state.pieces.find((p) => p.id === state.selectedId);
    if (!sel) return;

    let dx = 0, dy = 0;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") dy = -1;
    else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") dy = 1;
    else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") dx = -1;
    else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") dx = 1;
    else return;

    e.preventDefault();
    movePiece(sel, sel.x + dx, sel.y + dy);
  });

  window.addEventListener("resize", () => {
    if (state.activeScreen === "game") resizeCanvas();
  });

  // =========================================================================
  // BUTTON WIRING
  // =========================================================================
  function togglePause() {
    if (state.ended) return;
    state.paused = !state.paused;
    overlays.pause.classList.toggle("hidden", !state.paused);
  }

  document.getElementById("btn-play").addEventListener("click", () => showScreen("levels"));
  document.getElementById("btn-how").addEventListener("click", () => showScreen("how"));
  document.getElementById("btn-how-back").addEventListener("click", () => showScreen("menu"));
  document.getElementById("btn-levels-back").addEventListener("click", () => showScreen("menu"));

  document.getElementById("btn-unlock-all").addEventListener("click", () => {
    saveData.unlockAll = !saveData.unlockAll;
    writeSave(saveData);
    refreshLevelSelectUI();
  });

  const btnResetSave = document.getElementById("btn-reset-save");
  let resetConfirmTimer = null;
  btnResetSave.addEventListener("click", () => {
    if (btnResetSave.dataset.confirm === "1") {
      clearTimeout(resetConfirmTimer);
      btnResetSave.dataset.confirm = "0";
      btnResetSave.textContent = "RESET PROGRESS";
      saveData = { unlockedLevel: 0, bestScores: {}, bestStars: {}, muted: saveData.muted };
      writeSave(saveData);
      refreshLevelSelectUI();
      return;
    }
    btnResetSave.dataset.confirm = "1";
    btnResetSave.textContent = "CONFIRM RESET?";
    resetConfirmTimer = setTimeout(() => {
      btnResetSave.dataset.confirm = "0";
      btnResetSave.textContent = "RESET PROGRESS";
    }, 3000);
  });

  document.getElementById("btn-mute").addEventListener("click", () => {
    saveData.muted = !saveData.muted;
    writeSave(saveData);
    updateMuteButton();
  });

  document.getElementById("btn-undo").addEventListener("click", undoLastMove);

  document.getElementById("btn-restart").addEventListener("click", () => {
    hideAllOverlays();
    startLevel(state.levelIndex);
  });
  document.getElementById("btn-pause").addEventListener("click", togglePause);

  document.getElementById("btn-resume").addEventListener("click", togglePause);
  document.getElementById("btn-pause-restart").addEventListener("click", () => {
    hideAllOverlays();
    startLevel(state.levelIndex);
  });
  document.getElementById("btn-pause-levels").addEventListener("click", () => showScreen("levels"));
  document.getElementById("btn-pause-menu").addEventListener("click", () => showScreen("menu"));

  document.getElementById("btn-win-levels").addEventListener("click", () => showScreen("levels"));
  document.getElementById("btn-retry").addEventListener("click", () => {
    hideAllOverlays();
    startLevel(state.levelIndex);
  });
  document.getElementById("btn-over-menu").addEventListener("click", () => showScreen("menu"));

  // Start render loop
  requestAnimationFrame(loop);
})();
