# Kinema — hartă conceptuală interactivă

Aplicație web educațională pentru lecția de fizică **Tipuri de Mișcare**, destinată elevilor de liceu.
Proiectată pentru proiecție în clasă (desktop/proiector).

## Ce face

Hartă hub-and-spoke cu 5 tipuri de mișcare. Fiecare nod are mai multe „fețe" navigabile:
- **Definiție** + mărimi caracteristice
- **Ecuații** fundamentale
- **Grafice animate** (canvas 2D, timp real)
- **Exemplu animat** (mașină, măr în cădere, satelit, pendul, roată)

**Trei moduri de vizualizare:**
1. Harta principală (hub & spoke SVG)
2. Card individual (una din fețe la un moment dat, navigabil cu `← →`)
3. Full-screen (toate fețele simultan, `esc` pentru înapoi)

## Arhitectură

```
index.html              # entry point, fără build step
css/style.css           # dark theme, layout complet
js/
  utils.js              # funcții canvas: drawAxes, drawCar, drawPendulum etc.
  animations.js         # AnimationEngine — RAF loops per canvas
  map.js                # SVG hub & spoke, thumbnail strip, toScreen()
  panel.js              # card overlay, full-screen, keyboard nav
  main.js               # init
  motions/
    uniform.js          # Rectilinie uniformă
    accelerated.js      # Rectilinie uniform accelerată
    circular.js         # Circulară
    oscillatory.js      # Oscilatorie
    rotation.js         # De rotație
```

Fiecare modul din `motions/` exportă un obiect global `MOTION_*` cu:
```js
{
  id, label, color, icon,
  faces: [{ id, icon, label, type?, render(el,color)?, animate(ctx,w,h,t,color)? }]
}
```

## Cum rulezi local

Deschide direct `index.html` în browser. Nu există build step, bundler sau dependențe npm.

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) face deploy automat pe GitHub Pages la fiecare push pe `main`.
Configurare necesară în repo: **Settings → Pages → Source → GitHub Actions**.

## Cum a fost construit

Proiectul a fost construit integral cu **[Claude Code](https://claude.ai/code)** (Anthropic),
în sesiuni iterative: design → prototip → feedback → rafinare.

Codul este în engleză; conținutul afișat (texte, ecuații, etichete) este în română.
