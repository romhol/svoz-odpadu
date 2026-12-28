# Svoz odpadu Brumov-Bylnice 2027

Jednostránková aplikace s termíny svozu směsného a tříděného odpadu v Brumově-Bylnici pro rok 2027.

## Struktura

- `index.html` – struktura stránky
- `css/style.css` – styly
- `js/app.js` – data (harmonogram, ulice, stanoviště) a logika aplikace

## Lokální náhled

Otevření `index.html` přímo z disku nemusí v prohlížeči fungovat. Spusťte lokální server:

```bash
cd svoz-odpadu-2027
python3 -m http.server 8000
```

a otevřete http://localhost:8000

## Nasazení

Nahrajte všechny soubory na webový server (zachovejte složky `css` a `js`), případně zapněte GitHub Pages v nastavení repozitáře (Settings → Pages → Branch: main).

## Upozornění

Aplikace není zakázkou města Brumov-Bylnice ani jeho oficiálním informačním kanálem. Rozhodující jsou informace zveřejněné městem. Autor nenese odpovědnost za správnost termínů svozu.
