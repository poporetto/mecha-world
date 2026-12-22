// Block ids and their base colors. Pure data — shared by worldgen, mesher, fx.

export const enum B {
  Air = 0,
  Road = 1,
  Sidewalk = 2,
  Grass = 3,
  Water = 4,
  Dirt = 5,
  WallGray = 6,
  WallTan = 7,
  WallBrick = 8,
  Window = 9,
  WindowLit = 10,
  Glass = 11,
  Roof = 12,
  Trunk = 13,
  Leaves = 14,
  Red = 15,
  White = 16,
  NeonPink = 17,
  NeonCyan = 18,
  Sand = 19,
  Plaza = 20,
  RoadLine = 21,
  Yellow = 22,
  Flower = 23,
  Sakura = 24,
  SakuraTrunk = 25,
  Wood = 26,
  TempleRoof = 27,
  Gold = 28,
  BridgeDeck = 29,
  Lantern = 30,
  Puddle = 31,
  LightRed = 32,
  LightAmber = 33,
  LightGreen = 34,
  Pole = 35,
  Stone = 36,
  Snow = 37,
  Deck = 38,
  Crate = 39,
  CrateB = 40,
  Steel = 41,
  RoofTile = 42,   // blue-grey kawara tile, the standard suburban roof
  RoofTileB = 43,  // the browner tile you get on every third house
  BlockWall = 44,  // the low concrete-block wall around every garden
  Tarmac = 45,     // playground safety surface
  Mint = 46,
  Lilac = 47,
  Rose = 48,
  Aqua = 49,
  Marine = 50,
  Citrus = 51,
  Lime = 52,
  Shop = 53,
  Awning = 54,
  Shade = 55,
  Fan = 56,
  Shutter = 57,
  Vending = 58,
  LaneNS = 59,
  LaneEW = 60,
  Hangar = 61,
  Realty = 62,
  Electronics = 63,
  Bank = 64,
  Pharmacy = 65,
  Hotel = 66,
  Karaoke = 67,
  Dentist = 68,
  Izakaya = 69,
}

export const BLOCK_COLORS: number[] = [];
// Warm plaster, candy enamel and cool shadows. Also used by detached debris.
BLOCK_COLORS[B.Road] = 0x626780;
BLOCK_COLORS[B.Sidewalk] = 0xf3e5ce;
BLOCK_COLORS[B.Grass] = 0xa1da60;
BLOCK_COLORS[B.Water] = 0x099fd1;
BLOCK_COLORS[B.Dirt] = 0xc48c63;
BLOCK_COLORS[B.WallGray] = 0xfff6e6;
BLOCK_COLORS[B.WallTan] = 0xffda92;
BLOCK_COLORS[B.WallBrick] = 0xff9b89;
BLOCK_COLORS[B.Window] = 0x618cb4;
BLOCK_COLORS[B.WindowLit] = 0x8bc4dc;
BLOCK_COLORS[B.Glass] = 0x56c9eb;
BLOCK_COLORS[B.Roof] = 0xbdc4d6;
BLOCK_COLORS[B.Trunk] = 0xa46b46;
BLOCK_COLORS[B.Leaves] = 0x3cba73;
BLOCK_COLORS[B.Red] = 0xff4a43; // tower red
BLOCK_COLORS[B.White] = 0xffffff;
BLOCK_COLORS[B.NeonPink] = 0xff799b;
BLOCK_COLORS[B.NeonCyan] = 0x40ece3;
BLOCK_COLORS[B.Sand] = 0xffdf91;
BLOCK_COLORS[B.Plaza] = 0xefe5de;
BLOCK_COLORS[B.RoadLine] = 0xfafafd;
BLOCK_COLORS[B.Yellow] = 0xffcd39;
BLOCK_COLORS[B.Flower] = 0xf8bcd8;
BLOCK_COLORS[B.Sakura] = 0xff9ec8; // cherry blossom
BLOCK_COLORS[B.SakuraTrunk] = 0x9c7d78;
BLOCK_COLORS[B.Wood] = 0xd8b892;
BLOCK_COLORS[B.TempleRoof] = 0xff684a; // terracotta tile
BLOCK_COLORS[B.Gold] = 0xf3cf7a;
BLOCK_COLORS[B.BridgeDeck] = 0xfa493d; // vermilion bridge
BLOCK_COLORS[B.Lantern] = 0xffd9a8;
BLOCK_COLORS[B.LightRed] = 0xff5a52;
BLOCK_COLORS[B.LightAmber] = 0xffc44f;
BLOCK_COLORS[B.LightGreen] = 0x5ce67a;
BLOCK_COLORS[B.Pole] = 0x5b6070;
BLOCK_COLORS[B.Stone] = 0x978b92;   // mountain rock
BLOCK_COLORS[B.Snow] = 0xfaFdff;    // summit snow
BLOCK_COLORS[B.Deck] = 0xc4a882;    // timber pier decking
BLOCK_COLORS[B.Crate] = 0xff6842;   // shipping containers
BLOCK_COLORS[B.CrateB] = 0x30b3dc;
BLOCK_COLORS[B.Steel] = 0x7387a0;   // cranes and gantries
BLOCK_COLORS[B.Puddle] = 0x397ea8; // shallow water left by the aqua blaster
BLOCK_COLORS[B.RoofTile] = 0x4581b4;  // slate-blue kawara
BLOCK_COLORS[B.RoofTileB] = 0xe45850; // warm brown kawara
BLOCK_COLORS[B.BlockWall] = 0xdcd8cf; // pale cast concrete
BLOCK_COLORS[B.Tarmac] = 0xefbb91;    // compacted playground dirt

