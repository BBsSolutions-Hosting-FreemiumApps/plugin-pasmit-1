# Compact Timeline

Een losstaande HTML/CSS/JS-kloon van de "Default Compact Timeline"-demo van de
Cool Timeline WordPress-plugin: een verticale tijdlijn met kaarten, categorie-
filters, scroll-animaties en een responsive mobiele weergave.

## Gebruik

Open `index.html` direct in de browser, of serveer de map lokaal, bijvoorbeeld:

```bash
npx serve .
```

## Structuur

- `index.html` — de tijdlijn-items als een `<ol>` met `data-category` per item
- `style.css` — layout, de verticale lijn, kaarten en filterknoppen (licht/donker thema)
- `script.js` — categorie-filtering en scroll-animaties via `IntersectionObserver`

## Aanpassen

- Items toevoegen/wijzigen: kopieer een `<li class="timeline-item" ...>` blok in
  `index.html` en pas datum, titel, tekst en `data-category` aan.
- Nieuwe categorie: voeg een `<button class="filter-btn" data-filter="...">` toe
  in de `.timeline-filters` nav en gebruik dezelfde waarde als `data-category`.
