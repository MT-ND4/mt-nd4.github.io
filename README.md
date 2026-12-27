# MT-ND4 Awareness & Research
An independent, static educational website centered on the emerging association between the mitochondrial variant m.11232T>C (p.Leu158Pro) and severe neurologic complications following anesthesia.

## Deploy
Copy the **contents** of this directory (not the containing directory) into the root of the MT-ND4/mt-nd4.github.io repository on the desired branch. In GitHub Settings → Pages, enable deployment from the branch, root directory. The target URL is https://mt-nd4.github.io/. No build service, credentials, packages, or backend is required.

## Site structure
- Home: index.html
- Anesthetic susceptibility: disease.html
- Gene, inheritance, and molecular mechanism: genetics.html
- Clinical guidance and international alerts: clinical.html
- Testing and diagnostic development: testing.html
- Research timeline and evidence comparison: evidence.html
- Interactive ClinVar atlas: variants.html
- Broader mitochondrial disease spectrum: spectrum.html
- Patients & families: patients.html
- Equity: equity.html
- Spanish patient information: es.html
- Searchable evidence library: references.html
- Methods and limitations: about.html

The original export is preserved at data/clinvar_download_20261227_001004.tsv. The derived JSON files are reproducible. Source-level aggregate classifications and condition labels are retained, not independently interpreted.

## Local preview / update
Run `python3 -m http.server 8000` from this directory and visit http://localhost:8000.
The static files are ready to publish. To modify page content or refresh the dataset, update scripts/build.py and/or the TSV and run:
```
python3 scripts/build.py
python3 scripts/validate.py
```
No dependencies beyond Python's standard library for generation and checks.

## Editorial status
Selected source review through 26 December 2026. This is a draft educational website, not a systematically reviewed clinical guideline. Review all public-facing clinical content with appropriate specialists before publication; update primary sources and variant annotations periodically. No personal or patient-level information is collected. A Spanish-language patient page is included; the scientific reference pages remain English-language.
