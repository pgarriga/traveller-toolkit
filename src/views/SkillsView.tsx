import type { FC } from "react";
import { useMemo, useState } from "react";
import type { Theme } from "../types/theme";
import type { Language, TranslationFunction } from "../types/i18n";
import type { Characteristic, SkillMatch } from "../types/skills";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Field } from "../components/ui/Field";
import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { SkillsBanner } from "../components/banners";
import { IconBook } from "../components/icons";
import { COLORS } from "../constants/colors";
import { SKILLS } from "../i18n/skills";
import { CHARACTERISTICS, findSkills, skillCharacteristics } from "../utils/skills";

type ViewType = "home" | "settings" | "planet" | "freight" | "passenger" | "search" | "recent" | "nearby" | "ship" | "skills";

interface SkillsViewProps {
  theme: Theme;
  lang: Language;
  view: ViewType;
  goHome: () => void;
  navigateTo: (view: ViewType, uwp?: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  t: TranslationFunction;
}

interface CharTagsProps {
  chars: readonly Characteristic[];
  theme: Theme;
  t: TranslationFunction;
}

/** Las siglas de los atributos; quien no ve la pantalla oye el nombre entero. */
const CharTags: FC<CharTagsProps> = ({ chars, theme, t }) => (
  <span style={{ display: "inline-flex", flexWrap: "wrap", gap: 4 }}>
    {chars.map(char => (
      <span
        key={char}
        title={t(`charName${char}`)}
        style={{
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: 0.5,
          padding: "1px 6px",
          borderRadius: 4,
          color: theme.text,
          border: `1px solid ${COLORS.primary}88`,
          background: `${COLORS.primary}1f`,
        }}
      >
        <span aria-hidden="true">{t(`char${char}`)}</span>
        <span className="sr-only">{t(`charName${char}`)} </span>
      </span>
    ))}
  </span>
);

interface SkillCardProps extends SkillMatch {
  theme: Theme;
  lang: Language;
  t: TranslationFunction;
}

const SkillCard: FC<SkillCardProps> = ({ skill, bySpeciality, theme, lang, t }) => {
  const chars = skillCharacteristics(skill);
  const headingStyle = {
    margin: "14px 0 6px",
    fontSize: 11,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: theme.textDimmed,
  } as const;
  const listStyle = { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 } as const;

  return (
    // <details> nativo: se pliega con teclado y lector de pantalla sin código.
    <details
      className="skill-card"
      open={bySpeciality}
      style={{
        background: theme.bgCard,
        border: `1px solid ${theme.border}`,
        borderLeft: `4px solid ${COLORS.primary}`,
        borderRadius: 12,
      }}
    >
      <summary>
        <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16, fontWeight: 500 }}>{skill.name[lang]}</span>
          <CharTags chars={chars} theme={theme} t={t} />
        </span>
        <span style={{ display: "block", marginTop: 6, fontSize: 13, lineHeight: 1.5, color: theme.textMuted }}>
          {skill.summary[lang]}
        </span>
        {skill.specialities.length > 0 && (
          <span style={{ display: "block", marginTop: 6, fontSize: 12, color: theme.textDimmed }}>
            {skill.specialities.length} {t("skillsSpecialitiesCount")}
          </span>
        )}
      </summary>

      <div style={{ padding: "0 20px 16px", fontSize: 13, lineHeight: 1.5 }}>
        <h3 style={headingStyle}>{t("skillsUses")}</h3>
        {skill.uses.length > 0 ? (
          <ul style={listStyle}>
            {skill.uses.map(use => (
              <li key={use.text.en} style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ flexShrink: 0 }}><CharTags chars={use.chars} theme={theme} t={t} /></span>
                <span>{use.text[lang]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div style={{ color: theme.textMuted }}>
            {t(skill.id === "jackOfAllTrades" ? "skillsNeverRolled" : "skillsNoCharacteristic")}
          </div>
        )}

        {skill.specialities.length > 0 && (
          <>
            <h3 style={headingStyle}>{t("skillsSpecialities")}</h3>
            <ul style={listStyle}>
              {skill.specialities.map(s => (
                <li key={s.name.en}>
                  <span style={{ fontWeight: 500 }}>{s.name[lang]}</span>{" "}
                  {s.chars !== undefined && <CharTags chars={s.chars} theme={theme} t={t} />}
                  <div style={{ color: theme.textMuted }}>{s.summary[lang]}</div>
                </li>
              ))}
            </ul>
          </>
        )}

        {skill.note !== undefined && (
          <div style={{ marginTop: 14, paddingTop: 10, borderTop: `1px solid ${theme.border}`, color: theme.textMuted }}>
            {skill.note[lang]}
          </div>
        )}
      </div>
    </details>
  );
};

/** Compendio de habilidades: qué hace cada una, sus especialidades y con qué se tira. */
export const SkillsView: FC<SkillsViewProps> = ({
  theme, lang, view, goHome, navigateTo, menuOpen, setMenuOpen, t,
}) => {
  const [query, setQuery] = useState<string>("");
  const [characteristic, setCharacteristic] = useState<Characteristic | null>(null);
  const matches = useMemo(
    () => findSkills(SKILLS, query, characteristic, lang),
    [query, characteristic, lang],
  );

  const inputStyle = {
    background: theme.bg,
    border: `1px solid ${theme.border}`,
    borderRadius: 8,
    padding: "8px 12px",
    color: theme.text,
    fontSize: 14,
    width: "100%",
    fontFamily: "inherit",
  } as const;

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
        <SkillsBanner theme={theme} />
        <PageHeader title={t("skillsTitle")} icon={<IconBook />} />

        <Section title={t("skillsCheckSection")} color={COLORS.primary} theme={theme}>
          <div style={{ fontSize: 14, marginBottom: 6 }}>{t("skillsCheckFormula")}</div>
          <div style={{ fontSize: 13, lineHeight: 1.6, color: theme.textMuted }}>{t("skillsCheckNote")}</div>
        </Section>

        <div className="skill-filters">
          <Field label={t("skillsSearch")} theme={theme}>
            {id => (
              <input
                id={id}
                type="search"
                style={inputStyle}
                value={query}
                placeholder={t("skillsSearchPlaceholder")}
                onChange={e => setQuery(e.target.value)}
              />
            )}
          </Field>
          <Field label={t("skillsCharacteristic")} theme={theme}>
            {id => (
              <select
                id={id}
                style={inputStyle}
                value={characteristic ?? ""}
                onChange={e => setCharacteristic(CHARACTERISTICS.find(c => c === e.target.value) ?? null)}
              >
                <option value="">{t("skillsAnyCharacteristic")}</option>
                {CHARACTERISTICS.map(char => (
                  <option key={char} value={char}>{t(`char${char}`)} · {t(`charName${char}`)}</option>
                ))}
              </select>
            )}
          </Field>
        </div>

        <div role="status" style={{ fontSize: 12, color: theme.textDimmed, margin: "12px 0" }}>
          {matches.length === 0 ? t("skillsNone") : `${matches.length} / ${SKILLS.length} ${t("skillsCount")}`}
        </div>

        <h2 className="sr-only">{t("skillsTitle")}</h2>
        <div className="card-grid card-grid--two skill-grid">
          {matches.map(match => (
            <SkillCard key={match.skill.id} {...match} theme={theme} lang={lang} t={t} />
          ))}
        </div>
      </main>
      <Footer theme={theme} t={t} />
    </div>
  );
};
