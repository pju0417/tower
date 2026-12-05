"use strict";
const $ = (s) => document.querySelector(s);
const colors = ["#86e1c7", "#ffc36e", "#a2deff"];
// Catalog entries within a row represent the same rational number.
const rows = [
  [
    "1/10 정찰탑 긴 사거리로 선두 공격",
    "10/100 파편탑 대상 주변에 파편 피해",
    "0.1 속사탑 가까운 적에게 빠른 공격",
  ],
  [
    "1/5 관통탑 한 직선의 적 관통",
    "2/10 반사탑 가까운 적에게 한 번 반사",
    "0.2 표식탑 다른 타워가 줄 피해 증가",
  ],
  [
    "1/2 분할탑 서로 다른 두 적 동시 공격",
    "5/10 연사탑 약한 탄 세 발 연사",
    "0.5 감속탑 한 적의 이동 속도 감소",
  ],
  [
    "3/10 포물선탑 바위 너머로 공격",
    "30/100 파동탑 사거리 안 모든 적 공격",
    "0.3 가속탑 같은 적을 공격하면 가속",
  ],
  [
    "1/100 송곳탑 장갑 적에게 추가 피해",
    "10/1000 지뢰탑 길 위에 폭발 지뢰 설치",
    "0.01 마무리탑 남은 체력이 가장 적은 적 우선",
  ],
  [
    "1/20 매복탑 각 적에게 첫 공격 강화",
    "5/100 독안개탑 지속 피해 구름 생성",
    "0.05 빙판탑 길을 얼려 통과하는 적 감속",
  ],
  [
    "2/5 갈래탑 부채꼴 안의 적에게 공격",
    "4/10 균열탑 적 방어력 일시 감소",
    "0.4 충전탑 대기 중 다음 공격 충전",
  ],
  [
    "3/5 호위탑 코어에 가까운 적 우선",
    "6/10 연쇄탑 이웃한 적 사이로 연쇄 공격",
    "0.6 중계탑 주변 타워 사거리 증가",
  ],
  [
    "1/4 모서리탑 길이 꺾이는 곳에서 추가 피해",
    "25/100 잔향탑 명중 지점에 지연 폭발",
    "0.25 정지탑 세 번째 공격마다 잠시 정지",
  ],
  [
    "3/4 삼각탑 세 방향으로 공격",
    "75/100 화염탑 조준 방향에 지속 피해",
    "0.75 집중탑 체력이 높은 적에게 집중 사격",
  ],
  [
    "4/5 선봉탑 선두와 바로 뒤의 적 공격",
    "8/10 보급탑 웨이브 종료 시 코인 지급",
    "0.8 증폭탑 주변 타워 공격력 증가",
  ],
  [
    "9/10 추격탑 가장 빠른 적 우선",
    "90/100 축적탑 세 번째 공격에 범위 피해",
    "0.9 구출탑 웨이브당 한 번 코어 직전 적 후퇴",
  ],
];
const symbols = [
  "⌖",
  "✷",
  "ϟ",
  "➶",
  "◇",
  "◎",
  "⑂",
  "≋",
  "❄",
  "⌒",
  "◉",
  "»",
  "▲",
  "✹",
  "◈",
  "⌁",
  "☁",
  "❅",
  "⋔",
  "ϟ",
  "✧",
  "⬟",
  "⌁",
  "⌾",
  "⌞",
  "◌",
  "✥",
  "△",
  "♨",
  "◉",
  "➤",
  "▣",
  "✧",
  "➶",
  "✴",
  "↶",
];
const catalog = rows.flatMap((row, group) =>
  row.map((s, col) => {
    const [value, name, ...desc] = s.split(" ");
    return {
      id: group * 3 + col,
      group,
      value,
      name,
      desc: desc.join(" "),
      color: colors[col],
      symbol: symbols[group * 3 + col],
    };
  }),
);
const slots = [
  [125, 165],
  [224, 178],
  [283, 92],
  [359, 145],
  [465, 124],
  [565, 125],
  [630, 176],
  [695, 145],
  [148, 257],
  [259, 308],
  [316, 240],
  [407, 275],
  [493, 336],
  [562, 263],
  [652, 258],
];
const entry = [
  [48, 211],
  [100, 214],
  [150, 209],
];
const roads = [
  entry.concat([
    [185, 175],
    [220, 153],
    [288, 145],
    [318, 129],
    [343, 108],
    [370, 99],
    [409, 103],
    [455, 81],
    [500, 84],
    [531, 102],
    [565, 134],
    [594, 144],
    [633, 149],
    [665, 173],
    [688, 192],
    [722, 205],
  ]),
  entry.concat([
    [174, 222],
    [197, 249],
    [221, 273],
    [248, 283],
    [300, 279],
    [326, 287],
    [355, 307],
    [384, 316],
    [448, 317],
    [479, 305],
    [505, 273],
    [534, 246],
    [563, 237],
    [609, 236],
    [649, 216],
    [678, 203],
    [722, 205],
  ]),
];
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const routes = roads.map((points) => {
  let total = 0;
  const ends = points.slice(1).map((p, i) => (total += distance(p, points[i])));
  return { points, ends, total };
});
function locate(route, d) {
  let i = route.ends.findIndex((end) => end > d);
  if (i < 0) return route.points.at(-1);
  let a = route.points[i],
    b = route.points[i + 1],
    ratio = 1 - (route.ends[i] - d) / distance(a, b);
  return [a[0] + (b[0] - a[0]) * ratio, a[1] + (b[1] - a[1]) * ratio];
}
const waves = [
  [0, "일반"],
  [1, "빠른"],
  [2, "일반"],
  [0, "장갑"],
  [1, "빠른"],
  [2, "장갑"],
  [0, "빠른"],
  [2, "일반"],
  [1, "장갑"],
  [2, "빠른"],
  [0, "장갑"],
  [2, "혼합"],
];
let game, selection, first, second, speed, stage;
const ctx = $("canvas").getContext("2d");
function msg(text) {
  $("#message").textContent = text;
}
function reset() {
  game = {
    wave: 0,
    life: 10,
    gold: 120,
    phase: "ready",
    towers: slots.map(() => null),
    enemies: [],
    shots: [],
    zones: [],
    serial: 0,
  };
  selection = 6;
  first = second = null;
  speed = 1;
  stage = 0;
  $("#stage").value = "0";
  msg(
    "타워 한 기는 30코인입니다. 공방에서 고른 뒤 빈 터의 ＋를 눌러 배치하세요.",
  );
  shop();
  ui();
}
function shop() {
  let groups =
    stage === 0
      ? [0, 1, 2, ...(game.wave >= 2 ? [3] : [])]
      : stage === 1
        ? [4, 5, 6, 7]
        : [8, 9, 10, 11];
  $("#cards").replaceChildren(
    ...catalog
      .filter((t) => groups.includes(t.group))
      .map((t) => {
        let b = document.createElement("button");
        b.className = "card";
        b.style.setProperty("--color", t.color);
        b.setAttribute("aria-pressed", selection === t.id);
        b.innerHTML =
          "<b><i>" +
          t.symbol +
          "</i>" +
          t.value +
          " " +
          t.name +
          "</b><span>" +
          t.desc +
          "</span>";
        b.onclick = () => {
          selection = t.id;
          first = second = null;
          shop();
          ui();
          msg(t.value + " " + t.name + " · 빈 터를 눌러 배치하세요 (30코인).");
        };
        return b;
      }),
  );
}
$("#stage").onchange = (e) => {
  stage = Number(e.target.value);
  selection = [0, 12, 24][stage];
  first = second = null;
  shop();
  ui();
};
const buttons = slots.map(([x, y], i) => {
  let b = document.createElement("button");
  b.style.left = x / 8 + "%";
  b.style.top = y / 4.5 + "%";
  b.onclick = () => pick(i);
  $("#pads").append(b);
  return b;
});
function tower(id, lv = 1) {
  return {
    id,
    lv,
    cool: 0,
    last: null,
    chain: 0,
    count: 0,
    seen: new Set(),
    charge: 0,
    used: false,
    burst: 0,
  };
}
function pick(i) {
  if (game.phase === "over") return;
  let t = game.towers[i];
  if (!t) {
    if (game.gold < 30) return msg("배치하려면 30코인이 필요합니다.");
    game.gold -= 30;
    game.towers[i] = tower(selection);
    first = second = null;
    msg("합성하려면 배치된 타워 두 기를 차례로 선택하세요.");
  } else if (first === null || first === i || second !== null) {
    first = first === i ? null : i;
    second = null;
  } else {
    let a = catalog[game.towers[first].id],
      b = catalog[t.id];
    if (a.group !== b.group) {
      msg(a.value + " ≠ " + b.value + " · 값이 달라 합성할 수 없습니다.");
      return;
    }
    second = i;
    msg("어떤 효과를 남길까요? 고른 타워의 위치와 표기가 유지됩니다.");
  }
  ui();
}
function merge(keep) {
  if (first === null || second === null || game.phase === "over") return;
  let other = keep === first ? second : first,
    a = game.towers[keep],
    b = game.towers[other];
  let v = catalog[a.id],
    w = catalog[b.id];
  game.towers[keep] = tower(a.id, Math.max(a.lv, b.lv) + 1);
  game.towers[other] = null;
  msg(
    v.value +
      " = " +
      w.value +
      " · " +
      v.value +
      " " +
      v.name +
      " Lv." +
      game.towers[keep].lv +
      " 완성! 수의 값은 그대로입니다.",
  );
  first = second = null;
  ui();
}
function ui() {
  for (const key of ["wave", "life", "gold"])
    $("#" + key).textContent =
      game[key] + (key === "wave" ? " / " + waves.length : "");
  let active = game.phase === "active" || game.phase === "paused",
    plan =
      waves[Math.min(waves.length - 1, active ? game.wave - 1 : game.wave)];
  $("#previewTitle").textContent =
    game.phase === "over" ? "결과" : active ? "현재 습격" : "다음 습격";
  $("#preview").textContent =
    game.phase === "over"
      ? game.life
        ? "수정 코어 방어 성공"
        : "수정 코어 파괴"
      : ["위쪽 길", "아래쪽 길", "양쪽 길"][plan[0]] + " · " + plan[1] + " 적";
  $("#go").textContent = {
    ready: "웨이브 시작 ▸",
    active: "일시 정지",
    paused: "계속하기 ▸",
    over: "다시 시작",
  }[game.phase];
  $("#speed").textContent = "속도 ×" + speed;
  buttons.forEach((b, i) => {
    let t = game.towers[i],
      v = t && catalog[t.id];
    b.className =
      "pad" +
      (t ? " built" : "") +
      ([first, second].includes(i) ? " chosen" : "");
    b.innerHTML = v
      ? "<em>" +
        v.symbol +
        "</em> " +
        v.value +
        "<small>Lv." +
        t.lv +
        "</small>"
      : "＋";
    b.title = b.ariaLabel = v
      ? v.value + " " + v.name + " Lv." + t.lv
      : i + 1 + "번 빈 터";
    if (v) b.style.setProperty("--color", v.color);
  });
  const panel = $("#merge");
  panel.hidden = first === null;
  if (first === null) return;
  const t = game.towers[first],
    v = catalog[t.id];
  panel.replaceChildren();
  let title = document.createElement("b");
  title.textContent =
    second === null
      ? v.value + " " + v.name + " · 같은 값의 다른 타워를 선택하세요."
      : v.value +
        " = " +
        catalog[game.towers[second].id].value +
        " · 남길 타워 선택";
  panel.append(title);
  let acts = document.createElement("div");
  acts.className = "mergeActions";
  panel.append(acts);
  if (second !== null)
    for (const i of [first, second]) {
      let u = catalog[game.towers[i].id],
        b = document.createElement("button");
      b.textContent = u.value + " " + u.name + " 유지 · " + u.desc;
      b.onclick = () => merge(i);
      acts.append(b);
    }
  let cancel = document.createElement("button");
  cancel.textContent = "취소";
  cancel.onclick = () => {
    first = second = null;
    ui();
  };
  acts.append(cancel);
}
$("#speed").onclick = () => {
  speed = speed === 1 ? 2 : 1;
  ui();
};
$("#go").onclick = () => {
  if (game.phase === "over") return reset();
  if (game.phase === "active") game.phase = "paused";
  else if (game.phase === "paused") game.phase = "active";
  else {
    game.wave++;
    game.left = 5 + game.wave;
    game.timer = 0;
    game.phase = "active";
    game.towers.forEach((t) => {
      if (t) {
        t.used = false;
        t.seen.clear();
      }
    });
    shop();
    msg("적을 막아 수정 코어를 지키세요.");
  }
  ui();
};
function spawn() {
  let [lane, kind] = waves[game.wave - 1];
  if (lane === 2) lane = game.left % 2;
  if (kind === "혼합") kind = ["빠른", "일반", "장갑"][game.left % 3];
  let hp = (20 + game.wave * 10) * (kind === "장갑" ? 1.55 : 1);
  game.enemies.push({
    key: ++game.serial,
    route: routes[lane],
    d: 0,
    p: entry[0],
    hp,
    max: hp,
    armor: kind === "장갑" ? 3 : 0,
    speed: kind === "빠른" ? 48 : 33,
    slow: 0,
    stop: 0,
    mark: 0,
    crack: 0,
  });
}
function hit(e, n, source) {
  if (e.hp <= 0) return;
  e.hp -= Math.max(
    1,
    n * (e.mark > 0 && source !== e.marker ? 1.4 : 1) -
      (e.crack > 0 ? 0 : e.armor),
  );
  if (e.hp <= 0) {
    game.gold += 5;
    $("#gold").textContent = game.gold;
  }
}
function nearby(i, id) {
  return game.towers.reduce(
    (bonus, t, j) =>
      t && t.id === id && j !== i && distance(slots[i], slots[j]) < 150
        ? Math.max(bonus, t.lv)
        : bonus,
    0,
  );
}
const rocks = [
  [355, 182],
  [535, 165],
];
function line(origin, target, p) {
  let x = target[0] - origin[0],
    y = target[1] - origin[1],
    length = Math.hypot(x, y) || 1,
    dx = p[0] - origin[0],
    dy = p[1] - origin[1];
  return [(dx * x + dy * y) / length, Math.abs(dx * y - dy * x) / length];
}
function zone(p, r, damage, ttl, kind, owner) {
  game.zones.push({ p, r, damage, ttl, kind, owner, tick: 0 });
}
function fire(t, i, dt) {
  const id = t.id,
    o = slots[i],
    range = (id === 0 ? 160 : id === 2 ? 88 : 122) + 18 * nearby(i, 23),
    power = (9 + 7 * (t.lv - 1)) * (1 + 0.2 * nearby(i, 32));
  let targets = game.enemies
    .filter(
      (e) =>
        e.hp > 0 &&
        distance(e.p, o) <= range &&
        (id === 9 ||
          !rocks.some((r) => {
            let [along, across] = line(o, e.p, r);
            return along > 4 && along < distance(o, e.p) - 4 && across < 8;
          })),
    )
    .sort((a, b) => a.route.total - a.d - (b.route.total - b.d));
  t.cool -= dt;
  if (id === 35 && !t.used) {
    let near = game.enemies.find((e) => e.hp > 0 && e.route.total - e.d < 45);
    if (near) {
      near.d = Math.max(0, near.d - 115);
      near.p = locate(near.route, near.d);
      t.used = true;
    }
  }
  if (!targets.length) {
    t.charge = Math.min(3, t.charge + dt);
    return;
  }
  if (t.cool > 0) return;
  if (id === 14) targets.sort((a, b) => a.hp - b.hp);
  if (id === 21)
    targets.sort(
      (a, b) => distance(a.p, roads[0].at(-1)) - distance(b.p, roads[0].at(-1)),
    );
  if (id === 29) targets.sort((a, b) => b.hp - a.hp);
  if (id === 33) targets.sort((a, b) => b.speed - a.speed);
  let e = targets[0],
    p = e.p;
  t.chain = t.last === e.key ? Math.min(5, t.chain + 1) : 0;
  t.last = e.key;
  t.count++;
  t.cool = id === 2 ? 0.33 : id === 11 ? 0.85 / (1 + 0.24 * t.chain) : 0.78;
  const strike = (v, scale = 1, from = o) => {
    hit(v, power * scale, t);
    game.shots.push({ o: from, p: v.p, time: 0.18, color: catalog[id].color });
  };
  const splash = (r, scale) =>
    game.enemies
      .filter((v) => v.hp > 0 && distance(v.p, p) <= r)
      .forEach((v) => strike(v, scale));
  switch (id) {
    case 1:
      splash(32, 0.85);
      break;
    case 3:
    case 18:
      targets
        .filter((v) => {
          let [along, across] = line(o, p, v.p);
          return along >= 0 && across < (id === 3 ? 11 : 8 + along * 0.35);
        })
        .forEach((v) => strike(v));
      break;
    case 4:
    case 22: {
      let last = e;
      let used = new Set([e]);
      strike(e);
      for (let j = 0; j < (id === 4 ? 1 : 3); j++) {
        let v = game.enemies.find(
          (a) => a.hp > 0 && !used.has(a) && distance(a.p, last.p) < 55,
        );
        if (!v) break;
        strike(v, 0.8, last.p);
        used.add(v);
        last = v;
      }
      break;
    }
    case 5:
      strike(e);
      e.mark = 2;
      e.marker = t;
      break;
    case 6:
    case 27:
    case 30:
      targets.slice(0, id === 27 ? 3 : 2).forEach((v) => strike(v));
      break;
    case 7:
      strike(e, 0.45);
      t.burst = (t.burst + 1) % 3;
      t.cool = t.burst ? 0.11 : 0.75;
      break;
    case 8:
      strike(e);
      e.slow = 1.7;
      break;
    case 10:
      targets.forEach((v) => strike(v, 0.65));
      break;
    case 12:
      strike(e, e.armor ? 1.9 : 1);
      break;
    case 13:
      zone(locate(e.route, e.d + 16), 24, power * 1.8, 3, "mine", t);
      break;
    case 15:
      strike(e, t.seen.has(e.key) ? 1 : 2);
      t.seen.add(e.key);
      break;
    case 16:
    case 17:
      zone(p, 27, power * 0.5, 1.7, id === 16 ? "poison" : "ice", t);
      if (id === 17) strike(e, 0.55);
      break;
    case 19:
      strike(e);
      e.crack = 2;
      break;
    case 20:
      strike(e, 1 + t.charge * 0.5);
      t.charge = 0;
      break;
    case 24:
      strike(
        e,
        e.route.points.slice(1, -1).some((c) => distance(c, p) < 19) ? 1.6 : 1,
      );
      break;
    case 25:
      strike(e);
      zone(p, 30, power, 0.55, "echo", t);
      break;
    case 26:
      strike(e);
      if (t.count % 3 === 0) e.stop = 0.85;
      break;
    case 28:
      zone(p, 19, power * 0.45, 1.5, "fire", t);
      game.zones.at(-1).origin = o;
      break;
    case 29:
      strike(e, 1 + 0.2 * t.chain);
      break;
    case 34:
      if (t.count % 3 === 0) splash(37, 1.15);
      else strike(e);
      break;
    default:
      strike(e, id === 2 ? 0.62 : 1);
  }
}
function inFlame(z, p) {
  const [along, across] = line(z.origin, z.p, p);
  return along >= 0 && along <= distance(z.origin, z.p) + 12 && across <= 12;
}
function step(dt) {
  if (game.phase !== "active") return;
  game.timer -= dt;
  if (game.left && game.timer <= 0) {
    spawn();
    game.left--;
    game.timer = 0.82;
  }
  for (const e of game.enemies) {
    for (const k of ["slow", "stop", "mark", "crack"]) e[k] -= dt;
    e.d += dt * e.speed * (e.stop > 0 ? 0 : e.slow > 0 ? 0.52 : 1);
    e.p = locate(e.route, e.d);
    if (e.d >= e.route.total) {
      e.hp = 0;
      game.life = Math.max(0, game.life - 1);
      $("#life").textContent = game.life;
    }
  }
  game.towers.forEach((t, i) => {
    if (t) fire(t, i, dt);
  });
  for (const z of game.zones) {
    z.ttl -= dt;
    z.tick -= dt;
    if (z.tick > 0 || (z.kind === "echo" && z.ttl > 0)) continue;
    const victims = game.enemies.filter(
      (e) =>
        e.hp > 0 &&
        (z.kind === "fire" ? inFlame(z, e.p) : distance(e.p, z.p) <= z.r),
    );
    if (!victims.length) continue;
    for (const e of victims) {
      if (z.kind === "ice") e.slow = 0.8;
      else hit(e, z.damage, z.owner);
    }
    if (z.kind === "mine") z.ttl = 0;
    z.tick = 0.45;
  }
  game.zones = game.zones.filter((z) => z.ttl > 0);
  game.enemies = game.enemies.filter((e) => e.hp > 0);
  game.shots = game.shots.filter((s) => (s.time -= dt) > 0);
  if (!game.life || (!game.left && !game.enemies.length)) {
    let reward =
      25 + game.towers.reduce((n, t) => n + (t?.id === 31 ? 8 * t.lv : 0), 0);
    if (game.life) game.gold += reward;
    game.phase = !game.life || game.wave === waves.length ? "over" : "ready";
    game.zones = [];
    game.shots = [];
    first = second = null;
    msg(
      !game.life
        ? "코어가 깨졌습니다. 다시 도전해 보세요."
        : game.phase === "over"
          ? "승리! 수정섬을 지켰습니다."
          : "방어 성공! 보상 " +
            reward +
            "코인. 다음 습격에 맞춰 배치하거나 합성하세요.",
    );
    ui();
  }
}
function draw() {
  ctx.setTransform(1.25, 0, 0, 563 / 450, 0, 0);
  ctx.clearRect(0, 0, 800, 450);
  for (const [x, y] of rocks) {
    ctx.fillStyle = "#817c68";
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 5);
    ctx.lineTo(x - 5, y - 5);
    ctx.lineTo(x + 4, y - 8);
    ctx.lineTo(x + 10, y + 3);
    ctx.closePath();
    ctx.fill();
  }
  for (const z of game.zones) {
    ctx.fillStyle = {
      ice: "#9ce8ffa0",
      fire: "#ffaa4490",
      poison: "#a4d55c90",
      echo: "#ffdba280",
      mine: "#69504da0",
    }[z.kind];
    if (z.kind === "fire") {
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 19;
      ctx.beginPath();
      ctx.moveTo(...z.origin);
      ctx.lineTo(...z.p);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(...z.p, z.r, z.r * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (const e of game.enemies) {
    let [x, y] = e.p;
    ctx.fillStyle =
      e.stop > 0 || e.slow > 0
        ? "#86cdeb"
        : e.armor
          ? "#775c83"
          : e.speed > 40
            ? "#bb6639"
            : "#5f804d";
    ctx.strokeStyle = "#354338";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y - 3, e.armor ? 9 : 7, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff8da";
    ctx.fillRect(x + 2, y - 6, 3, 3);
    ctx.fillStyle = "#493d32";
    ctx.fillRect(x - 8, y - 16, 16, 3);
    ctx.fillStyle = "#a8e989";
    ctx.fillRect(x - 8, y - 16, (16 * e.hp) / e.max, 3);
  }
  for (const s of game.shots) {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(...s.o);
    ctx.lineTo(...s.p);
    ctx.stroke();
  }
}
reset();
let last = performance.now();
function frame(now) {
  step(Math.min(0.06, (now - last) / 1000) * speed);
  last = now;
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
