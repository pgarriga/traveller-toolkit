// Compendio de habilidades (Core Rulebook, pp. 58-72).

import type { Language } from "./i18n";

/** Los seis atributos con los que se puede tirar una habilidad. */
export type Characteristic = "STR" | "DEX" | "END" | "INT" | "EDU" | "SOC";

export type Localized = Record<Language, string>;

export interface SkillSpeciality {
  name: Localized;
  summary: Localized;
  /** Con qué se tira ESTA especialidad, si los ejemplos del manual lo dicen. */
  chars?: readonly Characteristic[];
}

/** Para qué se tira la habilidad y con qué atributo (o atributos a elegir). */
export interface SkillUse {
  chars: readonly Characteristic[];
  text: Localized;
}

export interface Skill {
  id: string;
  name: Localized;
  summary: Localized;
  specialities: readonly SkillSpeciality[];
  uses: readonly SkillUse[];
  /** Regla propia de la habilidad que se sale de lo corriente. */
  note?: Localized;
}

export interface SkillMatch {
  skill: Skill;
  /** Coincide por una especialidad, que está plegada: la vista abre la tarjeta. */
  bySpeciality: boolean;
}
