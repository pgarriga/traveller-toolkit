import type { RecentPlanet, ZoneCode } from "../types/uwp";
import type {
  FreightWorldInputs,
  PopulationTier,
  FreightStarport,
  TechLevelTier,
  FreightZoneTier,
} from "../types/freight";
import type {
  PassengerWorldInputs,
  PassengerPopTier,
  PassengerStarport,
  PassengerZoneTier,
} from "../types/passenger";
import { ZONES } from "../constants/zones";
import { ehexDigit } from "./uwp";

const digit = (c: string): number => ehexDigit(c) ?? 0;

interface UwpKeyDigits {
  sp: string;
  po: number;
  tl: number;
}

const readKeyDigits = (rawUwp: string): UwpKeyDigits | null => {
  const clean = rawUwp.replace(/\s|-/g, "").toUpperCase();
  if (clean.length < 8) return null;
  return {
    sp: clean[0],
    po: digit(clean[4]),
    tl: digit(clean[clean.length - 1]),
  };
};

// Los cortes son los de las tablas del manual ("1 o menos", "6 o 7", "8+"), que
// son también los que rotulan los desplegables: un mundo elegido de la lista y
// uno escrito a mano tienen que caer en el mismo tramo.
const freightPopTier = (po: number): PopulationTier => {
  if (po <= 1) return "low";
  if (po <= 5) return "mid";
  if (po <= 7) return "high";
  return "veryHigh";
};

const passengerPopTier = (po: number): PassengerPopTier => {
  if (po <= 1) return "veryLow";
  if (po <= 5) return "mid";
  if (po <= 7) return "high";
  return "veryHigh";
};

const isFreightStarport = (sp: string): sp is FreightStarport =>
  sp === "A" || sp === "B" || sp === "C" || sp === "E" || sp === "X";

const isPassengerStarport = (sp: string): sp is PassengerStarport =>
  sp === "A" || sp === "B" || sp === "C" || sp === "D" || sp === "E" || sp === "X";

// Freight table has no D — map to C (both share DM 0).
const freightStarport = (sp: string): FreightStarport =>
  isFreightStarport(sp) ? sp : "C";

const passengerStarport = (sp: string): PassengerStarport =>
  isPassengerStarport(sp) ? sp : "C";

const tlTier = (tl: number): TechLevelTier => {
  if (tl <= 5) return "veryLow";
  if (tl <= 6) return "low";
  if (tl <= 8) return "mid";
  return "high";
};

const freightZone = (zone: ZoneCode): FreightZoneTier => {
  if (zone === ZONES.AMBER) return "amber";
  if (zone === ZONES.RED) return "red";
  return "green";
};

const passengerZone = (zone: ZoneCode): PassengerZoneTier => {
  if (zone === ZONES.AMBER) return "amber";
  if (zone === ZONES.RED) return "red";
  return "green";
};

export const planetToFreightWorld = (planet: RecentPlanet): FreightWorldInputs | null => {
  const d = readKeyDigits(planet.uwp);
  if (!d) return null;
  return {
    population: freightPopTier(d.po),
    starport: freightStarport(d.sp),
    techLevel: tlTier(d.tl),
    zone: freightZone(planet.zone),
  };
};

export const planetToPassengerWorld = (planet: RecentPlanet): PassengerWorldInputs | null => {
  const d = readKeyDigits(planet.uwp);
  if (!d) return null;
  return {
    population: passengerPopTier(d.po),
    starport: passengerStarport(d.sp),
    zone: passengerZone(planet.zone),
  };
};
