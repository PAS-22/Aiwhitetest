# Test IQ + Metacogniție: strategie de produs

## 1. Ideea, într-o frază

Toate testele IQ de pe Facebook îți dau o cifră. Al nostru îți dă **două**: cât de bine raționezi (IQ estimat) și **cât de bine știi când ai dreptate** (indicele metacognitiv). A doua e nouă pentru public, e greu de copiat și îi face pe oameni să revină.

## 1b. Cercetare de piață (decembrie 2026)

O cercetare mai detaliată, cu date Duolingo, MyIQ și despre prețuri, e în [`CERCETARE_PIATA.md`](CERCETARE_PIATA.md). Recomandarea ei principală: un test viral de logică (aplicația de față) plus **o nișă de examen** pe același motor (teoria auto, bacalaureat, admitere), unde oamenii plătesc cel mai sigur.

Am făcut o cercetare scurtă pe web, nu un studiu de piață complet. Ce am găsit:

- **Piața de „brain training”:** estimările din rapoartele comerciale variază de aproximativ 10 ori, de la circa 2,4–2,8 miliarde de dolari (Wise Guy Reports, 2025) până la circa 20 de miliarde (Coherent Market Insights, 2026). Concluzia sigură e doar că piața e mare și în creștere; cifrele exacte nu sunt de încredere.
- **Jucătorii mari** (Lumosity, Elevate) au zeci de milioane de utilizatori și model pe abonament. Lumosity a plătit în 2016 2 milioane de dolari în SUA (înțelegere cu FTC) pentru afirmații că jocurile cresc performanța cognitivă. **Lecția: vindem învățare și autocunoaștere, nu „+20 puncte IQ”.**
- **Testele IQ online** (MyIQ, IQ Institute, Test IQ Online etc.) au mii de recenzii negative pe Trustpilot cu același tipar: test „de 1 €”, apoi abonament ascuns de 30–50 €. Recenziile sunt nefiltrate, dar tiparul e constant. **Aici e oportunitatea: un produs onest, explicat, fără capcane.**
- **Știința susține diferențiatorul nostru:** un studiu din 2019 (Carpenter și colab., 102 adulți) arată că antrenamentul cu feedback la încredere îmbunătățește calibrarea, iar efectul s-a transferat la sarcini neexersate. Studiile în clasă (feedback + instruire despre supraîncredere) au rezultate similare, deși nu toate studiile găsesc efectul.
- **Ce lipsește pe piață:** niciun produs popular nu combină testul IQ cu metacogniția și cu explicații pas cu pas. Concurenții dau o cifră; noi dăm o cifră, un profil, rezolvări și un plan.

**Ce ar trebui verificat înainte de investiții mari:** volumul de căutări în română („test IQ”, „test inteligență”), costul per test terminat într-o campanie de 50–100 €, și disponibilitatea de plată pentru raportul complet (test A/B cu prețuri).

Surse: rapoartele Wise Guy Reports și Coherent Market Insights; paginile Trustpilot ale MyIQ, IQ Institute și Test IQ Online; Carpenter și colab., „Domain-general enhancements of metacognitive ability through adaptive training”, Journal of Experimental Psychology: General, 2019 (PMC6390881).

## 2. Ce spune știința despre metacogniție

- **Definiție:** „gândirea despre propria gândire”: monitorizarea (*știu că știu?*) și controlul (*ce fac cu asta?*). Termenul vine de la John Flavell (1979). Modelul clasic este Nelson & Narens (1990): nivel obiect și nivel meta.
- **Cum se măsoară riguros:**
  - **Calibrarea** (bias): încrederea medie minus acuratețea. Pozitiv = supraîncredere.
  - **Scorul Brier**: eroarea pătratică dintre încredere și rezultat.
  - **Sensibilitatea metacognitivă**: cât de bine separă încrederea răspunsurile corecte de cele greșite (AUROC de tip 2). Standardul de cercetare este **meta-d′** (Maniscalco & Lau, 2012) și **M-ratio** = meta-d′/d′ (Fleming & Lau, 2014), care corectează pentru nivelul de performanță.
  - **Estimarea globală**: câte crezi că ai făcut corect, față de câte ai făcut. Asta arată efectul **Dunning-Kruger** (Kruger & Dunning, 1999).
  - **Chestionare de autoevaluare**: MAI (Metacognitive Awareness Inventory, Schraw & Dennison, 1994).
