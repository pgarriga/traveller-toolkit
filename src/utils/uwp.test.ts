import { describe, expect, it } from "vitest";
import { getSTARPORT } from "../i18n/game-data";
import { ehexDigit, parseUwp } from "./uwp";

const STARPORT = getSTARPORT(key => key).es;

describe("UWP", () => {
  it("lee el hexadecimal extendido, sin I ni O", () => {
    expect(["9", "F", "G", "H", "J", "N", "P", "Z"].map(ehexDigit)).toEqual([9, 15, 16, 17, 18, 22, 23, 33]);
    expect(["I", "O", "?", "", undefined].map(ehexDigit)).toEqual([null, null, null, null, null]);
  });

  it("acepta un mundo de NT 16", () => {
    expect(parseUwp("A899AA6-G", STARPORT)?.tl).toBe(16);
  });

  it("rechaza un mundo sin explorar", () => {
    expect(parseUwp("X??????-?", STARPORT)).toBeNull();
  });
});
