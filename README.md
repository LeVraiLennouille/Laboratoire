# Laboratoire

Boîte à outils navigateur signée [Lennouille](https://lennouille.fr) : 548+ outils pour images, PDF, données, code, fichiers, audio/vidéo, sécurité et LaTeX, traités 100 % localement. Zéro envoi, zéro suivi.

- Site : https://labs.lennouille.fr
- Interface : français uniquement
- Fonctionne sans serveur : ouvrez `dist-web/index.html` directement dans le navigateur

## Commandes

Depuis `clean-app/` :

```bash
npm ci
npm run build:portable
npm run build:web
npm run test:unit
```

- `build:portable` : bundle autonome utilisable en double-clic (`file://`), sans téléchargement TeX.
- `build:web` : idem, avec les paquets TeX Live (compilateur LaTeX WebAssembly), pour https://labs.lennouille.fr.

## Déploiement

Le workflow GitHub Pages publie `clean-app/dist-web/`, qui contient le fichier `CNAME` (`labs.lennouille.fr`).

## Limites hors serveur

Ouvert en `file://`, le compilateur LaTeX WebAssembly et les ressources pdf.js externes (CMaps, polices standard) ne sont pas disponibles ; tout le reste fonctionne.

## Licence

MIT, voir `LICENSE` (projet d'origine conservé dans la notice de licence).
