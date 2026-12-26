// Freight calculator type definitions

export type PopulationTier = "low" | "mid" | "high" | "veryHigh";
export type FreightStarport = "A" | "B" | "C" | "E" | "X";
// `veryLow` (NT ≤5) y `low` (NT 6) comparten MD en carga, pero el correo solo
// penaliza el primero, así que hay que poder distinguirlos.
export type TechLevelTier = "veryLow" | "low" | "mid" | "high";
export type FreightZoneTier = "green" | "amber" | "red";
export type ParsecDistance = 1 | 2 | 3 | 4 | 5 | 6;
export type LotType = "major" | "minor" | "incidental";

export interface FreightWorldInputs {
  population: PopulationTier;
  starport: FreightStarport;
  techLevel: TechLevelTier;
  zone: FreightZoneTier;
}

export interface FreightInputs {
  origin: FreightWorldInputs;
  destination: FreightWorldInputs;
  parsecs: ParsecDistance;
  jumps: ParsecDistance[];
  cargoBay: number;
  skillEffect: number;
  rollMajor: number | null;
  rollMinor: number | null;
  rollIncidental: number | null;
  // Un dado por lote, el que da sus toneladas. null = aún no se ha tirado; []
  // es otra cosa: se tiró y no hay ninguno.
  diceMajor: number[] | null;
  diceMinor: number[] | null;
  diceIncidental: number[] | null;
  onTime: boolean;
  lateDie: number | null; // 1D de la penalización por retraso; null = sin tirar
}

export interface DMBreakdownItem {
  label: string;
  value: number;
}

export interface LotResult {
  type: LotType;
  dm: number;
  lotDice: number | null; // cuántos D6 da la tabla de tráfico
  lots: number | null;    // lo que sumaron esos dados
  tons: number | null;
  perLotTons: number[] | null;
  income: number | null;
}

export interface FreightResult {
  baseDM: number;
  breakdown: DMBreakdownItem[];
  lots: Record<LotType, LotResult>;
  hasRolls: boolean;
  totalTons: number | null;
  cargoBay: number;
  fitsInBay: boolean;
  excessTons: number;
  grossIncome: number | null;
  netIncome: number | null;
  ratePerTon: number;
  onTime: boolean;
  latePenalty: number; // en %, 0 si se entrega a tiempo
  latePaymentMultiplier: number;
}
