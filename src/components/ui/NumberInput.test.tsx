// @vitest-environment jsdom
import { act, useState } from "react";
import type { FC } from "react";
import { expect, it } from "vitest";
import { change, render } from "../../test/render";
import { NumberInput } from "./NumberInput";

let saved = 0;
const Harness: FC<{ decimal?: boolean }> = ({ decimal }) => {
  const [value, setValue] = useState(0);
  saved = value;
  return <NumberInput value={value} onValue={setValue} min={-3} max={30} decimal={decimal} />;
};

it("no borra lo que se está escribiendo y al salir enseña lo guardado", () => {
  const { container, unmount } = render(<Harness />);
  const input = container.querySelector("input")!;
  change(input, "");
  expect(input.value).toBe(""); // antes volvía a "0" y se comía el signo de "-3"
  change(input, "-3");
  expect(saved).toBe(-3);
  change(input, "-9");
  expect(saved).toBe(-3);
  act(() => { input.focus(); input.blur(); });
  expect(input.value).toBe("-3");
  unmount();
});

it("admite decimales solo si se piden", () => {
  const whole = render(<Harness />);
  change(whole.container.querySelector("input")!, "22.85");
  expect(saved).toBe(22);
  whole.unmount();
  const decimal = render(<Harness decimal />);
  change(decimal.container.querySelector("input")!, "22.85");
  expect(saved).toBe(22.85);
  decimal.unmount();
});
