# Qaraqalpaqsha Oyin

Qaraqalpaq tilindegi jeti strategiyalıq oyınǵa arnalǵan offline-first platforma. Web nusqası hám Android APK bir kod bazasınan jıynaladı.

## Oyınlar
1. Shaxmat
2. Shashka (8×8, dáme menen)
3. Go
4. Nard
5. Reversi
6. Domino
7. Teńiz urısı

## Texnologiya
- Vite + JavaScript.
- chess.js — shaxmat qaǵıydaları.
- Capacitor 7 — Android qabı.
- Service Worker — offline asset cache.
- Web manifest — PWA ornatiw.
- localStorage — statistika saqlaw.

## Lokal iske túsiriw
```sh
npm install
npm run dev
```

## Web build hám test
```sh
npm test
npm run build
```

## Android APK
```sh
npm install
npm test
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

GitHub Actions Android debug APK artefaktın jıynaydı. APK Actions run ishindegi Artifacts bóliminde boladı.

## Áhmiyetli
Bul jobalıq nusqa. AI kúshi hám hár oyın qaǵıydalarınıń tolıq testten ótiwi talap etiledi. Online multiplayer házir qosılmaǵan. Go esaplawı házir rásmiy turnir esaplawı emes. Nard moduli tolıq Backgammon qaǵıydalarına sáykeslestiriliwi kerek. Shashka hám domino qaǵıydaları da regressiya testleri menen tekseriledi.
