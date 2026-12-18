# Édition 2026 : construction et contrôle des données

Ce dossier construit `data/countries-2026.json` (copie identique dans `public/data/`) et en contrôle les chiffres.

## Sources

- Dobrotić, I., Arnalds, A. Á., Kaufman, G., Koslowski, A., Moss, P., and Valentova, M. (2026) *22nd International Review of Leave Policies and Related Research 2026: comparative tables 2023-2026*. DOI : osf.io/qut8e. Fichier `Dobrotic_et_al_LPRNdata_2023_2026.xlsx`, publié sur la page [cross-country comparisons 2026](https://leavenetwork.org/annual-review-reports/cross-country-comparisons-2026).
- Tableaux comparatifs du rapport complet *22nd International Review of Leave Policies and Related Research 2026*.

Les fichiers sources ne sont pas dans le dépôt. Les scripts vérifient leur empreinte SHA-256 (`sources.json`) avant tout traitement.

## Fichiers de travail

Les décisions, la provenance des valeurs et les rapports de construction et de contrôle sont tenus hors du dépôt, dans le dossier indiqué par `sources.json` (`dossier_travail`). Sans ce dossier, les scripts s'arrêtent.

## Commandes

Depuis la racine du dépôt, avec Python et `openpyxl` :

```powershell
python scripts/edition2026/construire_2026.py
python scripts/edition2026/controle_2026.py
npx vitest run
```

Le contrôle sort avec le code 1 à la moindre erreur.

## Corrections ciblées sur le rapport officiel intégral

Le fichier versionné `corrections_rapport_2026.json` contient les valeurs retenues, leurs
justifications et les liens vers les pages du rapport intégral. Le constructeur l'applique
après le calcul initial et enregistre chaque champ dans la provenance. Les copies de
diffusion représentent l'édition 2026, toujours provisoire; les fichiers sources du réseau
et le fichier de données 2025 ne sont pas modifiés. Voir aussi le journal des corrections.

L’édition 2026 est sélectionnée par défaut pour un nouveau visiteur. Son statut provisoire est conservé; 2025 reste sélectionnable et un choix déjà enregistré n’est pas forcé.
