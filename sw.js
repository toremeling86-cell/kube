/* Kube – service worker, versjon 01c5fc1af438 */
const BASE = "/kube/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '01c5fc1af438';
const FILES = ["/kube/index.html","/kube/manifest.webmanifest","/kube/icons/icon-192.png","/kube/icons/maskable-192.png","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/assets/AboutSheet-Dp3jZBUB.js","/kube/assets/actions-B_E9SUWN.js","/kube/assets/bandRoom-CRTB21wN.js","/kube/assets/bests-DqOn7STQ.js","/kube/assets/board-B9NROEte.js","/kube/assets/cheat-D9yFaCLB.css","/kube/assets/clouds-C5OtG5hg.webp","/kube/assets/cockpit-29RA0TnQ.css","/kube/assets/cockpit-CRCMgvWE.js","/kube/assets/contract-DwJsU_9h.js","/kube/assets/controls-DY8IjTa0.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/download-CmO0QBqH.js","/kube/assets/duel-CuuhWITX.css","/kube/assets/DuelLayers-DFtYQkfj.js","/kube/assets/earth-BWXdUvPT.js","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earthDownload-ilkzRX1d.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-DVN_yMpI.js","/kube/assets/environment-CQvEdt1d.js","/kube/assets/facelets-CtRHj3-H.js","/kube/assets/FailedBody-Bar-1neU.js","/kube/assets/Farewell-CW3EPdmD.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/features-D4dUVg3H.js","/kube/assets/FeedbackSheet-LLRqeitW.js","/kube/assets/follow-CS8ml1Uv.js","/kube/assets/forest-D68Bxaqq.js","/kube/assets/format-BwzBa2sR.js","/kube/assets/frame-BVWJ_ivi.js","/kube/assets/frameTime-Bue7cUC3.js","/kube/assets/gps-CdJJ24lq.css","/kube/assets/GpsScreen-DtP78DDB.css","/kube/assets/GpsScreen-trmYUjPF.js","/kube/assets/GuideCheck-CXKXgck4.js","/kube/assets/helpShowsEdit-BWxMZPzB.js","/kube/assets/identity-C-wlmO54.js","/kube/assets/index-CALrhWDM.js","/kube/assets/index-CzFWaNeO.css","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/JoinScreen-Czd9W6Rw.js","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-BMdKzqYR.js","/kube/assets/KTX2Loader-ByiqbxeH.js","/kube/assets/lang-DyXZ4AgC.js","/kube/assets/lantern-Cfh_ZLbE.js","/kube/assets/lazyDebug-lON6wBo5.js","/kube/assets/leave-0X0pPLaF.js","/kube/assets/legacyLooks-Bc8aDpWg.js","/kube/assets/listen-pyZw7ec5.js","/kube/assets/listName-CrvBFvSE.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-DB7qhO58.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BFuxYKXJ.js","/kube/assets/messages.nb-BMDNYnGy.js","/kube/assets/migrations-CqLXANnM.js","/kube/assets/MovePad-q7KtqyIy.css","/kube/assets/MovePad-V__t5W1o.js","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/moveText-BJI-1Pr_.js","/kube/assets/MyReplay-T2GZq5Xc.js","/kube/assets/name-DwzOVzEQ.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-fKNgDhZU.js","/kube/assets/orientation-B-U0aCyU.js","/kube/assets/paint-BNG_p_Kc.js","/kube/assets/pending-CWT1UhMy.js","/kube/assets/place-BwP5FIXz.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-C3jIFBD1.js","/kube/assets/PlayHelpRow-CYeBgqWE.js","/kube/assets/playPlan-CapbV7Bf.js","/kube/assets/precompile-DPZwKZPA.js","/kube/assets/prefs-DjBNJ4rd.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-DAlcpVJa.css","/kube/assets/ranked-n6Kr6HCS.js","/kube/assets/rankedFlow-CLH2G3_8.js","/kube/assets/RankedScreen-EllHf2Gq.js","/kube/assets/rankedSession-YB_sYw8Z.js","/kube/assets/rankedTwo-CIvvFsEU.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-Ci7ReTiY.js","/kube/assets/Recipe-DsZ0QGm8.js","/kube/assets/recognize-CmBWoua2.js","/kube/assets/replay-ChvWIbxr.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-P6fIxFcG.js","/kube/assets/replays-rLLxHyMR.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-A-4XaVor.js","/kube/assets/roundMachine-BnDd3vHg.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/RoundScreen-B-z4gbPm.js","/kube/assets/RoundScreen-MJYmJz-x.css","/kube/assets/roundView-B6Xae_ZJ.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-D1EqYLSe.js","/kube/assets/Say-BjN2LVpN.js","/kube/assets/scan-CCvwulkd.js","/kube/assets/ScanExperience-Vvy0-Ube.js","/kube/assets/ScanScreen-BrlWb9Dv.js","/kube/assets/ScanScreen-Db4HH_G0.css","/kube/assets/scene-C94Pq1yV.js","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/scrambler-DdsVWhfW.js","/kube/assets/scrambler.worker-BdiG_Bnn.js","/kube/assets/scrambles-ZaTfaPaa.js","/kube/assets/ScrambleSheet-D3e3zTtM.js","/kube/assets/ScramblesSheet-CjGjEk6m.js","/kube/assets/ScrambleSteps-6jyJVimS.css","/kube/assets/ScrambleSteps-CrNRS8m9.js","/kube/assets/ScrambleView-Dqs-piLZ.js","/kube/assets/sea-CiXG2hjt.webp","/kube/assets/SettingsSheet-DhzyCd7b.js","/kube/assets/shareCard-HH23WagB.js","/kube/assets/ShareSheet-CgKPYY-S.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/Sheets-5gQd3AXi.js","/kube/assets/shell-CJWZtMIw.js","/kube/assets/sky-DH0IOF_4.js","/kube/assets/SkyRecords-CXmR6mK2.css","/kube/assets/SkyRecords-VMglvoXX.js","/kube/assets/slices-DZrzc4lX.js","/kube/assets/SmartCubeMount-Bm7MZX3i.js","/kube/assets/SmartCubeMount-DNSu9C-J.css","/kube/assets/SmartOffer-Bg5MZJkP.css","/kube/assets/SmartOffer-BTHnoTJ7.js","/kube/assets/snapshot-D0WjzrFE.js","/kube/assets/SolveSheet-7Y3-TMeO.js","/kube/assets/soundKit-03-sSh2j.js","/kube/assets/soundProfiles-P1M56CQL.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stein-DkrSbdtf.js","/kube/assets/stopt-bcQ4C2wz.js","/kube/assets/store-Cx-wcZ7w.js","/kube/assets/studioRig-D3o7HlsV.js","/kube/assets/t-C7zqlxne.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-us76TUyH.js","/kube/assets/text-BCK7wiZu.js","/kube/assets/text-QuN_jGkX.js","/kube/assets/three-DU1byTKr.js","/kube/assets/tokens-CVRN3UQW.js","/kube/assets/version-CHotYVrF.js","/kube/assets/viewControl-DvtQ_9Co.js","/kube/assets/WatchLayer-Bl-N4VTD.js","/kube/assets/WatchLayer-D-2zwwoR.css","/kube/assets/wipeFlow-Dq9_UFvZ.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/World-B8FAlUoX.js","/kube/assets/World-zOsguwo0.css","/kube/assets/worldHint-_vQIgNxi.js","/kube/assets/WorldLeagues-C0wej4nd.css","/kube/assets/WorldLeagues-DcUbSmy7.js","/kube/assets/WorldLink-699SEK8Z.js","/kube/assets/worldModel-HamwH_tD.js","/kube/assets/worldNav-SFr7zpeX.js","/kube/assets/WorldWatch-BS3rmlwt.js","/kube/icons/monochrome-432.png","/kube/leaderboard-rules.html","/kube/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/privacy.html"];
const ENTRY = "/kube/assets/index-CALrhWDM.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube/assets/AboutSheet-Dp3jZBUB.js","/kube/assets/DuelLayers-DFtYQkfj.js","/kube/assets/FailedBody-Bar-1neU.js","/kube/assets/Farewell-CW3EPdmD.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/FeedbackSheet-LLRqeitW.js","/kube/assets/GpsScreen-DtP78DDB.css","/kube/assets/GpsScreen-trmYUjPF.js","/kube/assets/GuideCheck-CXKXgck4.js","/kube/assets/JoinScreen-Czd9W6Rw.js","/kube/assets/KTX2Loader-ByiqbxeH.js","/kube/assets/MovePad-V__t5W1o.js","/kube/assets/MovePad-q7KtqyIy.css","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/MyReplay-T2GZq5Xc.js","/kube/assets/PlayHelpRow-CYeBgqWE.js","/kube/assets/RankedScreen-EllHf2Gq.js","/kube/assets/Recipe-DsZ0QGm8.js","/kube/assets/RoundScreen-B-z4gbPm.js","/kube/assets/RoundScreen-MJYmJz-x.css","/kube/assets/Say-BjN2LVpN.js","/kube/assets/ScanExperience-Vvy0-Ube.js","/kube/assets/ScanScreen-BrlWb9Dv.js","/kube/assets/ScanScreen-Db4HH_G0.css","/kube/assets/ScrambleSheet-D3e3zTtM.js","/kube/assets/ScrambleSteps-6jyJVimS.css","/kube/assets/ScrambleSteps-CrNRS8m9.js","/kube/assets/ScrambleView-Dqs-piLZ.js","/kube/assets/ScramblesSheet-CjGjEk6m.js","/kube/assets/SettingsSheet-DhzyCd7b.js","/kube/assets/ShareSheet-CgKPYY-S.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/Sheets-5gQd3AXi.js","/kube/assets/SkyRecords-CXmR6mK2.css","/kube/assets/SkyRecords-VMglvoXX.js","/kube/assets/SmartCubeMount-Bm7MZX3i.js","/kube/assets/SmartCubeMount-DNSu9C-J.css","/kube/assets/SmartOffer-BTHnoTJ7.js","/kube/assets/SmartOffer-Bg5MZJkP.css","/kube/assets/SolveSheet-7Y3-TMeO.js","/kube/assets/WatchLayer-Bl-N4VTD.js","/kube/assets/WatchLayer-D-2zwwoR.css","/kube/assets/World-B8FAlUoX.js","/kube/assets/World-zOsguwo0.css","/kube/assets/WorldLeagues-C0wej4nd.css","/kube/assets/WorldLeagues-DcUbSmy7.js","/kube/assets/WorldLink-699SEK8Z.js","/kube/assets/WorldWatch-BS3rmlwt.js","/kube/assets/actions-B_E9SUWN.js","/kube/assets/bandRoom-CRTB21wN.js","/kube/assets/bests-DqOn7STQ.js","/kube/assets/board-B9NROEte.js","/kube/assets/cheat-D9yFaCLB.css","/kube/assets/clouds-C5OtG5hg.webp","/kube/assets/cockpit-29RA0TnQ.css","/kube/assets/cockpit-CRCMgvWE.js","/kube/assets/contract-DwJsU_9h.js","/kube/assets/controls-DY8IjTa0.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/download-CmO0QBqH.js","/kube/assets/duel-CuuhWITX.css","/kube/assets/earth-BWXdUvPT.js","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earthDownload-ilkzRX1d.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-DVN_yMpI.js","/kube/assets/environment-CQvEdt1d.js","/kube/assets/facelets-CtRHj3-H.js","/kube/assets/features-D4dUVg3H.js","/kube/assets/follow-CS8ml1Uv.js","/kube/assets/forest-D68Bxaqq.js","/kube/assets/format-BwzBa2sR.js","/kube/assets/frame-BVWJ_ivi.js","/kube/assets/frameTime-Bue7cUC3.js","/kube/assets/gps-CdJJ24lq.css","/kube/assets/helpShowsEdit-BWxMZPzB.js","/kube/assets/identity-C-wlmO54.js","/kube/assets/index-CALrhWDM.js","/kube/assets/index-CzFWaNeO.css","/kube/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-BMdKzqYR.js","/kube/assets/lang-DyXZ4AgC.js","/kube/assets/lantern-Cfh_ZLbE.js","/kube/assets/lazyDebug-lON6wBo5.js","/kube/assets/leave-0X0pPLaF.js","/kube/assets/legacyLooks-Bc8aDpWg.js","/kube/assets/listName-CrvBFvSE.js","/kube/assets/listen-pyZw7ec5.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-DB7qhO58.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BFuxYKXJ.js","/kube/assets/messages.nb-BMDNYnGy.js","/kube/assets/migrations-CqLXANnM.js","/kube/assets/moveText-BJI-1Pr_.js","/kube/assets/name-DwzOVzEQ.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-fKNgDhZU.js","/kube/assets/orientation-B-U0aCyU.js","/kube/assets/paint-BNG_p_Kc.js","/kube/assets/pending-CWT1UhMy.js","/kube/assets/place-BwP5FIXz.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-C3jIFBD1.js","/kube/assets/playPlan-CapbV7Bf.js","/kube/assets/precompile-DPZwKZPA.js","/kube/assets/prefs-DjBNJ4rd.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-DAlcpVJa.css","/kube/assets/ranked-n6Kr6HCS.js","/kube/assets/rankedFlow-CLH2G3_8.js","/kube/assets/rankedSession-YB_sYw8Z.js","/kube/assets/rankedTwo-CIvvFsEU.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-Ci7ReTiY.js","/kube/assets/recognize-CmBWoua2.js","/kube/assets/replay-ChvWIbxr.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-P6fIxFcG.js","/kube/assets/replays-rLLxHyMR.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-A-4XaVor.js","/kube/assets/roundMachine-BnDd3vHg.js","/kube/assets/roundView-B6Xae_ZJ.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-D1EqYLSe.js","/kube/assets/scan-CCvwulkd.js","/kube/assets/scene-C94Pq1yV.js","/kube/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube/assets/scrambler-DdsVWhfW.js","/kube/assets/scrambler.worker-BdiG_Bnn.js","/kube/assets/scrambles-ZaTfaPaa.js","/kube/assets/sea-CiXG2hjt.webp","/kube/assets/shareCard-HH23WagB.js","/kube/assets/shell-CJWZtMIw.js","/kube/assets/sky-DH0IOF_4.js","/kube/assets/slices-DZrzc4lX.js","/kube/assets/snapshot-D0WjzrFE.js","/kube/assets/soundKit-03-sSh2j.js","/kube/assets/soundProfiles-P1M56CQL.js","/kube/assets/stein-DkrSbdtf.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stopt-bcQ4C2wz.js","/kube/assets/store-Cx-wcZ7w.js","/kube/assets/studioRig-D3o7HlsV.js","/kube/assets/t-C7zqlxne.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-us76TUyH.js","/kube/assets/text-BCK7wiZu.js","/kube/assets/text-QuN_jGkX.js","/kube/assets/three-DU1byTKr.js","/kube/assets/tokens-CVRN3UQW.js","/kube/assets/version-CHotYVrF.js","/kube/assets/viewControl-DvtQ_9Co.js","/kube/assets/wipeFlow-Dq9_UFvZ.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/worldHint-_vQIgNxi.js","/kube/assets/worldModel-HamwH_tD.js","/kube/assets/worldNav-SFr7zpeX.js","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/icons/favicon-64.png","/kube/icons/icon-1024.png","/kube/icons/icon-192.png","/kube/icons/icon-512.png","/kube/icons/maskable-192.png","/kube/icons/maskable-512.png","/kube/icons/monochrome-432.png","/kube/index.html","/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/manifest.webmanifest","/kube/privacy.html","/kube/screenshots/bred.jpg","/kube/screenshots/telefon.jpg","/kube/splash/splash-1125x2436.png","/kube/splash/splash-1170x2532.png","/kube/splash/splash-1179x2556.png","/kube/splash/splash-1206x2622.png","/kube/splash/splash-1284x2778.png","/kube/splash/splash-1290x2796.png","/kube/splash/splash-1320x2868.png","/kube/splash/splash-750x1334.png","/kube/splash/splash-828x1792.png"]);
// Filene med innholdet i navnet.
const ASSETS = BASE + 'assets/';
// Bildene til stedene som lastes ned (jorda, sted-jorda.md 2.4): et eget, varig lager. Navnet begynner ikke med PREFIX («kube:»), ellers sletter activate det ved hver oppdatering, og 10 MB måtte lastes ned på nytt.
// Appen rydder gamle versjoner selv (src/engine/world/placeCache.ts) og sletter lageret i «Delete all data».
const PLACES_CACHE = 'kube-steder:' + BASE;
const PLACES_DIR = BASE + 'steder/';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // Lagrene fra tidligere versjoner. Bare lagrene til denne appen (PREFIX): andre apper på samme domene har sine egne.
      const older = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
      const previous = async (url) => {
        for (const name of older) {
          const hit = await caches.match(url, { cacheName: name });
          if (hit) return hit;
        }
        return null;
      };
      const responses = await Promise.all(
        FILES.map(async (url) => {
          const hashed = url.startsWith(ASSETS);
          const kept = hashed ? await previous(url) : null;
          if (kept) return [url, kept];
          const res = await fetch(hashed ? new Request(url) : new Request(url, { cache: 'reload' }));
          if (!res.ok) throw new Error('Mangler ' + url + ' (' + res.status + ')');
          return [url, res];
        }),
      );
      const index = responses.find(([url]) => url === BASE + 'index.html');
      // Svarer serveren eller et mellomlager med en eldre side, avbrytes installasjonen og den gamle versjonen blir stående.
      if (index && ENTRY && !(await index[1].clone().text()).includes(ENTRY.slice(BASE.length))) throw new Error('Utdatert index.html');
      const cache = await caches.open(CACHE);
      await Promise.all(responses.map(([url, res]) => cache.put(url, res)));
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Så lenge den nye versjonen venter før den ser om siden som ba den ta over, fortsatt finnes (ms). Nettleseren tar selv over når siden er lukket: 23-96 ms i 150 runder på en rask PC (25.11.2026, Chromium 151).
// Ventingen må være lengre enn det, og en treg telefon er ikke målt, så 500 (Wing 25.11.2026). 150, 250 og 500 ms ga alle 0 blanke sider av 50, mot 28 av 50 uten ventingen.
const SKIP_WAIT_MS = 500;

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    const from = event.source && event.source.id;
    // Kan ikke nettleseren si om siden finnes (clients.get mangler, avvises eller svarer ikke), tar den nye versjonen over som før: «Update» skal aldri bli død.
    if (typeof self.clients.get !== 'function') return void self.skipWaiting();
    event.waitUntil(
      new Promise((resolve) => setTimeout(resolve, SKIP_WAIT_MS))
        .then(() => !from || Promise.race([self.clients.get(from), new Promise((resolve) => setTimeout(resolve, 1000, true))]))
        .catch(() => true)
        .then((alive) => void (alive && self.skipWaiting())),
    );
  }
  // Siden spør hvilken startfil denne versjonen har: er det den siden alt kjører, tar den over med en gang, uten omlasting (main.tsx).
  if (event.data === 'entry' && event.ports && event.ports[0]) event.ports[0].postMessage(ENTRY);
});

