// @vitest-environment jsdom
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { change, click, render } from "../test/render";
import { THEMES } from "../constants/colors";
import { STORAGE_KEYS } from "../constants/storage";
import { emptyShip } from "../utils/ship";
import { FreightView } from "./FreightView";
import { PassengerView } from "./PassengerView";

const t = (key: string): string => key;
const common = {
  theme: THEMES.dark, lang: "en" as const, goHome: () => {}, navigateTo: () => {},
  menuOpen: false, setMenuOpen: () => {}, t, recentPlanets: [], savePlanet: () => {},
};

const button = (root: ParentNode, text: string): Element =>
  [...root.querySelectorAll("button")].find(b => b.textContent?.includes(text) || b.getAttribute("aria-label") === text)!;

/** Los pársecs son el único desplegable que va de 1 a 6. */
const setParsecs = (root: ParentNode, value: string): void =>
  change([...root.querySelectorAll("select")].find(s => [...s.options].map(o => o.text).join() === "1,2,3,4,5,6")!, value);

const contract = (view: ReactNode, prepare: (root: HTMLElement) => void, pick: (root: HTMLElement) => void, calculate: string): string => {
  vi.spyOn(Math, "random").mockReturnValue(0.5); // todos los dados sacan 4
  const { container, unmount } = render(view);
  prepare(container);
  click(button(container, calculate));
  pick(container);
  setParsecs(container, "4");
  click(button(container, "viewContract"));
  const text = document.querySelector('[role="dialog"]')!.textContent!;
  unmount();
  return text;
};

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

it("el contrato de carga factura la ruta con la que se tiró", () => {
  const text = contract(
    <FreightView {...common} view="freight" />,
    root => change(root.querySelectorAll<HTMLInputElement>('input[placeholder="freightRollPlaceholder"]')[1], "7"),
    root => {
      // 2D = 7 → 3D6, y tres cuatros suman 12 lotes, no 3.
      const lots = root.querySelectorAll("button[aria-pressed]");
      expect([...lots].filter(b => b.textContent?.includes(": 20 t"))).toHaveLength(12);
      click(lots[0]);
    },
    "freightCalculate",
  );
  expect(text).toContain("J-1");
  expect(text).not.toContain("J-4");
  expect(text.match(/Cr 20,000/g)).toHaveLength(2); // la línea y el total
});

it("el contrato de pasaje factura la ruta con la que se tiró", () => {
  const ship = { ...emptyShip(), capacity: { berths: { high: 0, middle: 2, basic: 0, low: 0 } } };
  localStorage.setItem(STORAGE_KEYS.fleet, JSON.stringify({ ships: [ship], activeId: ship.id }));
  const text = contract(
    <PassengerView {...common} view="passenger" />,
    () => {},
    root => click(button(root, "passengerIncrease")),
    "passengerCalculate",
  );
  expect(text).toContain("J-1");
  expect(text).not.toContain("J-4");
  expect(text).toContain("Cr 6,500");
});