BLOCK_COLORS[B.Mint] = 0x85ebc8;
BLOCK_COLORS[B.Lilac] = 0xc7b6ff;
BLOCK_COLORS[B.Rose] = 0xffafd0;
BLOCK_COLORS[B.Aqua] = 0x71ddf2;
BLOCK_COLORS[B.Marine] = 0x1679ac;
BLOCK_COLORS[B.Citrus] = 0xff8e27;
BLOCK_COLORS[B.Lime] = 0x8cd947;
BLOCK_COLORS[B.Shop] = 0xfafaff;
BLOCK_COLORS[B.Awning] = 0xf95248;
BLOCK_COLORS[B.Shade] = 0x18cabb;
BLOCK_COLORS[B.Fan] = 0xe2edf4;
BLOCK_COLORS[B.Shutter] = 0xb4c6d9;
BLOCK_COLORS[B.Vending] = 0xffffff;
BLOCK_COLORS[B.LaneNS] = 0x626780;
BLOCK_COLORS[B.LaneEW] = 0x626780;
BLOCK_COLORS[B.Hangar] = 0xffffff;
BLOCK_COLORS[B.Realty] = 0xffffff;
BLOCK_COLORS[B.Electronics] = 0xffffff;
BLOCK_COLORS[B.Bank] = 0xffffff;
BLOCK_COLORS[B.Pharmacy] = 0xffffff;
BLOCK_COLORS[B.Hotel] = 0xffffff;
BLOCK_COLORS[B.Karaoke] = 0xffffff;
BLOCK_COLORS[B.Dentist] = 0xffffff;
BLOCK_COLORS[B.Izakaya] = 0xffffff;

/** How far a block throws light onto the street around it, in blocks. */
export function lampReach(id: number): number {
  return id === B.Lantern ? 11 : id === B.Shop ? 6 : id === B.Vending || id === B.NeonCyan ? 5 : 0;
}

export function isFoliage(id: number): boolean {
  return id === B.Leaves || id === B.Sakura || id === B.Lime;
}

/** Any part of a tree: a ten-metre frame walks through these. */
export function isTree(id: number): boolean {
  return isFoliage(id) || id === B.Trunk || id === B.SakuraTrunk;
}

/** Posts, awnings, planting and garden walls: a frame knocks these flat. */
export function isFurniture(id: number): boolean {
  return id === B.Pole || id === B.BlockWall || id === B.Lantern || id === B.Vending || id === B.NeonCyan
    || isCloth(id) || id === B.Flower;
}

export function isCloth(id: number): boolean {
  return id === B.Awning || id === B.Shade;
}

export function isSolid(id: number): boolean {
  return id !== B.Air && id !== B.Water && id !== B.Puddle;
}

// Blocks that catch fire — building materials and vegetation, not stone/roads.
const FLAMMABLE = new Set<number>([
  B.WallGray, B.WallTan, B.WallBrick, B.Window, B.WindowLit, B.Roof,
  B.Trunk, B.Leaves, B.Sakura, B.SakuraTrunk, B.Wood, B.TempleRoof,
  B.Red, B.White, B.Yellow, B.Mint, B.Lilac, B.Rose, B.Aqua, B.Marine,
  B.Citrus, B.Lime, B.Shop, B.Awning, B.Shade, B.Vending,
  B.Hangar, B.Realty, B.Electronics, B.Bank, B.Pharmacy,
  B.Hotel, B.Karaoke, B.Dentist, B.Izakaya,
  // suburban housing burns as readily as anything else downtown
  B.RoofTile, B.RoofTileB,
]);

export function isFlammable(id: number): boolean {
  return FLAMMABLE.has(id);
}
