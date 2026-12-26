import type { Characteristic, Skill, SkillMatch } from "../types/skills";
import type { Language } from "../types/i18n";

/** En el orden de la ficha del personaje. */
export const CHARACTERISTICS: readonly Characteristic[] = ["STR", "DEX", "END", "INT", "EDU", "SOC"];

/** Todos los atributos de una habilidad. Se deducen de sus usos: no hay otra lista que mantener. */
export const skillCharacteristics = (skill: Skill): Characteristic[] =>
  CHARACTERISTICS.filter(char => skill.uses.some(use => use.chars.includes(char)));

/** Sin acentos ni mayúsculas: "táctica" tiene que salir escribiendo "tactica". */
const fold = (text: string): string =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

/** Las habilidades que pasan los filtros, por orden alfabético del idioma. */
export const findSkills = (
  skills: readonly Skill[],
  query: string,
  characteristic: Characteristic | null,
  lang: Language,
): SkillMatch[] => {
  const needle = fold(query);
  return skills
    .filter(skill => characteristic === null || skillCharacteristics(skill).includes(characteristic))
    .flatMap(skill => {
      if (fold(`${skill.name[lang]} ${skill.summary[lang]}`).includes(needle)) {
        return [{ skill, bySpeciality: false }];
      }
      return skill.specialities.some(s => fold(`${s.name[lang]} ${s.summary[lang]}`).includes(needle))
        ? [{ skill, bySpeciality: true }]
        : [];
    })
    .sort((a, b) => a.skill.name[lang].localeCompare(b.skill.name[lang], lang));
};
