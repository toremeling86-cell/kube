/* Kube – service worker, versjon 456ea9633dca */
const BASE = "/kube/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '456ea9633dca';
const FILES = ["/kube/index.html","/kube/manifest.webmanifest","/kube/icons/icon-192.png","/kube/icons/maskable-192.png","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/assets/AboutSheet-jOnlVuj-.js","/kube/assets/actions-DGGRgSWr.js","/kube/assets/backup-DmMOWeDJ.js","/kube/assets/bandRoom-B6ZVkH4t.js","/kube/assets/bests-CqqJA9T7.js","/kube/assets/board-BOqhJNs0.js","/kube/assets/challenge-C7NsFGAy.js","/kube/assets/cheat-CCJtiRxL.css","/kube/assets/ChunkBoundary-bgRN4ktz.js","/kube/assets/clouds-QR6qh6j-.webp","/kube/assets/cockpit-CrmIAjWZ.js","/kube/assets/cockpit-Do7uNrrw.css","/kube/assets/contract-CPyBdS3W.js","/kube/assets/controls-fs9l9ile.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/CubesScreen-6u5ab7nb.css","/kube/assets/CubesScreen-z-UL7ahO.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/dom-2FXj3HYi.js","/kube/assets/download-CtERMznk.js","/kube/assets/duel-BNcLNMiq.css","/kube/assets/duel-CY_OHoYl.js","/kube/assets/DuelLayers-G_suQm1g.js","/kube/assets/earth-BLNDWNox.js","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earthDownload-D59cnc_N.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-D4TQhMEN.js","/kube/assets/environment-0AKSZJ6Q.js","/kube/assets/facelets-CYJmnL7U.js","/kube/assets/facelets2-B5-L2laf.js","/kube/assets/FailedBody-BaksL1Ef.js","/kube/assets/failMailto-AQqRDq-R.js","/kube/assets/Farewell-Djhde4Gd.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/features-D4dUVg3H.js","/kube/assets/FeedbackSheet-DZBKYsGG.js","/kube/assets/forest-d9PqNKD-.js","/kube/assets/frameTime-DZpxBfjO.js","/kube/assets/gps-CcFEHWeB.css","/kube/assets/gps-DabP-MGC.js","/kube/assets/GpsScreen-Bu9OyuAm.css","/kube/assets/GpsScreen-Cddgt_xb.js","/kube/assets/GuideCheck-kxzT113m.js","/kube/assets/helpShowsEdit-CHtfGP5H.js","/kube/assets/homePose-CmsBxHkN.js","/kube/assets/identity-B8QrPm73.js","/kube/assets/idle-Urq_uY1z.js","/kube/assets/index-BB-KrBmY.css","/kube/assets/index-Zb9KJhEo.js","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/JoinScreen-BhMIMwS5.js","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-C0WUKiCO.js","/kube/assets/klipp-DZ0_18mP.js","/kube/assets/KTX2Loader-BCjs1eJo.js","/kube/assets/lang-BD8RgAdS.js","/kube/assets/lantern-DAMUIIf4.js","/kube/assets/layerGhost-D_YE1sUY.js","/kube/assets/lazyDebug-Cj6Blyf2.js","/kube/assets/learn-CFUvxL3Q.js","/kube/assets/leave-DdUGyyjC.js","/kube/assets/legacyLooks-CFXOthHv.js","/kube/assets/listen-eRfkYB5a.js","/kube/assets/listName-DkeEyGQ9.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-KhS5ZPVJ.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BiK1jvZ8.js","/kube/assets/messages-m3Vfi-MJ.js","/kube/assets/messages.nb-BNZidl_s.js","/kube/assets/migrations-Qg347x8W.js","/kube/assets/modeTransition-BJMOx1JU.js","/kube/assets/moveDir-C0Ei3OQ2.js","/kube/assets/MovePad-BAuA56Ya.css","/kube/assets/MovePad-DTNoIgJ3.js","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/moveText-CaCRAv4G.js","/kube/assets/MyReplay-ees2KCSl.js","/kube/assets/name-DEF0HrWG.js","/kube/assets/nav-DYoiM6D3.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-FPx_3zs1.js","/kube/assets/orientation-BiAhh8qT.js","/kube/assets/paint-Ceyaip4g.js","/kube/assets/pending-DVtarALm.js","/kube/assets/phoneBackup-CK94YoOx.js","/kube/assets/place-DY_pa9fe.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-BPwsiHjr.js","/kube/assets/PlayHelpRow-C0jsf06o.js","/kube/assets/playPlan-DorRlYMJ.js","/kube/assets/precompile-4D_-pxn_.js","/kube/assets/prefs-CNxIwf7x.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-aK6PD3iH.css","/kube/assets/ranked-C1NEpcUP.js","/kube/assets/rankedFlow-0ybOZvT0.js","/kube/assets/RankedScreen-qp_wQ9Q-.js","/kube/assets/rankedSession-D42t0MIN.js","/kube/assets/rankedTwo-wMZCwyTp.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-o02MrT0a.js","/kube/assets/Recipe-CPj0Go_z.js","/kube/assets/recognize-CauL4TYw.js","/kube/assets/reload-C-AlV5SZ.js","/kube/assets/replay-qsa6ucFi.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-Kyws5OLp.js","/kube/assets/replays-DXGNEFfw.js","/kube/assets/reveal-D8IOLfNi.js","/kube/assets/revealState-CUNmx4nV.js","/kube/assets/rewards-Cw9-zRM6.js","/kube/assets/rewardsData-A6vNDURy.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-OwBEj0M3.js","/kube/assets/roundMachine-Bo9eek6I.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/RoundScreen-C_u3wkk_.css","/kube/assets/RoundScreen-DZyaZobv.js","/kube/assets/roundView-BFeeRIlI.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-ORYavFMz.js","/kube/assets/saved-Bs529oWY.js","/kube/assets/Say-KU-p4k0r.js","/kube/assets/ScanExperience-DeHe3Nxw.js","/kube/assets/scanHost-9vhr5cs2.js","/kube/assets/ScanScreen-B_keHskG.css","/kube/assets/ScanScreen-DHHj5BYo.js","/kube/assets/scene-CxEAdGg7.js","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/scrambler-DJByEL1H.js","/kube/assets/scrambler.worker-BNjCPu-8.js","/kube/assets/ScrambleSheet-jCl-Lp1T.js","/kube/assets/ScramblesSheet-v6dyP8Im.js","/kube/assets/ScrambleSteps-DE7T3h9g.js","/kube/assets/ScrambleSteps-DLe-v5hq.css","/kube/assets/ScrambleView-B_-kbAuv.js","/kube/assets/sea-KcSBlHem.webp","/kube/assets/SettingsSheet-DuZpIGaf.js","/kube/assets/shareCard-BkIvE5vt.js","/kube/assets/ShareSheet-Cc65esFk.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/SheetHost-CFfFI3sV.js","/kube/assets/Sheets-DIV7G6LQ.js","/kube/assets/shell-B7K56IN6.js","/kube/assets/size2-3TPVgg-9.js","/kube/assets/sky-B7OsdqRY.js","/kube/assets/SkyRecords-B0Q8ffYu.css","/kube/assets/SkyRecords-BoJR-ANl.js","/kube/assets/slices-BmaEEM2j.js","/kube/assets/SmartCubeMount-BoZn9hK9.js","/kube/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube/assets/smartLinked-B92guKoB.js","/kube/assets/SmartOffer-LTMMkhw5.js","/kube/assets/SmartOffer-_wKVaoWi.css","/kube/assets/smartReady-RntSXVxu.js","/kube/assets/snapshot-mLBHeilP.js","/kube/assets/solves-BdrLfcGR.js","/kube/assets/SolveSheet-CXKwOJo3.js","/kube/assets/soundClipsPlayer-DYrN23SQ.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stein-Ck4QWtFI.js","/kube/assets/stopt-Bx6ng5aX.js","/kube/assets/store-BCkHr4mA.js","/kube/assets/store-CPzROFXq.js","/kube/assets/store-DoP-5_BL.js","/kube/assets/studioRig-DSd5em_8.js","/kube/assets/t-2AtTvfdb.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-h8bL-JIo.js","/kube/assets/text-B4L2Ol38.js","/kube/assets/text-Dp2YjE9T.js","/kube/assets/text-DpIhG_7X.js","/kube/assets/three-D-43MJy7.js","/kube/assets/Toasts-CFzILRSl.js","/kube/assets/Toasts-D1eQzDwi.css","/kube/assets/tokens-CgVohT2h.js","/kube/assets/viewControl-DdAg0cFj.js","/kube/assets/WatchLayer-CZ9Qi600.js","/kube/assets/WatchLayer-Dca0_Gxg.css","/kube/assets/wipeFlow-Da4IBXfu.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/World-BbrerLq9.js","/kube/assets/World-qWuyQixY.css","/kube/assets/WorldLeagues-Cakuxjie.css","/kube/assets/WorldLeagues-CIox9NM7.js","/kube/assets/WorldLink-BkANOKVD.js","/kube/assets/worldModel-C5fxLcHO.js","/kube/assets/worldNav-Df8Fq8rr.js","/kube/assets/WorldWatch-BDfjAFBF.js","/kube/icons/monochrome-432.png","/kube/leaderboard-rules.html","/kube/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/privacy.html","/kube/terms.html"];
const ENTRY = "/kube/assets/index-Zb9KJhEo.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube/assets/AboutSheet-jOnlVuj-.js","/kube/assets/ChunkBoundary-bgRN4ktz.js","/kube/assets/CubesScreen-6u5ab7nb.css","/kube/assets/CubesScreen-z-UL7ahO.js","/kube/assets/DuelLayers-G_suQm1g.js","/kube/assets/FailedBody-BaksL1Ef.js","/kube/assets/Farewell-Djhde4Gd.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/FeedbackSheet-DZBKYsGG.js","/kube/assets/GpsScreen-Bu9OyuAm.css","/kube/assets/GpsScreen-Cddgt_xb.js","/kube/assets/GuideCheck-kxzT113m.js","/kube/assets/JoinScreen-BhMIMwS5.js","/kube/assets/KTX2Loader-BCjs1eJo.js","/kube/assets/MovePad-BAuA56Ya.css","/kube/assets/MovePad-DTNoIgJ3.js","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/MyReplay-ees2KCSl.js","/kube/assets/PlayHelpRow-C0jsf06o.js","/kube/assets/RankedScreen-qp_wQ9Q-.js","/kube/assets/Recipe-CPj0Go_z.js","/kube/assets/RoundScreen-C_u3wkk_.css","/kube/assets/RoundScreen-DZyaZobv.js","/kube/assets/Say-KU-p4k0r.js","/kube/assets/ScanExperience-DeHe3Nxw.js","/kube/assets/ScanScreen-B_keHskG.css","/kube/assets/ScanScreen-DHHj5BYo.js","/kube/assets/ScrambleSheet-jCl-Lp1T.js","/kube/assets/ScrambleSteps-DE7T3h9g.js","/kube/assets/ScrambleSteps-DLe-v5hq.css","/kube/assets/ScrambleView-B_-kbAuv.js","/kube/assets/ScramblesSheet-v6dyP8Im.js","/kube/assets/SettingsSheet-DuZpIGaf.js","/kube/assets/ShareSheet-Cc65esFk.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/SheetHost-CFfFI3sV.js","/kube/assets/Sheets-DIV7G6LQ.js","/kube/assets/SkyRecords-B0Q8ffYu.css","/kube/assets/SkyRecords-BoJR-ANl.js","/kube/assets/SmartCubeMount-BoZn9hK9.js","/kube/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube/assets/SmartOffer-LTMMkhw5.js","/kube/assets/SmartOffer-_wKVaoWi.css","/kube/assets/SolveSheet-CXKwOJo3.js","/kube/assets/Toasts-CFzILRSl.js","/kube/assets/Toasts-D1eQzDwi.css","/kube/assets/WatchLayer-CZ9Qi600.js","/kube/assets/WatchLayer-Dca0_Gxg.css","/kube/assets/World-BbrerLq9.js","/kube/assets/World-qWuyQixY.css","/kube/assets/WorldLeagues-CIox9NM7.js","/kube/assets/WorldLeagues-Cakuxjie.css","/kube/assets/WorldLink-BkANOKVD.js","/kube/assets/WorldWatch-BDfjAFBF.js","/kube/assets/actions-DGGRgSWr.js","/kube/assets/backup-DmMOWeDJ.js","/kube/assets/bandRoom-B6ZVkH4t.js","/kube/assets/bests-CqqJA9T7.js","/kube/assets/board-BOqhJNs0.js","/kube/assets/challenge-C7NsFGAy.js","/kube/assets/cheat-CCJtiRxL.css","/kube/assets/clouds-QR6qh6j-.webp","/kube/assets/cockpit-CrmIAjWZ.js","/kube/assets/cockpit-Do7uNrrw.css","/kube/assets/contract-CPyBdS3W.js","/kube/assets/controls-fs9l9ile.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/dom-2FXj3HYi.js","/kube/assets/download-CtERMznk.js","/kube/assets/duel-BNcLNMiq.css","/kube/assets/duel-CY_OHoYl.js","/kube/assets/earth-BLNDWNox.js","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earthDownload-D59cnc_N.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-D4TQhMEN.js","/kube/assets/environment-0AKSZJ6Q.js","/kube/assets/facelets-CYJmnL7U.js","/kube/assets/facelets2-B5-L2laf.js","/kube/assets/failMailto-AQqRDq-R.js","/kube/assets/features-D4dUVg3H.js","/kube/assets/forest-d9PqNKD-.js","/kube/assets/frameTime-DZpxBfjO.js","/kube/assets/gps-CcFEHWeB.css","/kube/assets/gps-DabP-MGC.js","/kube/assets/helpShowsEdit-CHtfGP5H.js","/kube/assets/homePose-CmsBxHkN.js","/kube/assets/identity-B8QrPm73.js","/kube/assets/idle-Urq_uY1z.js","/kube/assets/index-BB-KrBmY.css","/kube/assets/index-Zb9KJhEo.js","/kube/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-C0WUKiCO.js","/kube/assets/klipp-DZ0_18mP.js","/kube/assets/kubelyd-CEjb4k5i.wav","/kube/assets/lang-BD8RgAdS.js","/kube/assets/lantern-DAMUIIf4.js","/kube/assets/layerGhost-D_YE1sUY.js","/kube/assets/lazyDebug-Cj6Blyf2.js","/kube/assets/learn-CFUvxL3Q.js","/kube/assets/leave-DdUGyyjC.js","/kube/assets/legacyLooks-CFXOthHv.js","/kube/assets/listName-DkeEyGQ9.js","/kube/assets/listen-eRfkYB5a.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-KhS5ZPVJ.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BiK1jvZ8.js","/kube/assets/messages-m3Vfi-MJ.js","/kube/assets/messages.nb-BNZidl_s.js","/kube/assets/migrations-Qg347x8W.js","/kube/assets/modeTransition-BJMOx1JU.js","/kube/assets/moveDir-C0Ei3OQ2.js","/kube/assets/moveText-CaCRAv4G.js","/kube/assets/name-DEF0HrWG.js","/kube/assets/nav-DYoiM6D3.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-FPx_3zs1.js","/kube/assets/orientation-BiAhh8qT.js","/kube/assets/paint-Ceyaip4g.js","/kube/assets/pending-DVtarALm.js","/kube/assets/phoneBackup-CK94YoOx.js","/kube/assets/place-DY_pa9fe.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-BPwsiHjr.js","/kube/assets/playPlan-DorRlYMJ.js","/kube/assets/precompile-4D_-pxn_.js","/kube/assets/prefs-CNxIwf7x.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-C1NEpcUP.js","/kube/assets/ranked-aK6PD3iH.css","/kube/assets/rankedFlow-0ybOZvT0.js","/kube/assets/rankedSession-D42t0MIN.js","/kube/assets/rankedTwo-wMZCwyTp.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-o02MrT0a.js","/kube/assets/recognize-CauL4TYw.js","/kube/assets/reload-C-AlV5SZ.js","/kube/assets/replay-qsa6ucFi.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-Kyws5OLp.js","/kube/assets/replays-DXGNEFfw.js","/kube/assets/reveal-D8IOLfNi.js","/kube/assets/revealState-CUNmx4nV.js","/kube/assets/rewards-Cw9-zRM6.js","/kube/assets/rewardsData-A6vNDURy.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-OwBEj0M3.js","/kube/assets/roundMachine-Bo9eek6I.js","/kube/assets/roundView-BFeeRIlI.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-ORYavFMz.js","/kube/assets/saved-Bs529oWY.js","/kube/assets/scanHost-9vhr5cs2.js","/kube/assets/scene-CxEAdGg7.js","/kube/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube/assets/scrambler-DJByEL1H.js","/kube/assets/scrambler.worker-BNjCPu-8.js","/kube/assets/sea-KcSBlHem.webp","/kube/assets/shareCard-BkIvE5vt.js","/kube/assets/shell-B7K56IN6.js","/kube/assets/size2-3TPVgg-9.js","/kube/assets/sky-B7OsdqRY.js","/kube/assets/slices-BmaEEM2j.js","/kube/assets/smartLinked-B92guKoB.js","/kube/assets/smartReady-RntSXVxu.js","/kube/assets/snapshot-mLBHeilP.js","/kube/assets/solves-BdrLfcGR.js","/kube/assets/soundClipsPlayer-DYrN23SQ.js","/kube/assets/stein-Ck4QWtFI.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stopt-Bx6ng5aX.js","/kube/assets/store-BCkHr4mA.js","/kube/assets/store-CPzROFXq.js","/kube/assets/store-DoP-5_BL.js","/kube/assets/studioRig-DSd5em_8.js","/kube/assets/t-2AtTvfdb.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-h8bL-JIo.js","/kube/assets/text-B4L2Ol38.js","/kube/assets/text-Dp2YjE9T.js","/kube/assets/text-DpIhG_7X.js","/kube/assets/three-D-43MJy7.js","/kube/assets/tokens-CgVohT2h.js","/kube/assets/viewControl-DdAg0cFj.js","/kube/assets/wipeFlow-Da4IBXfu.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/worldModel-C5fxLcHO.js","/kube/assets/worldNav-Df8Fq8rr.js","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/icons/favicon-64.png","/kube/icons/icon-1024.png","/kube/icons/icon-192.png","/kube/icons/icon-512.png","/kube/icons/maskable-192.png","/kube/icons/maskable-512.png","/kube/icons/monochrome-432.png","/kube/index.html","/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/manifest.webmanifest","/kube/privacy.html","/kube/screenshots/bred.jpg","/kube/screenshots/telefon.jpg","/kube/splash/splash-1125x2436.png","/kube/splash/splash-1170x2532.png","/kube/splash/splash-1179x2556.png","/kube/splash/splash-1206x2622.png","/kube/splash/splash-1284x2778.png","/kube/splash/splash-1290x2796.png","/kube/splash/splash-1320x2868.png","/kube/splash/splash-750x1334.png","/kube/splash/splash-828x1792.png","/kube/terms.html"]);
// Filer ved behov som tas med fra forrige lager når navnet er det samme (vri-lyden, R5). De hentes aldri ved installasjonen.
const KEEP = ["/kube/assets/kubelyd-CEjb4k5i.wav"];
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
      // Det som er hentet ved behov før (vri-lyden), blir med når navnet er det samme. Det som ikke finnes, hentes ikke.
      for (const url of KEEP) {
        const kept = await previous(url);
        if (kept) await cache.put(url, kept);
      }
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
  // Forsiden vil vise appen i rammen og spør den nye versjonen som venter, om den kan ta over nå (landing/index.html, nyesteIRammen; Wing 06.12).
  // Den tar over bare når ingen side under BASE er åpen: da lastes ingen annen fane på nytt, og ingen gammel side mister filene sine. Ellers venter forsiden.
  if (event.data === 'ramme' && event.ports && event.ports[0]) {
    const port = event.ports[0];
    // Er denne versjonen den som venter? self.serviceWorker finnes i nyere nettlesere; ellers sendes meldingen bare til reg.waiting (forsiden), så en ventende finnes.
    const venter = self.serviceWorker ? self.serviceWorker.state === 'installed' : !!self.registration.waiting;
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        const apper = list.filter((c) => { try { return new URL(c.url).pathname.startsWith(BASE); } catch (e) { return false; } }).length;
        if (!venter) return void port.postMessage('ikke-ventende');
        if (apper > 0) return void port.postMessage('opptatt');
        self.skipWaiting();
        port.postMessage('tar-over');
      }),
    );
  }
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
