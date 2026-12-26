import type { CSSProperties, FC } from "react";
import { useState } from "react";

interface NumberInputProps {
  id?: string;
  value: number;
  onValue: (value: number) => void;
  min?: number;
  max?: number;
  /** Admite decimales. Sin esto el campo trabaja con enteros. */
  decimal?: boolean;
  style?: CSSProperties;
}

/**
 * Campo para un número que siempre tiene valor (vacío cuenta como 0).
 *
 * Mientras se escribe manda lo tecleado y no el número guardado: a medio camino
 * de "-3" el navegador entrega "", y volver a pintar ahí el 0 borraba el signo
 * — no había manera de escribir un efecto negativo. Al salir del campo se
 * vuelve a enseñar lo que de verdad ha quedado guardado, ya recortado al rango.
 */
export const NumberInput: FC<NumberInputProps> = ({
  id,
  value,
  onValue,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  decimal = false,
  style,
}) => {
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <input
      id={id}
      type="number"
      min={Number.isFinite(min) ? min : undefined}
      max={Number.isFinite(max) ? max : undefined}
      step={decimal ? "any" : 1}
      style={style}
      value={draft ?? value}
      onChange={e => {
        const { value: raw, validity } = e.target;
        setDraft(raw);
        // "-" o "22,": aún no es un número, pero tampoco es un campo vacío.
        if (raw === "" && validity.badInput) return;
        const parsed = raw === "" ? 0 : decimal ? Number(raw) : parseInt(raw, 10);
        if (!Number.isFinite(parsed)) return;
        // `+ 0` convierte el -0 de "-0" en un 0 normal.
        onValue(Math.max(min, Math.min(max, parsed)) + 0);
      }}
      onBlur={() => setDraft(null)}
    />
  );
};
