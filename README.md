# Test IQ și metacogniție

Aplicație web în limba română care măsoară raționamentul și metacogniția și te învață să le dezvolți.

- **Test adaptiv** de 20 de întrebări (matrice, serii, rotație mentală, logică, memorie de lucru), cu IQ estimat, interval de încredere, scor de metacogniție și plan personal de dezvoltare.
- **Probleme ilustrate**: 107 probleme în 9 categorii (serii, procente, logică, ceas și unghiuri, rotiri, ritm de lucru, probabilitate, vârste, calendar), fiecare cu explicația fiecărei variante greșite, rezolvare pas cu pas (cele mai multe cu desen), „Explică-mi altfel”, sfat și sursă.
- **Test de raționament**: 20 de probleme din bancă, cu scor și interpretare gratuită (nivel, calibrare, categoria cea mai bună și cea mai slabă). **Interpretarea completă e contra cost**: harta pe categorii, capcanele în care ai căzut, profilul de încredere, plan pe 7 zile, toate problemele rezolvate, evoluția.
- **Antrenament** cu indicii în trepte, a doua încercare după indiciu, explicație pentru fiecare variantă greșită, „explică-ți singur”, jurnalul greșelilor și recapitulare spațiată.
- **Estimări 90%**, **provocarea zilei**, **duel cu un prieten**, **11 lecții**, pagină de **progres**.
- Fără cont și fără server: datele rămân în browserul utilizatorului.

## Fișiere
- `index.html`: toată aplicația (HTML, CSS, JavaScript).
- `manifest.webmanifest`, `icon.svg`, `sw.js`: instalare pe telefon și funcționare offline.
- `STRATEGIE.md`: știința, rigoarea, creșterea și monetizarea.
- `probleme.js`: banca de 100 de probleme noi (generate din șabloane verificate, plus 22 de probleme de logică scrise de mână).
- `CERCETARE_PIATA.md`: cercetarea de piață detaliată (ce teste atrag, pentru ce plătesc oamenii, prețuri, dovezi despre feedback).

## Publicare gratuită
Pe GitHub Pages: Settings → Pages → „Deploy from a branch” → alegi branch-ul și folderul rădăcină. Aplicația devine accesibilă la `https://<utilizator>.github.io/<repository>/` și se poate instala pe telefon din meniul browserului („Adaugă pe ecranul principal”).

## Plata pentru interpretarea completă

În `index.html`, caută `const PAY=` și completează:
- `price`: prețul afișat (implicit `19 lei`);
- `url`: linkul de plată (de exemplu un Stripe Payment Link). Fără link, pagina arată doar deblocarea cu cod.

Deblocarea se face cu coduri de acces. În aplicație sunt salvate doar amprentele lor (SHA-256), nu codurile. Lista codurilor e păstrată separat, în afara repository-ului. Pentru coduri noi, calculează `sha256("iqmeta:" + COD_FARA_LINIUTE)`, păstrează primele 32 de caractere și adaugă-le în lista `PH`.

Limita actuală: fără server, deblocarea e memorată doar în browserul clientului. Pasul următor e un mic server care primește confirmarea plății (webhook) și trimite codul automat pe e-mail.
