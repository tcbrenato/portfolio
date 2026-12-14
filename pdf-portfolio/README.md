# Portfolio PDF — Rénato TCHOBO

Source du portfolio PDF (A4, charte Le Shift, police Inter intégrée).

- `content/fr.json` : tout le texte (copier en `content/en.json` et traduire pour la version anglaise)
- `styles.css` : mise en page et charte
- `build.mjs` : génère les deux PDF et des aperçus PNG de contrôle dans `build/`
- `assets/photos` : photos fournies (recadrage et lumière légère uniquement)
- `assets/captures` : captures faites sur le code des applications, sans données réelles

## Générer

    npm install
    node build.mjs        # version française
    node build.mjs en     # version anglaise (après création de content/en.json)

Sorties : `build/Portfolio Renato TCHOBO.pdf` (10 pages) et `build/Portfolio Renato TCHOBO court.pdf` (4 pages).
