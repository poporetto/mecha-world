// A single printed sheet shared by the streamer and the collapse meshes.
// UVs are computed from integer world coordinates before a piece moves.
import * as THREE from 'three';
import { B } from '../core/blocks';
import { CELL, cityStyle } from '../core/worldgen';

// These tiles include the actual paint colour. Keep their block palette
// entries for fragments and particles that have no texture coordinates.
export function printed(id: number): boolean {
  return id === B.Flower || id === B.Awning || id === B.Shade || id === B.LaneNS || id === B.LaneEW;
}

const SIZE = 2048;
const enum Tile {
  Plain, Window, Glass, Shop, Awning, Shade, Fan, Grille, Shutter, Vending,
  Paving, LaneNS, LaneEW, Leaves, Grass, Container, Roof, Steel, Bark, Water, Road, Flower,
}
const tiles = new Uint8Array(256);
tiles[B.Window] = tiles[B.WindowLit] = Tile.Window;
tiles[B.Glass] = Tile.Glass;
tiles[B.Shop] = Tile.Shop;
tiles[B.Awning] = Tile.Awning;
tiles[B.Shade] = Tile.Shade;
tiles[B.Shutter] = Tile.Shutter;
tiles[B.Vending] = Tile.Vending;
tiles[B.Fan] = Tile.Grille;
tiles[B.Sidewalk] = tiles[B.Plaza] = tiles[B.Roof] = Tile.Paving;
tiles[B.LaneNS] = Tile.LaneNS;
tiles[B.LaneEW] = Tile.LaneEW;
tiles[B.Leaves] = tiles[B.Lime] = tiles[B.Sakura] = Tile.Leaves;
tiles[B.Grass] = Tile.Grass;
tiles[B.Flower] = Tile.Flower;
tiles[B.Crate] = tiles[B.CrateB] = Tile.Container;
tiles[B.RoofTile] = tiles[B.RoofTileB] = tiles[B.TempleRoof] = Tile.Roof;
tiles[B.Steel] = Tile.Steel;
tiles[B.Trunk] = tiles[B.SakuraTrunk] = Tile.Bark;
tiles[B.Water] = tiles[B.Puddle] = Tile.Water;
tiles[B.Road] = Tile.Road;

// Tiles have gutters for bilinear filtering and distant mip levels. Whole
// murals share one gutter, so there is no gap between surviving fragments.
const SCALE = 65535 / SIZE;
export function faceUV(out: Uint16Array, offset: number, id: number, face: number,
                       x: number, y: number, z: number): void {
  let t = tiles[id];
  if (id === B.Fan && face === 2) t = Tile.Fan;
  if ((face === 2 || face === 3) && (t === Tile.Shop || t === Tile.Vending || t === Tile.Shutter)) t = Tile.Plain;
  let left = (t % 16) * 128 + 16, top = (t >> 4) * 128 + 16, w = 96, h = 96;
  if (id >= B.Hangar && id <= B.Izakaya) {
    // Exposed edges and the backs of single-sided panels are metal.
    left = (Tile.Steel % 16) * 128 + 16; top = (Tile.Steel >> 4) * 128 + 16;
  }
  if (id >= B.Hotel && id <= B.Izakaya && face !== 2 && face !== 3) {
    left = (id - B.Hotel) * 128 + 16; w = 96; h = 224 / 6;
    top = 272 + (9 - y) * h;
  } else if (id === B.Hangar && face === 4) {
    w = 1984 / 17; h = 448 / 5;
    left = 32 + (x + 8) * w; top = 1568 + (15 - y) * h;
  } else if (id >= B.Realty && id <= B.Pharmacy && face !== 2 && face !== 3) {
    const axis = face < 2 ? z : x;
    const col = ((axis % CELL + CELL) % CELL - 15) * (face === 0 || face === 5 ? -1 : 1);
    const side = cityStyle(Math.floor(x / CELL), Math.floor(z / CELL)) % 2;
    if (Math.abs(col) <= 4 && (face < 2) === (side === 1)) {
      const ad = id - B.Realty;
      w = 960 / 9; h = 448 / 5;
      left = (ad % 2) * 1024 + 32 + (col + 4) * w;
      top = 544 + (ad >> 1) * 512 + (4 - y % 5) * h;
    }
  }
  const l = Math.round(left * SCALE), r = Math.round((left + w) * SCALE);
  const b = Math.round((SIZE - top - h) * SCALE), a = Math.round((SIZE - top) * SCALE);
  if (face === 2) {
    out[offset] = l; out[offset + 1] = a; out[offset + 2] = l; out[offset + 3] = b;
    out[offset + 4] = r; out[offset + 5] = b; out[offset + 6] = r; out[offset + 7] = a;
  } else {
    out[offset] = r; out[offset + 1] = b; out[offset + 2] = r; out[offset + 3] = a;
    out[offset + 4] = l; out[offset + 5] = a; out[offset + 6] = l; out[offset + 7] = b;
  }
}

