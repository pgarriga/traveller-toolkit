import { describe, expect, it } from "vitest";
import { emptyShip, isFleet, recoverFleet } from "./ship";

describe("recoverFleet", () => {
  const good = { ...emptyShip(), id: "good", name: "Buena" };

  it("conserva las naves aunque una fila no se entienda", () => {
    const odd = { ...emptyShip(), id: "odd", name: "Rara" };
    const raw = {
      activeId: "odd",
      ships: [good, {
        ...odd,
        sections: {
          ...odd.sections,
          weapons: [
            { id: "w", label: "Torreta", tons: 1, power: 4, turret: { mount: "futura", popUp: false, weapons: [] } },
            { id: "x", label: 7, tons: "mucho" },
          ],
        },
      }],
    };
    expect(isFleet(raw)).toBe(false);
    const fleet = recoverFleet(raw)!;
    expect(isFleet(fleet)).toBe(true);
    expect(fleet.activeId).toBe("odd");
    expect(fleet.ships.map(ship => ship.name)).toEqual(["Buena", "Rara"]);
    expect(fleet.ships[1].sections.weapons).toEqual([{ id: "w", label: "Torreta", tons: 1, power: 4 }]);
  });

  it("descarta solo la nave irrecuperable y deja otra activa", () => {
    expect(recoverFleet({ activeId: "bad", ships: [{ id: "bad" }, good] })).toEqual({ ships: [good], activeId: "good" });
  });

  it("no inventa una flota donde no la hay", () => {
    expect(recoverFleet("nada")).toBeNull();
  });
});
