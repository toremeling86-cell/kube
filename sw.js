/* Kube – service worker, versjon f53419cb69be */
const BASE = "/kube/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + 'f53419cb69be';
const FILES = ["/kube/index.html","/kube/manifest.webmanifest","/kube/icons/icon-192.png","/kube/icons/maskable-192.png","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/assets/AboutSheet-COuuCkyJ.js","/kube/assets/actions-gkQsOJd-.js","/kube/assets/backup-Dfaxa0rg.js","/kube/assets/bandRoom-jaUfbe9j.js","/kube/assets/bests-U5nqZ8tf.js","/kube/assets/board-BOqhJNs0.js","/kube/assets/challenge-BJgH97bJ.js","/kube/assets/cheat-CCJtiRxL.css","/kube/assets/ChunkBoundary-mBXLhgYw.js","/kube/assets/clouds-QR6qh6j-.webp","/kube/assets/cockpit-D0rlmmNJ.css","/kube/assets/cockpit-Wp6bEv2g.js","/kube/assets/contract-CPyBdS3W.js","/kube/assets/controls-D6jrlF-w.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/CubesScreen-6u5ab7nb.css","/kube/assets/CubesScreen-B1YbvtXg.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/dom-2FXj3HYi.js","/kube/assets/download-CgQYjhrj.js","/kube/assets/duel-BNcLNMiq.css","/kube/assets/duel-CY_OHoYl.js","/kube/assets/DuelLayers-C0kbXyQQ.js","/kube/assets/earth-C1mbMYzi.js","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earthDownload-5jrMCeD6.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-D4TQhMEN.js","/kube/assets/environment-0AKSZJ6Q.js","/kube/assets/facelets-CYJmnL7U.js","/kube/assets/facelets2-B5-L2laf.js","/kube/assets/FailedBody-CJyZ1Pa6.js","/kube/assets/failMailto-DczF1y2e.js","/kube/assets/Farewell-BRYVmPXw.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/features-D4dUVg3H.js","/kube/assets/FeedbackSheet-BrYgnrj3.js","/kube/assets/forest-d9PqNKD-.js","/kube/assets/frameTime-qtIeObhi.js","/kube/assets/gps-CcFEHWeB.css","/kube/assets/gps-DabP-MGC.js","/kube/assets/GpsScreen-Bu9OyuAm.css","/kube/assets/GpsScreen-eyZ_CBaL.js","/kube/assets/GuideCheck-CAFiLxpV.js","/kube/assets/helpShowsEdit-q3JbKRV-.js","/kube/assets/homePose-h2Kj-BNa.js","/kube/assets/identity-B8QrPm73.js","/kube/assets/idle-Urq_uY1z.js","/kube/assets/index-BEMgiihY.css","/kube/assets/index-BgarZaYi.js","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/JoinScreen-BhrIMLdU.js","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-C0WUKiCO.js","/kube/assets/klipp-DZ0_18mP.js","/kube/assets/KTX2Loader-BCjs1eJo.js","/kube/assets/lang-BD8RgAdS.js","/kube/assets/lantern-DAMUIIf4.js","/kube/assets/layerGhost-D_YE1sUY.js","/kube/assets/lazyDebug-BcaTn-Vz.js","/kube/assets/learn-uoyi_15T.js","/kube/assets/leave-B50alP1p.js","/kube/assets/legacyLooks-CFXOthHv.js","/kube/assets/listen-eRfkYB5a.js","/kube/assets/listName-DkeEyGQ9.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-KhS5ZPVJ.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BiK1jvZ8.js","/kube/assets/messages-CCf-xJKU.js","/kube/assets/messages.nb-CR_vDcqb.js","/kube/assets/migrations-Qg347x8W.js","/kube/assets/modeTransition-BJMOx1JU.js","/kube/assets/moveDir-C0Ei3OQ2.js","/kube/assets/MovePad-6kbsGGA4.js","/kube/assets/MovePad-BAuA56Ya.css","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/moveText-CaCRAv4G.js","/kube/assets/MyReplay-C00NE93p.js","/kube/assets/name-DEF0HrWG.js","/kube/assets/nav-DYoiM6D3.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-FPx_3zs1.js","/kube/assets/orientation-BiAhh8qT.js","/kube/assets/pageUrl-ChcKzocH.js","/kube/assets/paint-CeXkmV_g.js","/kube/assets/pending-BZ26bbtS.js","/kube/assets/phoneBackup-Cc1ccGXb.js","/kube/assets/place-C7r2EhJQ.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-DHlQSoaH.js","/kube/assets/PlayHelpRow-CIKuSsAu.js","/kube/assets/playPlan-BvVdXgUD.js","/kube/assets/precompile-4D_-pxn_.js","/kube/assets/prefs-CNxIwf7x.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-aK6PD3iH.css","/kube/assets/ranked-CgHkSv_P.js","/kube/assets/rankedFlow-LLkvk0dm.js","/kube/assets/RankedScreen-CX8mrzph.js","/kube/assets/rankedSession-aFrf4_Zq.js","/kube/assets/rankedTwo-wMZCwyTp.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-DgOUGaHt.js","/kube/assets/Recipe-Cm6SJXp1.js","/kube/assets/recognize-semc0yWd.js","/kube/assets/reload-Bx94xdPt.js","/kube/assets/replay-qsa6ucFi.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-Kyws5OLp.js","/kube/assets/replays-DXGNEFfw.js","/kube/assets/reveal-C0W6VWxr.js","/kube/assets/revealState-CUNmx4nV.js","/kube/assets/rewards-CBooY86O.js","/kube/assets/rewardsData-A6vNDURy.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-DPHQkwOU.js","/kube/assets/roundMachine-B-PPEq3k.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/RoundScreen-BNb_Vyu6.js","/kube/assets/RoundScreen-C_u3wkk_.css","/kube/assets/roundView-Xjh2gxqM.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-ORYavFMz.js","/kube/assets/saved-Bs529oWY.js","/kube/assets/Say-BmsosW7k.js","/kube/assets/ScanExperience-gpJsRDjI.js","/kube/assets/scanHost-9vhr5cs2.js","/kube/assets/ScanScreen-B_keHskG.css","/kube/assets/ScanScreen-DfFJ52Tv.js","/kube/assets/scene-Dpou25bQ.js","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/scrambler-DL28cOga.js","/kube/assets/scrambler.worker-BNjCPu-8.js","/kube/assets/ScrambleSheet-D7Gqq-J7.js","/kube/assets/ScramblesSheet-B8fAt_48.js","/kube/assets/ScrambleSteps-BqTd45pV.js","/kube/assets/ScrambleSteps-DLe-v5hq.css","/kube/assets/ScrambleView-CeIlOrNg.js","/kube/assets/sea-KcSBlHem.webp","/kube/assets/SettingsSheet-J-XEHDcg.js","/kube/assets/shareCard-U8WekmR5.js","/kube/assets/ShareSheet-B2yoLMAe.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/SheetHost-CuMuDosG.js","/kube/assets/sheetInset-h8F6kGGB.js","/kube/assets/Sheets-D6SHp7Y3.js","/kube/assets/shell-CjKhizNc.js","/kube/assets/size2-BRZ-_R5g.js","/kube/assets/sky-B7OsdqRY.js","/kube/assets/SkyRecords-B0Q8ffYu.css","/kube/assets/SkyRecords-Dvfo_a2D.js","/kube/assets/slices-BmaEEM2j.js","/kube/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube/assets/SmartCubeMount-D06jzPF4.js","/kube/assets/smartLinked-B92guKoB.js","/kube/assets/SmartOffer-DF8rHZ0D.js","/kube/assets/SmartOffer-_wKVaoWi.css","/kube/assets/smartReady-RntSXVxu.js","/kube/assets/snapshot-mLBHeilP.js","/kube/assets/solves-BdrLfcGR.js","/kube/assets/SolveSheet-BWsRqpWK.js","/kube/assets/soundClipsPlayer-DYrN23SQ.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stein-Ck4QWtFI.js","/kube/assets/stopt-Bx6ng5aX.js","/kube/assets/store-CwpixD-W.js","/kube/assets/store-DJsgH7In.js","/kube/assets/store-DoP-5_BL.js","/kube/assets/studioRig-DSd5em_8.js","/kube/assets/t-B-cmyscz.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-h8bL-JIo.js","/kube/assets/text-BZC92ngW.js","/kube/assets/text-CSZKBnDq.js","/kube/assets/text-pIGRcEcI.js","/kube/assets/three-D-43MJy7.js","/kube/assets/Toasts-BHKSJaNk.js","/kube/assets/Toasts-D1eQzDwi.css","/kube/assets/tokens-CgVohT2h.js","/kube/assets/viewControl-DdAg0cFj.js","/kube/assets/WatchLayer-Dca0_Gxg.css","/kube/assets/WatchLayer-DJQqY27d.js","/kube/assets/wipeFlow-CGe0m86m.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/World-b0EAtgP-.js","/kube/assets/World-qWuyQixY.css","/kube/assets/WorldLeagues-Cakuxjie.css","/kube/assets/WorldLeagues-CIdM7u9e.js","/kube/assets/WorldLink-BYk--GJw.js","/kube/assets/worldModel-DqeY6Uw_.js","/kube/assets/worldNav-Df8Fq8rr.js","/kube/assets/WorldWatch-CsboKJd6.js","/kube/icons/monochrome-432.png","/kube/leaderboard-rules.html","/kube/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/privacy.html","/kube/support.html","/kube/terms.html"];
const ENTRY = "/kube/assets/index-BgarZaYi.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube/assets/AboutSheet-COuuCkyJ.js","/kube/assets/ChunkBoundary-mBXLhgYw.js","/kube/assets/CubesScreen-6u5ab7nb.css","/kube/assets/CubesScreen-B1YbvtXg.js","/kube/assets/DuelLayers-C0kbXyQQ.js","/kube/assets/FailedBody-CJyZ1Pa6.js","/kube/assets/Farewell-BRYVmPXw.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/FeedbackSheet-BrYgnrj3.js","/kube/assets/GpsScreen-Bu9OyuAm.css","/kube/assets/GpsScreen-eyZ_CBaL.js","/kube/assets/GuideCheck-CAFiLxpV.js","/kube/assets/JoinScreen-BhrIMLdU.js","/kube/assets/KTX2Loader-BCjs1eJo.js","/kube/assets/MovePad-6kbsGGA4.js","/kube/assets/MovePad-BAuA56Ya.css","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/MyReplay-C00NE93p.js","/kube/assets/PlayHelpRow-CIKuSsAu.js","/kube/assets/RankedScreen-CX8mrzph.js","/kube/assets/Recipe-Cm6SJXp1.js","/kube/assets/RoundScreen-BNb_Vyu6.js","/kube/assets/RoundScreen-C_u3wkk_.css","/kube/assets/Say-BmsosW7k.js","/kube/assets/ScanExperience-gpJsRDjI.js","/kube/assets/ScanScreen-B_keHskG.css","/kube/assets/ScanScreen-DfFJ52Tv.js","/kube/assets/ScrambleSheet-D7Gqq-J7.js","/kube/assets/ScrambleSteps-BqTd45pV.js","/kube/assets/ScrambleSteps-DLe-v5hq.css","/kube/assets/ScrambleView-CeIlOrNg.js","/kube/assets/ScramblesSheet-B8fAt_48.js","/kube/assets/SettingsSheet-J-XEHDcg.js","/kube/assets/ShareSheet-B2yoLMAe.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/SheetHost-CuMuDosG.js","/kube/assets/Sheets-D6SHp7Y3.js","/kube/assets/SkyRecords-B0Q8ffYu.css","/kube/assets/SkyRecords-Dvfo_a2D.js","/kube/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube/assets/SmartCubeMount-D06jzPF4.js","/kube/assets/SmartOffer-DF8rHZ0D.js","/kube/assets/SmartOffer-_wKVaoWi.css","/kube/assets/SolveSheet-BWsRqpWK.js","/kube/assets/Toasts-BHKSJaNk.js","/kube/assets/Toasts-D1eQzDwi.css","/kube/assets/WatchLayer-DJQqY27d.js","/kube/assets/WatchLayer-Dca0_Gxg.css","/kube/assets/World-b0EAtgP-.js","/kube/assets/World-qWuyQixY.css","/kube/assets/WorldLeagues-CIdM7u9e.js","/kube/assets/WorldLeagues-Cakuxjie.css","/kube/assets/WorldLink-BYk--GJw.js","/kube/assets/WorldWatch-CsboKJd6.js","/kube/assets/actions-gkQsOJd-.js","/kube/assets/backup-Dfaxa0rg.js","/kube/assets/bandRoom-jaUfbe9j.js","/kube/assets/bests-U5nqZ8tf.js","/kube/assets/board-BOqhJNs0.js","/kube/assets/challenge-BJgH97bJ.js","/kube/assets/cheat-CCJtiRxL.css","/kube/assets/clouds-QR6qh6j-.webp","/kube/assets/cockpit-D0rlmmNJ.css","/kube/assets/cockpit-Wp6bEv2g.js","/kube/assets/contract-CPyBdS3W.js","/kube/assets/controls-D6jrlF-w.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/dom-2FXj3HYi.js","/kube/assets/download-CgQYjhrj.js","/kube/assets/duel-BNcLNMiq.css","/kube/assets/duel-CY_OHoYl.js","/kube/assets/earth-C1mbMYzi.js","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earthDownload-5jrMCeD6.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-D4TQhMEN.js","/kube/assets/environment-0AKSZJ6Q.js","/kube/assets/facelets-CYJmnL7U.js","/kube/assets/facelets2-B5-L2laf.js","/kube/assets/failMailto-DczF1y2e.js","/kube/assets/features-D4dUVg3H.js","/kube/assets/forest-d9PqNKD-.js","/kube/assets/frameTime-qtIeObhi.js","/kube/assets/gps-CcFEHWeB.css","/kube/assets/gps-DabP-MGC.js","/kube/assets/helpShowsEdit-q3JbKRV-.js","/kube/assets/homePose-h2Kj-BNa.js","/kube/assets/identity-B8QrPm73.js","/kube/assets/idle-Urq_uY1z.js","/kube/assets/index-BEMgiihY.css","/kube/assets/index-BgarZaYi.js","/kube/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-C0WUKiCO.js","/kube/assets/klipp-DZ0_18mP.js","/kube/assets/kubelyd-CEjb4k5i.wav","/kube/assets/lang-BD8RgAdS.js","/kube/assets/lantern-DAMUIIf4.js","/kube/assets/layerGhost-D_YE1sUY.js","/kube/assets/lazyDebug-BcaTn-Vz.js","/kube/assets/learn-uoyi_15T.js","/kube/assets/leave-B50alP1p.js","/kube/assets/legacyLooks-CFXOthHv.js","/kube/assets/listName-DkeEyGQ9.js","/kube/assets/listen-eRfkYB5a.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-KhS5ZPVJ.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BiK1jvZ8.js","/kube/assets/messages-CCf-xJKU.js","/kube/assets/messages.nb-CR_vDcqb.js","/kube/assets/migrations-Qg347x8W.js","/kube/assets/modeTransition-BJMOx1JU.js","/kube/assets/moveDir-C0Ei3OQ2.js","/kube/assets/moveText-CaCRAv4G.js","/kube/assets/name-DEF0HrWG.js","/kube/assets/nav-DYoiM6D3.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-FPx_3zs1.js","/kube/assets/orientation-BiAhh8qT.js","/kube/assets/pageUrl-ChcKzocH.js","/kube/assets/paint-CeXkmV_g.js","/kube/assets/pending-BZ26bbtS.js","/kube/assets/phoneBackup-Cc1ccGXb.js","/kube/assets/place-C7r2EhJQ.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-DHlQSoaH.js","/kube/assets/playPlan-BvVdXgUD.js","/kube/assets/precompile-4D_-pxn_.js","/kube/assets/prefs-CNxIwf7x.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-CgHkSv_P.js","/kube/assets/ranked-aK6PD3iH.css","/kube/assets/rankedFlow-LLkvk0dm.js","/kube/assets/rankedSession-aFrf4_Zq.js","/kube/assets/rankedTwo-wMZCwyTp.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-DgOUGaHt.js","/kube/assets/recognize-semc0yWd.js","/kube/assets/reload-Bx94xdPt.js","/kube/assets/replay-qsa6ucFi.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-Kyws5OLp.js","/kube/assets/replays-DXGNEFfw.js","/kube/assets/reveal-C0W6VWxr.js","/kube/assets/revealState-CUNmx4nV.js","/kube/assets/rewards-CBooY86O.js","/kube/assets/rewardsData-A6vNDURy.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-DPHQkwOU.js","/kube/assets/roundMachine-B-PPEq3k.js","/kube/assets/roundView-Xjh2gxqM.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-ORYavFMz.js","/kube/assets/saved-Bs529oWY.js","/kube/assets/scanHost-9vhr5cs2.js","/kube/assets/scene-Dpou25bQ.js","/kube/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube/assets/scrambler-DL28cOga.js","/kube/assets/scrambler.worker-BNjCPu-8.js","/kube/assets/sea-KcSBlHem.webp","/kube/assets/shareCard-U8WekmR5.js","/kube/assets/sheetInset-h8F6kGGB.js","/kube/assets/shell-CjKhizNc.js","/kube/assets/size2-BRZ-_R5g.js","/kube/assets/sky-B7OsdqRY.js","/kube/assets/slices-BmaEEM2j.js","/kube/assets/smartLinked-B92guKoB.js","/kube/assets/smartReady-RntSXVxu.js","/kube/assets/snapshot-mLBHeilP.js","/kube/assets/solves-BdrLfcGR.js","/kube/assets/soundClipsPlayer-DYrN23SQ.js","/kube/assets/stein-Ck4QWtFI.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stopt-Bx6ng5aX.js","/kube/assets/store-CwpixD-W.js","/kube/assets/store-DJsgH7In.js","/kube/assets/store-DoP-5_BL.js","/kube/assets/studioRig-DSd5em_8.js","/kube/assets/t-B-cmyscz.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-h8bL-JIo.js","/kube/assets/text-BZC92ngW.js","/kube/assets/text-CSZKBnDq.js","/kube/assets/text-pIGRcEcI.js","/kube/assets/three-D-43MJy7.js","/kube/assets/tokens-CgVohT2h.js","/kube/assets/viewControl-DdAg0cFj.js","/kube/assets/wipeFlow-CGe0m86m.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/worldModel-DqeY6Uw_.js","/kube/assets/worldNav-Df8Fq8rr.js","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/icons/favicon-64.png","/kube/icons/icon-1024.png","/kube/icons/icon-192.png","/kube/icons/icon-512.png","/kube/icons/maskable-192.png","/kube/icons/maskable-512.png","/kube/icons/monochrome-432.png","/kube/index.html","/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/manifest.webmanifest","/kube/privacy.html","/kube/screenshots/bred.jpg","/kube/screenshots/telefon.jpg","/kube/splash/splash-1125x2436.png","/kube/splash/splash-1170x2532.png","/kube/splash/splash-1179x2556.png","/kube/splash/splash-1206x2622.png","/kube/splash/splash-1284x2778.png","/kube/splash/splash-1290x2796.png","/kube/splash/splash-1320x2868.png","/kube/splash/splash-750x1334.png","/kube/splash/splash-828x1792.png","/kube/support.html","/kube/terms.html"]);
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
