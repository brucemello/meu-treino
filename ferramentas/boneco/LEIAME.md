# Boneco 3D dos exercícios

- `corpo.js`: corpo articulado, equipamentos e câmera. `exercicios.js`: posições dos 100 exercícios. `app.js`: tocador usado no app. `foto.js`: gera as imagens do catálogo.
- Para gerar o `boneco.js` do app: `npm i three@0.170.0 esbuild@0.24.0` e `npx esbuild ferramentas/boneco/app.js --bundle --minify --legal-comments=inline --outfile=boneco.js`. Depois rode `python3 ferramentas/gera-sw.py`.
