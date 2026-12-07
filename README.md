# Qaraqalpaqsha Oyin

Qaraqalpaq tilindegi offline strategiyalıq oyınlar platforması. Maqset — jeti oyındı bir Android APK ishinde birlestiriw.

## Oyınlar
1. Shaxmat — chess.js qaǵıydalar engine'i.
2. Shashka — 8×8, májbúriy alıw hám dáme.
3. Go — 9×9, 13×13, 19×19 taxta.
4. Nard — zar hám tas júrgiziw.
5. Reversi — taslardı qamap awdarıw.
6. Domino — double-six tasları.
7. Teńiz urısı — jasırın flot hám izlew.

## Texnologiya
- Vite + HTML/CSS/JavaScript.
- Capacitor Android qabı.
- Offline cache hám telefonda saqlanatugın statistika.
- GitHub Actions APK build artefaktın jaratadı.

## Build
```sh
npm install
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

APK: GitHub → Actions → Build Android APK → Artifacts.

## Aǵımdaǵı sheklewler
Bul — birinshi implementaciya, sonlıqtan hár oyın qaǵıydaları, AI kúshi, mobil UX hám edge-case testleri bólek tekseriliwi kerek. Online multiplayer házir joq. Go esaplawı házir tek tas sanın kórsetedi, rásmiy territory scoring emes. Nard modulı da tolıq turnir qaǵıydaları menen tekseriliwi kerek.