// Fra lageret først, ellers fra nettet. Det som hentes, lagres under key til neste gang, også uten nett.
function cachedOrFetched(key, req) {
  return caches.match(key, { cacheName: CACHE }).then(
    (hit) =>
      hit ||
      fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(key, copy));
        }
        return res;
      }),
  );
}

// Bildene til stedene: fra lageret først, ellers fra nettet og så lagret til neste gang, også uten nett. Feiler nettet første gang, feiler henting (appen viser meldingen).
function placeFetched(req) {
  return caches.open(PLACES_CACHE).then((cache) =>
    cache.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.status === 200 && res.type !== 'opaque') cache.put(req, res.clone());
          return res;
        }),
    ),
  );
}

// Siden en adresse viser til, også uten «.html», slik vertene serverer den (/personvern gir personvern.html).
function pageFor(path) {
  if (PAGES.includes(path)) return path;
  if (PAGES.includes(path + '.html')) return path + '.html';
  return null;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === 'navigate') {
    // En side i bygget, for eksempel personvern.html eller lisenser.txt, vises som seg selv.
    const page = pageFor(url.pathname);
    if (page) {
      event.respondWith(cachedOrFetched(page, req));
      return;
    }
    // Alle andre sidebesøk er appen: den lagrede index.html med en gang, uten å vente på nettet. Første gang, uten noe lagret, fra nettet.
    event.respondWith(caches.match(BASE + 'index.html', { cacheName: CACHE }).then((hit) => hit || fetch(req)));
    return;
  }
  if (url.pathname.startsWith(PLACES_DIR)) {
    event.respondWith(placeFetched(req));
    return;
  }
  // Bare filene i bygget, uten «?», svares fra lageret og lagres. Alt annet går til nettet som om service workeren ikke var der.
  if (url.search || !KNOWN.has(url.pathname)) return;
  event.respondWith(cachedOrFetched(req, req));
});
