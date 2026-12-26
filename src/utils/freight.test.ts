import { describe, expect, it } from "vitest";
import type { FreightInputs, FreightWorldInputs } from "../types/freight";
import { latePenaltyPercent, lotDiceFromTraffic } from "../constants/freight";
import { calculateFreight } from "./freight";

const WORLD: FreightWorldInputs = { population: "mid", starport: "C", techLevel: "mid", zone: "green" };
const INPUTS: FreightInputs = {
  origin: WORLD, destination: WORLD, parsecs: 1, jumps: [1], cargoBay: 100, skillEffect: 0,
  rollMajor: null, rollMinor: 7, rollIncidental: null,
  diceMajor: null, diceMinor: null, diceIncidental: null, onTime: true, lateDie: null,
};
const t = (key: string): string => key;

describe("carga", () => {
  it("sigue la tabla de tráfico de mercancías (p. 241)", () => {
    const rolls = Array.from({ length: 21 }, (_, i) => i + 1);
    expect(rolls.map(lotDiceFromTraffic)).toEqual(
      [0, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 7, 8, 9, 10, 10],
    );
  });

  it("antes de tirar sabe los dados, no los lotes", () => {
    const { minor } = calculateFreight(INPUTS, t).lots;
    expect(minor).toMatchObject({ lotDice: 3, lots: null, tons: null });
  });

  it("cada lote pesa lo que diga su dado", () => {
    const { minor } = calculateFreight({ ...INPUTS, diceMinor: [1, 6, 3, 2] }, t).lots;
    expect(minor).toMatchObject({ lotDice: 3, lots: 4, perLotTons: [5, 30, 15, 10], tons: 60, income: 60000 });
  });

  it("entregar tarde quita entre un 50 y un 100 %", () => {
    expect([1, 2, 3, 4, 5, 6].map(latePenaltyPercent)).toEqual([50, 60, 70, 80, 90, 100]);
    const late = calculateFreight({ ...INPUTS, diceMinor: [2], onTime: false, lateDie: 3 }, t);
    expect(late).toMatchObject({ latePenalty: 70, grossIncome: 10000, netIncome: 3000 });
  });
});
