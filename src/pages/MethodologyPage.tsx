import { useTranslation } from "../hooks/useTranslation";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-slate-100 border-l-4 border-teal-500 pl-3 mb-4">
      {children}
    </h3>
  );
}

function Formula({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 my-3">
      <code className="text-xs sm:text-sm text-teal-800 dark:text-teal-300 font-mono font-semibold">{children}</code>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xs border border-slate-200 dark:border-slate-700 p-6 sm:p-8 space-y-4">
      {children}
    </div>
  );
}

export function MethodologyPage() {
  const { lang } = useTranslation();
  const isFr = lang === "fr";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-slate-100">
          {isFr ? "Méthodologie" : "Methodology"}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          {isFr
            ? "Formules, hypothèses et limites des indices composites"
            : "Formulas, assumptions and limitations of composite indices"}
        </p>
      </div>

      <Card>
        <SectionTitle>{isFr ? "Lire les chiffres de 2026" : "Reading the 2026 figures"}</SectionTitle>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          {isFr
            ? "L’édition 2026 reste provisoire. Les durées de maternité peuvent inclure la période prénatale. Le congé parental est compté par couple, comme au tableau 3 du rapport; quand le rapport le marque d’une flèche, il comprend déjà la maternité payée, qui n’est alors pas comptée deux fois dans les totaux. Ne pas interpréter les classements comme des comparaisons entièrement harmonisées."
            : "The 2026 edition remains provisional. Maternity durations may include prenatal leave. Parental leave is counted per couple, as in Table 3 of the report; where the report marks it with an arrow, it already includes paid maternity leave, which is then not counted twice in totals. Rankings are not fully harmonised comparisons."}
        </p>
        <a className="underline text-teal-700 dark:text-teal-300" href="https://leavenetwork.org/annual-review-reports/annual-review-2026" target="_blank" rel="noreferrer">
          {isFr ? "Rapport officiel 2026 et tableaux sources" : "Official 2026 report and source tables"}
        </a>
      </Card>

      {/* Section 1 : Indice de générosité (ETP) */}
      <Card>
        <SectionTitle>
          {isFr
            ? "Indice de générosité — Équivalent Temps Plein (ETP)"
            : "Generosity Index — Full-Time Equivalent (FTE)"}
        </SectionTitle>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {isFr
            ? "L'indice de générosité mesure le volume effectif de congé offert aux parents en combinant la durée et le niveau de remplacement salarial. Il est exprimé en mois d'équivalent temps plein (ETP)."
            : "The generosity index measures the effective volume of leave offered to parents by combining duration and salary replacement level. It is expressed in full-time equivalent (FTE) months."}
        </p>

        <Formula>
          ETP = {isFr ? "mois payés" : "paid months"} × ({isFr ? "taux de remplacement" : "replacement rate"} / 100)
        </Formula>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {isFr
            ? "Le calcul est effectué séparément pour chaque type de congé (maternité, paternité, parental), puis les trois valeurs sont additionnées."
            : "The calculation is performed separately for each leave type (maternity, paternity, parental), then the three values are summed."}
        </p>

        <Formula>
          ETP{isFr ? " total" : " total"} = ETP{isFr ? "(maternité)" : "(maternity)"} + ETP{isFr ? "(paternité)" : "(paternity)"} + ETP{isFr ? "(parental)" : "(parental)"}
        </Formula>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-4 mt-2">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
            {isFr ? "Exemple" : "Example"}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {isFr
              ? "Un pays offrant 6 mois de congé maternité payé à 80 % et 2 mois de congé paternité payé à 100 % aura un ETP de (6 × 0,80) + (2 × 1,00) = 6,8 mois."
              : "A country offering 6 months of maternity leave at 80% and 2 months of paternity leave at 100% will have an FTE of (6 × 0.80) + (2 × 1.00) = 6.8 months."}
          </p>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
            {isFr ? "Hypothèses et limites" : "Assumptions and limitations"}
          </p>
          <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 list-disc pl-4 leading-relaxed">
            <li>
              {isFr
                ? "Un forfait ou un régime mixte n’est pas assimilé à zéro. L’ETP n’est pas affiché lorsque les données ne permettent pas d’appliquer un taux comparable à toute la durée payée."
                : "Flat-rate or mixed benefits are not treated as zero. FTE is not shown when the data do not support applying a comparable rate to the entire paid period."}
            </li>
            <li>
              {isFr
                ? "L'ETP ne capture pas les plafonds de prestations qui peuvent réduire le taux effectif pour les hauts revenus."
                : "FTE does not capture benefit ceilings that may reduce the effective rate for high earners."}
            </li>
            <li>
              {isFr
                ? "Seuls les congés payés sont inclus. Les congés non rémunérés ne contribuent pas à l'ETP."
                : "Only paid leave is included. Unpaid leave does not contribute to FTE."}
            </li>
            <li>
              {isFr
                ? "Attention brut/net : en Autriche, au Chili, en France et en Allemagne, les prestations sont calculées sur le salaire net. Les taux de remplacement de ces pays ne sont pas directement comparables à ceux basés sur le salaire brut (OCDE, 2024)."
                : "Gross/net caveat: in Austria, Chile, France and Germany, benefits are based on net earnings. Replacement rates for these countries are not directly comparable with those based on gross earnings (OECD, 2024)."}
            </li>
          </ul>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
            {isFr ? "Références" : "References"}
          </p>
          <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1 list-disc pl-4">
            <li>
              Ray, R., Gornick, J. C., & Schmitt, J. (2010). <em>Who Cares? Assessing Generosity and Gender Equality in Parental Leave Policy Designs in 21 Countries.</em> Journal of European Social Policy, 20(3), 196-216.
            </li>
            <li>
              OECD (2024). <em>Paid leave for fathers.</em> OECD Family Database, Indicator PF2.1.
            </li>
          </ul>
        </div>
      </Card>

      {/* Section 2 : Indice d'égalité des genres (GII) */}
      <Card>
        <SectionTitle>
          {isFr
            ? "Égalité des genres — Indice d'inégalité de genre (GII, UNDP)"
            : "Gender Equality — Gender Inequality Index (GII, UNDP)"}
        </SectionTitle>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {isFr
            ? "L'indicateur d'égalité des genres utilisé dans cette application est basé sur le Gender Inequality Index (GII) du Programme des Nations Unies pour le Développement (PNUD), publié dans le Human Development Report 2025 (données 2023)."
            : "The gender equality indicator used in this application is based on the Gender Inequality Index (GII) from the United Nations Development Programme (UNDP), published in the Human Development Report 2025 (2023 data)."}
        </p>

        <ul className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1.5 list-disc pl-4 leading-relaxed">
          <li>
            <strong>{isFr ? "Santé reproductive" : "Reproductive health"}</strong>
            {isFr
              ? " — mortalité maternelle, taux de fécondité des adolescentes"
              : " — maternal mortality, adolescent birth rate"}
          </li>
          <li>
            <strong>{isFr ? "Autonomisation" : "Empowerment"}</strong>
            {isFr
              ? " — sièges au parlement, éducation secondaire"
              : " — parliamentary seats, secondary education"}
          </li>
          <li>
            <strong>{isFr ? "Marché du travail" : "Labour market"}</strong>
            {isFr
              ? " — taux d'activité de la population active"
              : " — labour force participation rate"}
          </li>
        </ul>

        <Formula>
          {isFr ? "Score affiché" : "Displayed score"} = (1 - GII) × 100
        </Formula>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
            {isFr ? "Source" : "Source"}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            UNDP (2025). <em>Human Development Report 2025 — Statistical Annex, Table 5: Gender Inequality Index.</em>
          </p>
        </div>
      </Card>
    </div>
  );
}
