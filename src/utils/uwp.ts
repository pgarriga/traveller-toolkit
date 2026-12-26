import type { StarportClass } from "../types/uwp";
import type { StarportData } from "../types/game-data";

// "Hexadecimal extendido" de Traveller: sigue más allá de la F y se salta la I y
// la O, que se confunden con el 1 y el 0. Con `parseInt(c, 16)` un NT 16 ("G",
// el de Vincennes) no era un número y el mundo entero se daba por inválido.
const EHEX = "0123456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/** El valor de un dígito de UWP, o null si no lo es ("?" en mundos sin explorar). */
export const ehexDigit = (c: string | undefined): number | null => {
  if (c === undefined || c.length !== 1) return null;
  const value = EHEX.indexOf(c.toUpperCase());
  return value < 0 ? null : value;
};

type StarportLookup = Record<StarportClass, StarportData>;

interface InternalParsedUWP {
  sp: StarportClass;
  sz: number;
  at: number;
  hy: number;
  po: number;
  go: number;
  la: number;
  tl: number;
}

export const parseUwp = (uwpString: string, STARPORT: StarportLookup): InternalParsedUWP | null => {
  const clean = uwpString.replace(/\s|-/g, "").toUpperCase();
  if (clean.length < 8) return null;

  const sp = clean[0] as StarportClass;
  if (!STARPORT[sp]) return null;

  const vals: number[] = [];
  for (let i = 1; i < 8; i++) {
    const v = ehexDigit(clean[i]);
    if (v === null) return null;
    vals.push(v);
  }

  const [sz, at, hy, po, go, la] = vals;
  const tl = clean.length >= 9 ? ehexDigit(clean[clean.length - 1]) : vals[6];
  if (tl === null) return null;

  return { sp, sz, at, hy, po, go, la, tl };
};
