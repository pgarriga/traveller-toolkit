import { describe, expect, it } from "vitest";
import type { PassengerInputs, PassengerWorldInputs } from "../types/passenger";
import { passengersFromTraffic } from "../constants/passenger";
import { calculatePassengers } from "./passenger";

const WORLD: PassengerWorldInputs = { population: "mid", starport: "C", zone: "green" };
const INPUTS: PassengerInputs = {
  origin: WORLD, destination: WORLD, parsecs: 1, jumps: [1], brokerEffect: 0, stewardSkill: 0,
  rollHigh: null, rollMiddle: null, rollBasic: null, rollLow: null,
  diceHigh: [], diceMiddle: [], diceBasic: [], diceLow: [],
};
const t = (key: string): string => key;

const classDMs = (inputs: PassengerInputs): number[] => {
  const { high, middle, basic, low } = calculatePassengers(inputs, t).classes;
  return [high.dm, middle.dm, basic.dm, low.dm];
};

describe("pasajeros (pp. 238-239)", () => {
  it("primera clase −4 y tercera clase, que es el pasaje básico, +1", () => {
    expect(classDMs(INPUTS)).toEqual([-4, 0, 1, 0]);
  });

  it("aplica el Efecto tal como sale, también por debajo de −3", () => {
    expect(classDMs({ ...INPUTS, brokerEffect: -6 })).toEqual([-10, -6, -5, -6]);
  });

  it("sigue la tabla de tráfico de pasajeros", () => {
    const rolls = Array.from({ length: 21 }, (_, i) => i + 1);
    expect(rolls.map(passengersFromTraffic)).toEqual(
      [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 9, 10, 10],
    );
  });
});
