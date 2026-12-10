# Template sito web per GitHub Pages

Sito statico a più pagine (HTML + CSS + JS, nessuna build necessaria), in stile
minimale: colonna di navigazione fissa a sinistra, testo piccolo in monospazio,
titoli in serif. Il tema chiaro/scuro segue le impostazioni del sistema.

## Struttura

```
index.html         about (home)
news.html          news
publications.html  pubblicazioni
teaching.html      didattica
supervision.html   tesi seguite
contact.html       contatti
css/style.css      stile (colori e font in :root, in cima al file)
js/main.js         anno nel footer
img/foto.webp      la tua foto nella pagina about
.nojekyll          disattiva Jekyll su GitHub Pages
```

## Personalizzare

1. Ogni pagina è un file HTML: modifica il contenuto dentro `<main>`.
2. Il menu a sinistra è ripetuto in ogni pagina: se aggiungi o rinomini una voce,
   cambia lo stesso blocco `<nav>` in tutti i file. Nella pagina corrente il link ha
   `aria-current="page"`.
3. Per cambiare la foto, sostituisci `img/foto.webp` e la didascalia in `index.html`.
4. In `css/style.css` cambia i colori e i font (`--font-display`, `--font-body`);
   i font sono caricati da Google Fonts nell'`<head>` di ogni pagina.

## Pubblicare su GitHub Pages

1. Crea un repository su GitHub.
   - Per l'indirizzo `https://TUO-USERNAME.github.io` chiamalo esattamente `TUO-USERNAME.github.io`.
   - Con un altro nome il sito sarà su `https://TUO-USERNAME.github.io/NOME-REPO`.
2. Dalla cartella del sito:

   ```bash
   git init -b main
   git add .
   git commit -m "Primo commit"
   git remote add origin https://github.com/TUO-USERNAME/NOME-REPO.git
   git push -u origin main
   ```

3. Su GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   scegli il branch `main` e la cartella `/ (root)`, poi **Save**.
4. Dopo circa un minuto il sito è online all'indirizzo mostrato in quella pagina.

Per un dominio personalizzato, aggiungilo in **Settings → Pages → Custom domain**.

## Provarlo in locale

```bash
python3 -m http.server 8000
```

Poi apri http://localhost:8000.
