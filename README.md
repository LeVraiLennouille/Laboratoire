# Laboratoire

Boîte à outils navigateur signée [Lennouille](https://lennouille.fr) : 548+ outils pour images, PDF, données, code, fichiers, audio/vidéo, sécurité et LaTeX, traités 100 % localement. Zéro envoi, zéro suivi.

- Site : https://labs.lennouille.fr
- Interface : français uniquement
- Fonctionne sans serveur : ouvrez `dist-web/index.html` directement dans le navigateur

## Commandes

Depuis la racine du dépôt :

```bash
npm ci
npm run build:portable
npm run build:web
npm run test:unit
```

- `build:portable` : bundle autonome utilisable en double-clic (`file://`), sans téléchargement TeX.
- `build:web` : idem, avec les paquets TeX Live (compilateur LaTeX WebAssembly), pour https://labs.lennouille.fr.
