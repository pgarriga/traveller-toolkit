import { describe, expect, it } from "vitest";
import type { RecentPlanet } from "../types/uwp";
import { POPULATION_DM, TECH_LEVEL_DM } from "../constants/freight";
import { PASSENGER_POP_DM } from "../constants/passenger";
import { planetToFreightWorld, planetToPassengerWorld } from "./planetToWorldInputs";

const planet = (population: string, tech = "7"): RecentPlanet => ({
  uwp: `C555${population}55-${tech}`, name: "Test", zone: "V", timestamp: 0,
});

describe("un mundo elegido de la lista cae en el tramo del manual", () => {
  it.each([
    ["0", -4, -4], ["1", -4, -4], ["2", 0, 0], ["5", 0, 0],
    ["6", 2, 1], ["7", 2, 1], ["8", 4, 3], ["9", 4, 3], ["A", 4, 3],
  ])("población %s", (digit, freight, passenger) => {
    expect(POPULATION_DM[planetToFreightWorld(planet(digit))!.population]).toBe(freight);
    expect(PASSENGER_POP_DM[planetToPassengerWorld(planet(digit))!.population]).toBe(passenger);
  });

  it.each([
    ["5", -1], ["6", -1], ["7", 0], ["8", 0], ["9", 2], ["B", 2], ["G", 2],
  ])("NT %s", (digit, dm) => {
    expect(TECH_LEVEL_DM[planetToFreightWorld(planet("5", digit))!.techLevel]).toBe(dm);
  });

  it("separa el NT 5 del 6, que es donde corta el correo", () => {
    expect(planetToFreightWorld(planet("5", "5"))!.techLevel).toBe("veryLow");
    expect(planetToFreightWorld(planet("5", "6"))!.techLevel).toBe("low");
  });
});
