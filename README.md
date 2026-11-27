# Holo Asztal

Kézzel vezérelt hologram a telefonon. Tedd le a telefont az asztalra kijelzővel felfelé: az előlapi kamera követi a kezed, te pedig a levegőben forgatod és nagyítod a 3D modellt.

**Kipróbálás:** https://balazsroth.github.io/holo-asztal/

## Irányítás

- **Csippentés + húzás:** forgatás
- **Elengedés mozgás közben:** tovább pörög
- **Két kézzel csippentés, szét/össze húzás:** nagyítás
- **Ököl fél másodpercig:** következő modell
- Kamera nélkül ujjal is megy: húzás forgat, két ujj nagyít, dupla koppintás vált

## Funkciók

- 5 beépített hologram: Ív-reaktor, Bolygó, DNS-spirál, Kristály, Hiperkocka
- **Atommodell:** beírsz egy elemet (vegyjel, magyar név vagy rendszám), és megjelenik a Bohr-féle atommodellje: protonok és neutronok a magban, elektronok a héjakon, mellette rendszám, atomtömeg, kategória, elektronhéjak és pontos elektronkonfiguráció. Mind a 118 elem benne van.
- **Saját modell:** GLB, OBJ vagy STL fájl betöltése, automatikus középre igazítással és méretezéssel
- **Színek:** 6 téma (Cián, Iron Man, Mátrix, Plazma, Láva, Jég) vagy saját szín, a választás megmarad
- **Diák távirányító:** a Holo Asztallal egy másik eszközön futó diavetítést lapozhatsz (gombbal vagy csippentés + oldalra húzás). A diák oldalán egy sor kell hozzá:
  `<script src="https://balazsroth.github.io/holo-asztal/remote.js" defer></script>`
  Utána Shift + H (vagy `HoloRemote.start()`) megjelenít egy 5 jegyű kódot, ezt kell beírni a Holo Asztal „Diák” paneljén. A lapozás nyílbillentyűként érkezik, vagy `holo-remote` eseményként.
- Kamera-előnézet a kézfelismerés ellenőrzéséhez, tükrözés kapcsoló
- A képernyő nem alszik el használat közben

## Technika

- [Three.js](https://threejs.org/) 0.160 a 3D-hez, saját fresnel shaderrel
- [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) a kézkövetéshez
- Minden a böngészőben fut, a kamera képe nem hagyja el a telefont

A kamera csak https alatt működik (GitHub Pages, Netlify), helyben megnyitott fájlból nem.