let sheet: THREE.CanvasTexture | undefined;
export function cityAtlas(): THREE.CanvasTexture {
  if (sheet) return sheet;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const c = canvas.getContext('2d')!;
  const rect = (x: number, y: number, w: number, h: number, color: string | CanvasGradient) => {
    c.fillStyle = color; c.fillRect(x, y, w, h);
  };
  const disk = (x: number, y: number, r: number, color: string) => {
    c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  };
  const ink = '#153962', paper = '#fff9df', gold = '#ffcd29', red = '#ff5547';
  function label(s: string, x: number, y: number, max: number, size: number, color: string) {
    c.font = '800 ' + size + 'px Arial, "Hiragino Sans", "Yu Gothic", "Noto Sans CJK JP", "Meiryo", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.fillStyle = color; c.fillText(s, x, y, max);
  }
  function tile(t: Tile, fn: () => void) {
    c.save(); c.translate(t % 16 * 128 + 16, (t >> 4) * 128 + 16);
    c.beginPath(); c.rect(-16, -16, 128, 128); c.clip();
    fn(); c.restore();
  }
  rect(0, 0, SIZE, SIZE, '#fff');
  let seed = 73;
  function random() {
    seed = Math.imul(seed, 1664525) + 1013904223 | 0;
    return (seed >>> 0) / 4294967296;
  }
  for (const t of [Tile.Window, Tile.Glass, Tile.Shop]) tile(t, () => {
    const g = c.createLinearGradient(0, 0, 0, 96);
    g.addColorStop(0, '#8e9ab4'); g.addColorStop(0.15, '#f6ffff');
    g.addColorStop(0.62, '#dbeefa'); g.addColorStop(1, '#8aa2c0');
    rect(-16, -16, 128, 128, g);
    if (t === Tile.Shop) {
      rect(0, 0, 96, 96, ink);
      for (let j = 0; j < 3; j++) {
        rect(5, 7 + j * 26, 86, 21, '#4a94a8');
        for (let i = 0; i < 7; i++) rect(8 + i * 12, j * 26 + 15, 9, 13, [red, gold, paper, '#75ded8'][(i + j) % 4]);
      }
    }
    c.save(); c.transform(1, 0, -0.62, 1, 0, 0);
    rect(48, 0, 23, 96, '#ffffff48'); rect(76, 0, 6, 96, '#ffffff54'); c.restore();
    const frame = t === Tile.Glass ? 2 : 5;
    rect(0, 0, 96, frame, '#586077'); rect(0, 0, frame, 96, '#7b8498');
    rect(0, 96 - frame, 96, frame, '#fff'); rect(96 - frame, 0, frame, 96, '#dde3e8');
  });
  for (const t of [Tile.Awning, Tile.Shade]) tile(t, () => {
    for (let i = 0; i < 96; i += 48) rect(i, -16, 24, 128, t === Tile.Awning ? red : '#17c8bf');
    rect(0, 68, 96, 13, '#74304729'); rect(0, 85, 96, 8, '#432c4644');
  });
  tile(Tile.Fan, () => {
    disk(48, 48, 44, '#8791a0'); disk(48, 48, 39, '#263b54');
    c.translate(48, 48);
    for (let i = 0; i < 8; i++) {
      c.rotate(Math.PI / 4); rect(4, 0, 29, 10, '#9baec1');
    }
    disk(0, 0, 10, '#e4edf0');
  });
  for (const t of [Tile.Grille, Tile.Shutter, Tile.Roof, Tile.Container, Tile.Bark]) tile(t, () => {
    if (t === Tile.Bark || t === Tile.Container) { c.translate(96, 0); c.rotate(Math.PI / 2); }
    const gap = t === Tile.Roof ? 32 : t === Tile.Grille ? 8 : 16;
    for (let i = 0; i < 96; i += gap) {
      rect(0, i, 96, gap / 2, t === Tile.Grille ? '#788799' : '#c1c6d4');
      rect(0, i + gap / 4, 96, gap / 4, '#e4e5ef');
      if (t === Tile.Roof) rect(46, i, 3, gap, '#d1c4c1');
    }
  });
  tile(Tile.Vending, () => {
    rect(0, 0, 96, 96, red); rect(6, 7, 84, 72, paper);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
      rect(10 + i * 13, j * 24 + 10, 10, 17, [red, gold, '#23c8ea', ink][(i + j) % 4]);
      disk(15 + i * 13, j * 24 + 30, 2, ink);
    }
    rect(15, 84, 51, 6, ink);
  });
  for (const t of [Tile.Paving, Tile.Steel]) tile(t, () => {
    rect(0, 0, 96, 2, '#cfd0d9'); rect(0, 0, 2, 96, '#cfd0d9');
    if (t === Tile.Steel) for (const x of [8, 88]) for (const y of [8, 88]) disk(x, y, 4, '#b2b9c7');
  });
  for (const t of [Tile.LaneNS, Tile.LaneEW, Tile.Road, Tile.Grass, Tile.Leaves, Tile.Water]) tile(t, () => {
    if (t === Tile.LaneNS || t === Tile.LaneEW) rect(-16, -16, 128, 128, '#626780');
    for (let i = 0; i < 170; i++) {
      const x = random() * 100, y = random() * 100;
      if (t === Tile.Leaves) {
        disk(x, y, 3 + random() * 7, random() < 0.45 ? '#8596ab80' : '#c9dca858');
      } else if (t === Tile.Water) {
        if (i < 5) rect(x, y, 22, 4, '#b0d9ef85');
      } else rect(x, y, t === Tile.Grass ? 5 : 2, 3, '#69859940');
    }
    if (t === Tile.LaneNS) rect(40, -16, 16, 128, paper);
    if (t === Tile.LaneEW) rect(-16, 40, 128, 16, paper);
  });
  tile(Tile.Flower, () => {
    rect(-16, -16, 128, 128, '#62b249');
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const x = 16 + i * 32, y = 16 + j * 32;
      for (let k = 0; k < 5; k++) disk(x + Math.cos(k * 1.257) * 8, y + Math.sin(k * 1.257) * 8,
        6, (i + j) % 2 ? paper : '#ff7186');
      disk(x, y, 6, gold);
    }
  });
  // Enamel light boxes, each covering a single six-block vertical strip.
  const white = '#fafaf7', navy = '#14396b', vermilion = '#bd1b21';
  const tenants = [
    ['東都ホテル', navy, white], ['カラオケ', vermilion, white],
    ['駅前歯科', white, '#007283'], ['居酒屋', '#252627', white],
  ];
  tenants.forEach(([name, bg, text], i) => {
    c.save(); c.translate(i * 128 + 16, 272); c.scale(1, 224 / 576);
    rect(-16, -32, 128, 640, '#63707b');
    rect(5, 5, 86, 566, bg);
    Array.from(name).forEach((glyph, j) => label(glyph, 48, 26 + (j + 0.5) * 488 / name.length, 81, 95, text));
    rect(5, 512, 86, 58, text);
    label(['INN', '5F', '2F', 'B1'][i], 48, 544, 76, 46, bg);
    c.restore();
  });

  // Fictional local businesses. Large Japanese names, secondary roman
  // lettering, sheet-metal seams and folded edges on the illuminated faces.
  function panel(x: number, y: number, width: number, bg: string) {
    c.save(); c.translate(x, y);
    rect(-32, -32, width + 64, 512, '#475362');
    rect(5, 5, width - 10, 438, '#c3cbd1');
    rect(12, 12, width - 24, 424, bg);
  }
  function finish(width: number) {
    const shadow = c.createLinearGradient(0, 12, 0, 436);
    shadow.addColorStop(0, '#08182e44'); shadow.addColorStop(0.09, '#ffffff04');
    shadow.addColorStop(0.93, '#ffffff00'); shadow.addColorStop(1, '#13203131');
    rect(12, 12, width - 24, 424, shadow);
    for (let x = 240; x < width; x += 240) {
      rect(x, 12, 2, 424, '#12192626'); rect(x + 2, 12, 2, 424, '#ffffff33');
    }
    c.restore();
  }

  panel(32, 544, 960, navy);
  rect(12, 320, 936, 116, white);
  rect(12, 302, 936, 18, '#4297d3');
  label('東都不動産', 480, 170, 848, 183, white);
  label('T O T O   R E A L   E S T A T E', 480, 381, 787, 54, navy);
  finish(960);

  panel(1056, 544, 960, white);
  rect(12, 12, 936, 106, vermilion);
  label('H I N O D E   E L E C T R I C', 480, 69, 786, 55, white);
  label('日の出電機', 480, 274, 868, 198, vermilion);
  rect(12, 402, 936, 34, vermilion);
  finish(960);

  const green = '#006353';
  panel(32, 1056, 960, green);
  label('みどり銀行', 480, 193, 855, 178, white);
  rect(60, 310, 840, 5, '#a6bfab');
  label('M I D O R I    B A N K', 480, 368, 740, 61, white);
  finish(960);

  panel(1056, 1056, 960, white);
  rect(12, 12, 340, 424, '#bd1424');
  label('薬', 182, 231, 307, 347, white);
  label('中央薬局', 650, 183, 530, 153, '#172d50');
  rect(387, 274, 525, 8, vermilion);
  label('CHUO PHARMACY', 650, 346, 513, 58, '#172d50');
  finish(960);

  const graphite = '#263342', safety = '#f4ad28';
  panel(32, 1568, 1984, graphite);
  rect(12, 12, 438, 424, safety);
  label('01', 231, 243, 392, 390, graphite);
  label('第１格納庫', 1208, 181, 1310, 236, white);
  rect(536, 306, 1348, 5, '#aab3bc');
  label('T E R R A - A R M O R     /     T O K Y O   B A S E', 1210, 371, 1340, 65, white);
  finish(1984);
  sheet = new THREE.CanvasTexture(canvas);
  sheet.colorSpace = THREE.SRGBColorSpace;
  sheet.anisotropy = 4;
  return sheet;
}