- **Legătura cu IQ-ul:** corelația dintre metacogniție și inteligență e **pozitivă, dar moderată**. Sunt abilități înrudite, nu identice. Asta face scorul dublu valoros: oameni cu același IQ pot avea metacogniție foarte diferită.
- **Corecție la reclamă:** afirmația „metacogniția e cea mai înaltă formă de inteligență” e un slogan, nu un rezultat științific. Ce e adevărat: metacogniția prezice bine învățarea și deciziile bune și se poate antrena (Stankov, Kleitman; cercetarea pe „calibration training” a lui Tetlock cu superforecasterii).

## 3. Ce înseamnă „cel mai riguros standard” la testele IQ

| Standard | Ce înseamnă | Unde suntem acum (v1) |
|---|---|---|
| Itemi originali, fără copyright | Raven, WAIS și Stanford-Binet sunt proprietatea Pearson/Riverside: nu le putem copia | ✅ Itemi generați procedural (stil matrice, inspirați de metoda RAVEN-FAIR) |
| Teoria răspunsului la item (IRT) | Fiecare item are dificultate, discriminare și ghicire, măsurate | ✅ Model 3PL; ⚠️ parametri estimați de autor |
| Testare adaptivă (CAT) | Fiecare item e ales după nivelul tău: mai precis în mai puțin timp (ca la GRE/GMAT) | ✅ |
| Interval de încredere | Nicio cifră fără marjă de eroare | ✅ Interval de 90% |
| **Normare** | Scorul se raportează la un eșantion reprezentativ (vârstă, educație, țară) | ❌ Necesită date reale. Pasul critic |
| Fidelitate | Test-retest > 0,8; consistență internă (omega) > 0,85 | ❌ De măsurat |
| Validitate | Corelație cu teste consacrate. **ICAR** (International Cognitive Ability Resource, Condon & Revelle, 2014) e gratuit pentru cercetare | ❌ De făcut |
| Echitate (DIF) | Itemii nu favorizează un sex, o vârstă sau o limbă | ❌ După date |
| Securitate | Bancă mare de itemi, expunere controlată | ✅ Generare procedurală: practic nelimitată |

**Drumul spre scor normat:** (1) colectăm anonim răspunsurile, cu consimțământ; (2) la ~1.000 de participanți recalibrăm parametrii IRT pe date reale; (3) la ~5.000, cu vârstă și educație declarate, publicăm norme pe grupe de vârstă; (4) un studiu de validare cu ICAR și un psiholog partener. Abia atunci putem scrie „normat”.

## 4. Idei care duc produsul la nivel avansat

1. **Antrenament de calibrare**: mini-sesiuni zilnice de 3 minute cu feedback imediat („ai spus 80%, ai avut dreptate în 55% din cazuri”). E dovedit că funcționează, iar oamenii văd progresul pe grafic. Asta aduce retenția.
2. **Meta-d′ real**: scala de încredere cu 6 trepte și estimarea meta-d′/M-ratio după ~60 de itemi: standardul din laboratoare, unic într-o aplicație publică.
3. **Monitorizarea erorilor**: după fiecare item, întrebarea „vrei să-ți schimbi răspunsul?” și măsurarea câștigului din revizuire.
4. **Profil al timpului de reacție**: viteză versus acuratețe și „știi când să te oprești”.
5. **Domenii noi**: raționament 3D, memorie vizuală (n-back), atenție, gândire probabilistică și de tip „superforecaster” (predicții calibrate despre evenimente reale).
6. **Mod duel**: doi prieteni primesc aceiași itemi; câștigă cel mai bine calibrat, nu cel mai rapid. Viral prin natura lui.
7. **Raport PDF de 15 pagini** cu interpretare, puncte forte și un plan de antrenament personalizat.
8. **Mod echipă și companii**: aceeași platformă pentru recrutare (raționament + calibrare), cu acordul candidatului.
9. **Mai multe limbi**: itemii vizuali și numerici sunt universali; doar cei verbali trebuie adaptați. Se scalează din România în toată lumea.
10. **Cercetare deschisă**: parteneriat cu o facultate de psihologie (UBB, Universitatea din București). Datele anonimizate dau credibilitate și apariții în presă.

