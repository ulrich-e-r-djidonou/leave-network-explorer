"""Apply the committed PDF-based corrections after generating the 2026 edition."""
import json
from pathlib import Path

DATA = Path(__file__).with_name("corrections_rapport_2026.json")


def read_corrections():
    return json.loads(DATA.read_text(encoding="utf-8"))


def apply_corrections(edition, provenance=None, previous=None):
    corrections = read_corrections()
    edition["metadata"].update(corrections["metadata"])

    def entities(data):
        return {k: v for country in data["countries"] for k, v in
                [(country["iso2"], country)] +
                [(s["code"], s) for s in country.get("subnational", [])]}

    current = entities(edition)
    former = entities(previous) if previous is not None else {}

    def leaves(path, value):
        if isinstance(value, dict):
            for key, part in value.items():
                yield from leaves(f"{path}.{key}", part)
        else:
            yield path, value

    def lookup(o, path):
        for key in path.split("."):
            o = o.get(key) if isinstance(o, dict) else None
        return o

    rows = {} if provenance is None else {
        (p["entite"], p["champ"]): p for p in provenance
    }
    for change in corrections["valeurs"]:
        code = change["entite"]
        for path, value in leaves(change["champ"], change["valeur"]):
            target = current[code]
            keys = path.split(".")
            for key in keys[:-1]:
                target = target[key]
            target[keys[-1]] = value
            if provenance is not None:
                row = rows.get((code, path))
                if row is None:
                    row = {"entite": code, "champ": path, "valeur_2025": lookup(former.get(code), path),
                           "excel_2025": None, "excel_2026": None, "ligne_excel_2026": None}
                    provenance.append(row)
                    rows[(code, path)] = row
                row.update(valeur_2026=value, statut="decision", regle=change["justification"],
                           note=change["source"])
    return edition
