import { describe, expect, it } from "vitest";
import { SKILLS } from "../i18n/skills";
import { findSkills, skillCharacteristics } from "./skills";

const ids = (query: string, char: Parameters<typeof findSkills>[2] = null): string[] =>
  findSkills(SKILLS, query, char, "es").map(m => m.skill.id);

describe("compendio de habilidades", () => {
  it("están las 39 del manual, sin repetir", () => {
    expect(new Set(SKILLS.map(s => s.id)).size).toBe(39);
  });

  it("no deja textos vacíos en ningún idioma", () => {
    const texts = SKILLS.flatMap(s => [
      s.name, s.summary, ...(s.note ? [s.note] : []), ...s.uses.map(u => u.text),
      ...s.specialities.flatMap(x => [x.name, x.summary]),
    ]);
    expect(texts.filter(x => !x.es || !x.en || !x.ca)).toEqual([]);
  });

  it("los atributos de una especialidad están también en su habilidad", () => {
    const orphans = SKILLS.filter(s =>
      s.specialities.some(x => x.chars?.some(c => !skillCharacteristics(s).includes(c))));
    expect(orphans.map(s => s.id)).toEqual([]);
  });

  it("solo tres se quedan sin atributo, que son las que el manual deja sin ejemplo", () => {
    expect(SKILLS.filter(s => s.uses.length === 0).map(s => s.id)).toEqual(["pilot", "jackOfAllTrades", "profession"]);
  });

  it("busca sin acentos, y avisa si coincide por una especialidad", () => {
    expect(ids("tactica")).toContain("tactics");
    expect(findSkills(SKILLS, "ornitoptero", null, "es")).toMatchObject([{ skill: { id: "flyer" }, bySpeciality: true }]);
    expect(ids("zzz")).toEqual([]);
  });

  it("filtra por característica y ordena en el idioma", () => {
    expect(ids("", "STR")).toEqual(["athletics", "melee", "persuade"]);
    expect(findSkills(SKILLS, "", null, "en")[0].skill.id).toBe("admin");
  });
});