## 5. Cum ajunge la cât mai mulți oameni

- **Gratuit, fără cont, rezultatul pe ecran**: bariera zero e cea care face reclamele virale.
- **Card de rezultat ușor de distribuit** (IQ + profil + „tu cât de bine știi când ai dreptate?”). Fiecare share e o reclamă gratuită.
- **Reclame video scurte** (Reels, TikTok, Shorts) în stilul celor din capturile tale: o întrebare-hook („doar 2% rezolvă asta”) și un item real pe ecran.
- **Conținut zilnic**: „matricea zilei” postată automat, generată de aplicație.
- **SEO**: pagini în română pentru „test IQ”, „test de inteligență gratuit”, „ce este metacogniția”.
- **Parteneriate** cu creatori de conținut din educație și dezvoltare personală, cu cod de afiliere.
- **Diferențiator de încredere**: interval de încredere și explicația metodei. Majoritatea concurenților promit „IQ 140+” fără nicio bază.

## 5b. Ce face aplicația să fie recomandată (motoare de creștere)

Oamenii recomandă un produs din trei motive: îi face să arate bine, îi ajută cu adevărat sau e o provocare de jucat cu alții. Aplicația are acum câte un mecanism pentru fiecare:

| Mecanism | De ce funcționează | Ce e construit în v3 |
|---|---|---|
| **Imaginea de distribuit** | Rezultatul arată bine pe Instagram sau WhatsApp și pune o întrebare provocatoare („Tu cât de bine știi când ai dreptate?”) | ✅ Imagine 1080×1350 generată pe loc, cu buton de distribuire |
| **Duel cu un prieten** | Fiecare jucător aduce încă unul. Câștigă calibrarea, nu doar viteza: e nou și greu de păcălit | ✅ Cod de duel, 10 întrebări identice pentru ambii, scor din maximum 120 |
| **Provocarea zilei** | Un motiv să revii zilnic și un subiect de discuție („tu cât ai făcut azi?”) | ✅ 3 întrebări pe zi, aceleași pentru toată lumea |
| **Învățare reală** | Oamenii recomandă ce i-a ajutat, nu doar ce i-a amuzat | ✅ Indicii în trepte, „explică-ți singur”, jurnalul greșelilor, recapitulare spațiată, 11 lecții |
| **Onestitatea** | Într-o piață plină de capcane de abonament, încrederea e un avantaj | ✅ Interval de încredere, surse citate, fără promisiuni de „+20 IQ” |
| **Instalare pe telefon** | O iconiță pe ecran înseamnă revenire | ✅ Aplicație instalabilă (PWA), merge și fără internet |

### Ce urmează pentru creștere
1. **Kit pentru profesori:** o lecție de 45 de minute despre metacogniție, cu fișă de lucru și duel pe clasă. Profesorii sunt cei mai buni ambasadori: un profesor aduce 25–30 de elevi.
2. **Clasament de calibrare** (nu de IQ) pe săptămână, cu pseudonim. Stimulează revenirea fără să eticheteze pe nimeni.
3. **Program de recomandare:** cine aduce 3 prieteni primește raportul complet gratuit.
4. **Conținut scurt zilnic** din provocarea zilei: un video de 20 de secunde cu matricea și „câți rezolvă?”.
5. **Parteneriate cu creatori** din educație, psihologie și dezvoltare personală, cu cod de duel personalizat.

### Ce măsurăm (indicatori)
- **Rata de finalizare a testului**: ținta peste 60% din cei care încep.
- **Revenirea a doua zi și după 7 zile**: ținta peste 25%, respectiv peste 10%.
- **Rata de distribuire**: câți dintre cei care termină testul creează imaginea sau un duel.
- **Coeficientul viral**: câți utilizatori noi aduce, în medie, fiecare utilizator. Peste 0,3 înseamnă că reclamele plătite devin mult mai ieftine.

