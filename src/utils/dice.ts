// Dados. Se tiran al pulsar un botón, nunca durante el render.

export const rollD6 = (): number => Math.floor(Math.random() * 6) + 1;

export const roll2D = (): number => rollD6() + rollD6();

export const rollD6Array = (count: number): number[] =>
  Array.from({ length: Math.max(0, count) }, rollD6);

/** La suma de N dados: "3D" del manual. */
export const rollD6Sum = (count: number): number =>
  rollD6Array(count).reduce((sum, die) => sum + die, 0);
