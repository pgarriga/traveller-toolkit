import type { FC, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import type { Theme } from "../types/theme";
import type { TranslationFunction } from "../types/i18n";
import type { TravellerMapWorld, ZoneCode } from "../types/uwp";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/Button";
import { PageHeader } from "../components/ui/PageHeader";
import { SearchBanner } from "../components/banners";
import { IconSearch } from "../components/icons";
import { COLORS } from "../constants/colors";
import { ZONES, getZoneColor } from "../constants/zones";
import { searchWorlds, type WorldSearchResult } from "../utils/travellerMap";

type ViewType = "home" | "settings" | "planet" | "freight" | "passenger" | "search" | "recent" | "nearby" | "ship" | "skills";

const MIN_QUERY_LENGTH = 3;

interface SearchViewProps {
  theme: Theme;
  view: ViewType;
  goHome: () => void;
  navigateTo: (view: ViewType, uwp?: string | null) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  t: TranslationFunction;
  onSelectWorld: (uwp: string, name: string, world: TravellerMapWorld) => void;
}

export const SearchView: FC<SearchViewProps> = ({
  theme,
  view,
  goHome,
  navigateTo,
  menuOpen,
  setMenuOpen,
  t,
  onSelectWorld,
}) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<WorldSearchResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const trimmed = query.trim();
  const canSearch = trimmed.length >= MIN_QUERY_LENGTH && !loading;

  useEffect(() => () => abortRef.current?.abort(), []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (trimmed.length < MIN_QUERY_LENGTH || loading) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const found = await searchWorlds(trimmed, controller.signal);
      if (!controller.signal.aborted) {
        setResults(found);
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      console.error("Traveller Map search error:", err);
      setError(t("searchError"));
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  const greenBorder = getZoneColor(ZONES.GREEN as ZoneCode);

  return (
    <div className="page-shell" style={{ background: theme.bg, color: theme.text, fontFamily: "inherit" }}>
      <Navbar
        theme={theme}
        view={view}
        goHome={goHome}
        navigateTo={navigateTo}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        t={t}
      />
      <main className="wide-main">
        <SearchBanner theme={theme} />
        <PageHeader title={t("searchTitle")} icon={<IconSearch />} />

        <form
          onSubmit={handleSubmit}
          className="narrow-block"
          style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            minLength={MIN_QUERY_LENGTH}
            style={{
              flex: 1,
              minWidth: 200,
              padding: "10px 12px",
              borderRadius: 8,
              border: `1px solid ${theme.border}`,
              background: theme.bgCard,
              color: theme.text,
              fontFamily: "inherit",
              fontSize: 14,
            }}
          />
          <Button
            type="submit"
            variant="primary"
            theme={theme}
            disabled={!canSearch}
          >
            <IconSearch />{t("searchButton")}
          </Button>
        </form>

        <div className="narrow-block" style={{ minHeight: 20, marginBottom: 12, color: theme.textDimmed, fontSize: 13 }}>
          {loading && (
            <span className="searching" style={{ fontSize: 13 }} role="status" aria-live="polite">
              <span className="searching-dot" aria-hidden="true" />
              {t("searchLoading")}
            </span>
          )}
          {!loading && error && <span style={{ color: COLORS.danger }}>{error}</span>}
          {!loading && !error && results && (
            <span>{results.length} {t("searchResultsCount")}</span>
          )}
          {!loading && !error && !results && trimmed.length > 0 && trimmed.length < MIN_QUERY_LENGTH && (
            <span>{t("searchMinChars")}</span>
          )}
        </div>

        {loading && (
          <div className="card-grid card-grid--two" aria-hidden="true">
            {[0, 1, 2, 3].map(i => (
              <div
                key={`skel-${i}`}
                style={{
                  background: theme.bgCard,
                  border: `1px solid ${theme.border}`,
                  borderLeft: `3px solid rgba(212, 82, 28, 0.35)`,
                  borderRadius: 10,
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  className="wp-skeleton-line"
                  style={{ width: `${72 - (i % 3) * 10}%`, animationDelay: `${i * 0.12}s` }}
                />
                <span
                  className="wp-skeleton-line"
                  style={{ width: `${44 + (i % 2) * 8}%`, height: 8, animationDelay: `${i * 0.12 + 0.08}s` }}
                />
                <span
                  className="wp-skeleton-line"
                  style={{ width: `${52 - (i % 2) * 10}%`, height: 8, animationDelay: `${i * 0.12 + 0.16}s` }}
                />
              </div>
            ))}
          </div>
        )}

        {!loading && !error && results && results.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: theme.textDimmed }}>
            {t("searchNoResults")}
          </div>
        )}

        {!loading && !error && results && results.length > 0 && (
          <div className="card-grid card-grid--two">
            {results.map((planet) => {
              const world: TravellerMapWorld = {
                name: planet.name,
                uwp: planet.uwp,
                sector: planet.sector,
                hexX: planet.hexX,
                hexY: planet.hexY,
                sectorX: planet.sectorX,
                sectorY: planet.sectorY,
                sectorTags: planet.sectorTags,
              };
              return (
              <div
                key={`${planet.sector}-${planet.hex}-${planet.uwp}`}
                onClick={() => onSelectWorld(planet.uwp, planet.name, world)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectWorld(planet.uwp, planet.name, world);
                  }
                }}
                style={{
                  background: theme.bgCard,
                  borderRadius: 10,
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  cursor: "pointer",
                  border: `1px solid ${theme.border}`,
                  borderLeft: `3px solid ${greenBorder}`,
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, color: theme.text, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {planet.name}
                  </div>
                  <div style={{ fontFamily: "monospace", fontSize: 12, color: theme.textDimmed, letterSpacing: 0.5 }}>
                    {planet.uwp}
                  </div>
                  <div style={{ fontSize: 12, color: theme.textDimmed, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {planet.sector} · {planet.hex}
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        )}

      </main>
      <Footer theme={theme} t={t} />
    </div>
  );
};