## 6. Cum facem bani

Model recomandat: **freemium**, adică testul gratuit și profunzimea plătită.

| Sursă | Preț orientativ | Comentariu |
|---|---|---|
| Raport complet (PDF, profil detaliat, plan de antrenament) | 19–39 lei, plată unică | Principala sursă la început. Conversia tipică în industrie e de câteva procente din cei care termină testul |
| Abonament „Antrenament” (calibrare zilnică, teste noi, istoric, duel) | 29 lei/lună sau 199 lei/an | Venit recurent; aici stă valoarea pe termen lung |
| Certificat cu verificare online | 49 lei | După normare; altfel nu are credibilitate |
| B2B: evaluare candidați și echipe | 50–200 lei per evaluare sau licență | Marjă mare, dar cere validare și conformitate |
| Școli și licee: pachet metacogniție pentru elevi | licență anuală | Metacogniția e un subiect fierbinte în educație |
| Afiliere (cărți, cursuri) | comision | Secundar |

**Ce NU recomand:** abonamente ascunse („rezultatul tău e gata, plătește 1 € și apoi 30 €/săptămână”). Mulți concurenți fac asta, iar rezultatul e reclamații ANPC, conturi de reclame blocate pe Meta și recenzii proaste.

## 7. Riscuri și conformitate

- **GDPR**: datele cognitive pot fi sensibile. Cerem consimțământ explicit pentru cercetare, anonimizare, politică de confidențialitate și ștergere la cerere.
- **Fără pretenții clinice**: nu „diagnosticăm” nimic; textul „nu este un test clinic” rămâne vizibil.
- **Politicile Meta pentru reclame**: fără afirmații despre atribute personale („Tu ai IQ mic?”) și fără promisiuni exagerate.
- **Protecția consumatorului**: prețul afișat clar înainte de plată; abonamentele se anulează ușor.
- **Copyright**: nu folosim itemi din Raven, WAIS, Mensa etc.

## 8. Pașii următori, în ordine

1. ✅ **v1**: test adaptiv cu 20 de itemi, 5 domenii, scor metacognitiv, rezultat distribuibil.
1. ✅ **v2**: mediu de învățare: rezolvări pas cu pas pentru fiecare întrebare, plan personal de dezvoltare, antrenament adaptiv cu feedback imediat la încredere, 9 lecții, pagină de progres cu serie zilnică.
1. ✅ **v3**: indicii în trepte, „explică-ți singur”, jurnalul greșelilor, recapitulare spațiată, estimări 90%, provocarea zilei, duel, imagine de distribuit, aplicație instalabilă, raport săptămânal, 11 lecții.
1. ✅ **v3.1**: a doua încercare după indiciu, explicație pentru fiecare variantă greșită (din prototipul „Antrenor de logică”), două întrebări noi (procente, unghiul acelor ceasului), publicare pe GitHub Pages.
1. ✅ **v3.2**: prototipul „Antrenor de logică” e integrat complet în aplicație, ca mod de antrenament „Probleme ilustrate”: soluții desenate pas cu pas și „Explică-mi altfel”, cu tot fluxul de metacogniție (încredere, a doua încercare, recapitulare, jurnalul greșelilor, calibrare). Folderul separat `prototip/` a fost eliminat.
1. ✅ **v4** (acest repo): banca de probleme crește la 107 (100 noi, în 9 categorii) și apare **Testul de raționament** cu scor. Interpretarea de bază e gratuită, iar **interpretarea completă costă 19 lei, plată unică**. Deblocarea se face cu cod de acces; lipsesc încă plata online automată și serverul care trimite codurile.
2. Domeniu propriu + hosting (GitHub Pages sau Netlify, gratuit) + analytics care respectă GDPR (Plausible).
3. Backend minim (Supabase sau Firebase) pentru colectarea anonimă a răspunsurilor, cu consimțământ.
4. Plată (Stripe) pentru raportul complet.
5. Campanie mică de test (50–100 €) cu 3 variante de video; măsurăm costul per test terminat și conversia.
6. La 1.000+ de participanți: recalibrare IRT. La 5.000+: norme.
7. Abonamentul de antrenament și modul duel.
