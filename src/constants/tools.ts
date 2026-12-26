// Las herramientas de la app: cuáles hay, en qué bloque van y en qué orden.
//
// Una sola lista para los dos sitios donde se enseña la navegación —el índice de
// la portada y el menú desplegable—, porque son lo mismo visto dos veces. Cuando
// cada uno llevaba la suya se separaron sin que nadie se diera cuenta: el menú
// ponía "Mundos visitados" al final, al lado de Ajustes, y el índice la tenía
// con las de navegación, que es su sitio.
//
// Ajustes NO está aquí: no es una herramienta, es la página de la aplicación.
// Por eso el menú la pone aparte, detrás de un filete, y el índice no la pone.

/** Las vistas a las que lleva una herramienta. "ship" no está: el bloque de
 * naves no lleva herramientas, lleva la flota. */
export type ToolViewId = "search" | "nearby" | "recent" | "passenger" | "freight" | "skills";

/** El icono de cada una, por nombre: los constantes no pintan JSX. */
export type ToolIconId = "search" | "radar" | "pin" | "users" | "box" | "ship" | "book";

interface ToolEntry {
  view: ToolViewId;
  icon: ToolIconId;
  titleKey: string;
}

interface ToolGroupDef {
  key: string;
  titleKey: string;
  tools: readonly ToolEntry[];
}

/**
 * Cuatro bloques —dónde estás, qué se mueve, con qué lo mueves y qué dice el
 * manual— porque una lista de herramientas sueltas no dice cuál sirve para qué.
 * Un bloque con una sola es normal: son sitios donde crecer.
 */
export const TOOL_GROUPS: readonly ToolGroupDef[] = [
  {
    key: "navigation",
    titleKey: "homeGroupNavigation",
    tools: [
      { view: "search", icon: "search", titleKey: "searchTitle" },
      { view: "nearby", icon: "radar", titleKey: "nearbyTitle" },
      { view: "recent", icon: "pin", titleKey: "recentWorldsTitle" },
    ],
  },
  {
    key: "traffic",
    titleKey: "homeGroupTraffic",
    tools: [
      { view: "passenger", icon: "users", titleKey: "passengerTitle" },
      { view: "freight", icon: "box", titleKey: "freightTitle" },
    ],
  },
  {
    // Este bloque no lista herramientas: lista la FLOTA, y las naves las pone
    // quien lo dibuja, porque no se saben de antemano. El índice pinta una
    // tarjeta por nave más las de crear e importar; el menú, una entrada por
    // nave, que la elige y abre su ficha. Por eso `tools` va vacío y no con una
    // entrada genérica: "Mi nave" no dice cuál de las tuyas es.
    key: "ships",
    titleKey: "homeGroupShips",
    tools: [],
  },
  {
    // Consulta, no cálculo: lo que se mira en el manual a media partida.
    key: "compendium",
    titleKey: "homeGroupCompendium",
    tools: [{ view: "skills", icon: "book", titleKey: "skillsTitle" }],
  },
];
