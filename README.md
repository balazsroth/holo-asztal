# Holo Asztal

Kézzel vezérelt hologram a telefonon. Tedd le a telefont az asztalra kijelzővel felfelé: az előlapi kamera követi a kezed, te pedig a levegőben forgatod és nagyítod a 3D modellt.

**Kipróbálás:** https://balazsroth.github.io/holo-asztal/

## Irányítás

- **Csippentés + húzás:** forgatás
- **Elengedés mozgás közben:** tovább pörög
- **Két kézzel csippentés, szét/össze húzás:** nagyítás; a két kezet együtt mozgatva forgás nélkül arrébb viszed (érintéssel két ujjal)
- **Ököl fél másodpercig:** következő modell
- Kamera nélkül ujjal is megy: húzás forgat, két ujj nagyít, dupla koppintás vált

## Funkciók

- 5 beépített hologram: Ív-reaktor, Bolygó, DNS-spirál, Kristály, Hiperkocka
- **Atommodell:** beírsz egy elemet (vegyjel, magyar név vagy rendszám), és megjelenik a Bohr-féle atommodellje: protonok és neutronok a magban, elektronok a héjakon, mellette rendszám, atomtömeg, kategória, elektronhéjak és pontos elektronkonfiguráció. Mind a 118 elem benne van.
- **Molekula-építő:** atomokat adsz hozzá és kötsz össze (egyes, kettős, hármas kötés), a molekula a VSEPR-modell szerint magától felveszi a térbeli alakját. Kiírja a képletet, a nevet (ha ismert), a moláris tömeget, a vegyértékhibákat, a kijelölt atom alakját és a kötésszöget. Kész molekulák: víz, szén-dioxid, metán, ammónia, etén, etanol, kénsav, benzol, glükóz.
- **Fizika labor:** 13 kísérlet, teljes képernyős kártyás választóval és kereséssel. Mindegyikben csúszkákkal állíthatod az értékeket (kézzel: dupla csippentés megállítja és továbbindítja az időt; mutatóujj fél másodpercig kiválaszt egy értéket, csippentve oldalra húzva állítod, ököllel kész) (a gravitációnál Föld, Hold, Mars és Jupiter gyorsgombbal), élőben látod a mérési adatokat és a grafikont:
  - Hajítás: ferde (szög, dobóerő, tömeg, gravitáció), vízszintes (toronyból), függőleges (feldobás). A kezdősebesség a dobóerőből jön: v₀ = F·Δt / m, Δt = 0,1 s
  - Mozgás: erő és gyorsulás (Newton II. súrlódással), inga (pontos megoldás), lejtő erőnyilakkal
  - Gravitáció: bolygópálya Kepler-törvényekkel
  - Hullám: haladó hullám, állóhullám, interferencia
  - Elektromosság: ponttöltések, áramjárta vezető, rúdmágnesek
  - **Levezetés és házi-ellenőrző:** 10 kísérletnél lépésről lépésre a megoldás a beállított értékekkel, és a saját eredményed ellenőrzése, ami a tipikus hibákat (radián/fok, kimaradt négyzet, mértékegység-váltás) is felismeri
- **Saját modell:** GLB, OBJ vagy STL fájl betöltése, automatikus középre igazítással és méretezéssel
- **Színek:** 6 téma (Cián, Iron Man, Mátrix, Plazma, Láva, Jég) vagy saját szín, a választás megmarad
- **Diák távirányító:** a Holo Asztallal egy másik eszközön futó diavetítést lapozhatsz (gombbal vagy csippentés + oldalra húzás). A diák oldalán egy sor kell hozzá:
  `<script src="https://balazsroth.github.io/holo-asztal/remote.js" defer></script>`
  Utána Shift + H (vagy `HoloRemote.start()`) megjelenít egy 5 jegyű kódot, ezt kell beírni a Holo Asztal „Diák” paneljén. A lapozás nyílbillentyűként érkezik, vagy `holo-remote` eseményként.
- **Kamera:** előlapi vagy hátlapi kamera, lencseválasztó, széles látószög (0,5×) gomb, zoom csúszka (ha a böngésző engedi), vízszintes és függőleges tükrözés
- **Másik kijelző:** a laptopon vagy tévén „Kijelzőként” indítod (ez mutatja a hologramot és egy 5 jegyű kódot), a telefonon a Kamera panelen beírod a kódot, és a telefon onnantól csak kameraként figyeli a kezed. A kéz adatai a Supabase valós idejű csatornáján mennek át (kb. 20-szor másodpercenként, csak 7 pont kezenként, kép nem).
- **Kezelőfelület:** fejléc-kártya a modell nevével, jobb felül kamera-előnézet és teljes képernyő gomb, alsó menüsáv ikonokkal (Modellek, Atom, Molekula, Fizika, Menü), ‹ › lapozás a modell neve mellett, teljes képernyős modell-választó, Menü csempékkel (Kamera, Diák távirányító, Saját 3D modell, Színek, Súgó)
- **Teljesítmény módok:** Takarékos (30 fps, kisebb felbontás, effektek nélkül, gyorsan vált lejjebb), Kiegyensúlyozott (a felbontás a kézfelismeréshez igazodik), Minőségi (mindig éles). A választás megmarad.
- Kamera-előnézet a kézfelismerés ellenőrzéséhez, tükrözés kapcsoló
- A képernyő nem alszik el használat közben

## Technika

- [Three.js](https://threejs.org/) 0.160 a 3D-hez, saját fresnel shaderrel
- [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) a kézkövetéshez
- Minden a böngészőben fut, a kamera képe nem hagyja el a telefont

A kamera csak https alatt működik (GitHub Pages, Netlify), helyben megnyitott fájlból nem.

## Licenc

Copyright (C) 2026 Balázs Róth

Ez a program szabad szoftver: terjesztheted és/vagy módosíthatod a GNU Affero General Public License 3. verziójának feltételei szerint (AGPL-3.0-only), ahogy azt a Free Software Foundation közzétette. A teljes szöveg a [LICENSE](LICENSE) fájlban van.

Az AGPL lényege: ha valaki módosított változatot futtat és tesz elérhetővé másoknak (akár csak weboldalként), annak a forráskódját is ugyanezzel a licenccel közzé kell tennie.

A felhasznált külső könyvtárak és betűtípusok saját licencük alatt állnak: Three.js (MIT), MediaPipe és a kézfelismerő modell (Apache-2.0), Supabase kliens (MIT), Exo 2 és Inter betűtípusok (SIL Open Font License 1.1).

