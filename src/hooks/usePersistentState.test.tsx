// @vitest-environment jsdom
import { act } from "react";
import type { FC } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "../test/render";
import { STORAGE_KEYS } from "../constants/storage";
import { emptyShip } from "../utils/ship";
import { usePersistentState } from "./usePersistentState";
import { useShip } from "./useShip";
import { useThemeMode } from "./useThemeMode";
import { useTranslation } from "../i18n/useTranslation";

const isList = (raw: unknown): raw is string[] => Array.isArray(raw);
const EMPTY: string[] = [];
let add: (item: string) => void = () => {};
const List: FC = () => {
  const [list, setList] = usePersistentState<string[]>("list", EMPTY, isList);
  add = item => setList([...list, item]);
  return <p>{list.join()}</p>;
};

const fromOtherTab = (key: string, value: unknown): void => {
  const newValue = JSON.stringify(value);
  localStorage.setItem(key, newValue);
  act(() => void window.dispatchEvent(new StorageEvent("storage", { key, newValue })));
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("persistencia", () => {
  it("suma a lo que ha guardado otra pestaña en vez de pisarlo", () => {
    const { container, unmount } = render(<List />);
    fromOtherTab("list", ["uno"]);
    expect(container.textContent).toBe("uno");
    act(() => add("dos"));
    expect(localStorage.getItem("list")).toBe('["uno","dos"]');
    unmount();
  });

  it("no devuelve al disco lo que le llega de otra pestaña", () => {
    const { unmount } = render(<List />);
    // El aviso de "a" llega cuando la otra pestaña ya va por "a,b".
    localStorage.setItem("list", '["a","b"]');
    act(() => void window.dispatchEvent(new StorageEvent("storage", { key: "list", newValue: '["a"]' })));
    expect(localStorage.getItem("list")).toBe('["a","b"]');
    unmount();
  });

  it("repara la flota y aparta una copia de la original", () => {
    const raw = JSON.stringify({ ships: [{ ...emptyShip(), name: "Nix" }, { id: "rota" }], activeId: "rota" });
    localStorage.setItem(STORAGE_KEYS.fleet, raw);
    const Name: FC = () => <p>{useShip().name}</p>;
    const { container, unmount } = render(<Name />);
    expect(container.textContent).toBe("Nix");
    expect(JSON.parse(localStorage.getItem(STORAGE_KEYS.fleet)!).ships).toHaveLength(1);
    expect(localStorage.getItem(STORAGE_KEYS.fleetBackup)).toBe(raw);
    unmount();
  });

  it("arranca con el almacenamiento bloqueado", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));
    const blocked = vi.spyOn(globalThis, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("denied", "SecurityError");
    });
    const Prefs: FC = () => <p>{useThemeMode().themeMode}{useTranslation().langMode}{useShip().ships.length}</p>;
    const { container, unmount } = render(<Prefs />);
    expect(container.textContent).toBe("autoauto0");
    expect(blocked).toHaveBeenCalled();
    unmount();
  });
});
