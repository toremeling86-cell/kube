/* Kube – service worker, versjon 0bc20f15c4fe */
const BASE = "/kube/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '0bc20f15c4fe';
const FILES = ["/kube/index.html","/kube/manifest.webmanifest","/kube/icons/icon-192.png","/kube/icons/maskable-192.png","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/assets/AboutSheet-BIe5_Q2i.js","/kube/assets/actions-Basp6N-2.js","/kube/assets/bandRoom-B-PsMvJn.js","/kube/assets/bests-DeIzQPDc.js","/kube/assets/board-BWfrHFqS.js","/kube/assets/cheat-D9yFaCLB.css","/kube/assets/clouds-C5OtG5hg.webp","/kube/assets/cockpit-29RA0TnQ.css","/kube/assets/cockpit-CRCMgvWE.js","/kube/assets/contract-xaEYb_fG.js","/kube/assets/controls-DY8IjTa0.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/download-CmO0QBqH.js","/kube/assets/duel-CuuhWITX.css","/kube/assets/DuelLayers-p4JEWMKR.js","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earth-TFhAOEhy.js","/kube/assets/earthDownload-DAofYUfM.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-DVN_yMpI.js","/kube/assets/environment-CQvEdt1d.js","/kube/assets/facelets-CtRHj3-H.js","/kube/assets/FailedBody-Bmnasf--.js","/kube/assets/Farewell-BL0r5CPY.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/features-D4dUVg3H.js","/kube/assets/FeedbackSheet-BpaEFS3t.js","/kube/assets/follow-Btg9Bweu.js","/kube/assets/forest-D68Bxaqq.js","/kube/assets/format-CnScuqKj.js","/kube/assets/frame-BVWJ_ivi.js","/kube/assets/frameTime-4xFVSMU4.js","/kube/assets/gps-CdJJ24lq.css","/kube/assets/GpsScreen-DtP78DDB.css","/kube/assets/GpsScreen-GG9ZrhCm.js","/kube/assets/GuideCheck-DWM9Tp7r.js","/kube/assets/helpShowsEdit-BN6UTPgc.js","/kube/assets/identity-C-wlmO54.js","/kube/assets/index-3yXsfdZ4.js","/kube/assets/index-CzFWaNeO.css","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/JoinScreen-CE4FDs5X.js","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-BMdKzqYR.js","/kube/assets/klipp-DZ0_18mP.js","/kube/assets/KTX2Loader-ByiqbxeH.js","/kube/assets/lang-DyXZ4AgC.js","/kube/assets/lantern-Cfh_ZLbE.js","/kube/assets/lazyDebug-TMinuJkd.js","/kube/assets/leave-COZ7G0lP.js","/kube/assets/legacyLooks-Bc8aDpWg.js","/kube/assets/listen-eRfkYB5a.js","/kube/assets/listName-DHxuR0_E.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-DB7qhO58.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BFuxYKXJ.js","/kube/assets/messages.nb-BMDNYnGy.js","/kube/assets/migrations-CqLXANnM.js","/kube/assets/MovePad-bvimZv2P.js","/kube/assets/MovePad-q7KtqyIy.css","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/moveText-BJI-1Pr_.js","/kube/assets/MyReplay-CT-nCZvc.js","/kube/assets/name-DwzOVzEQ.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-fKNgDhZU.js","/kube/assets/orientation-B-U0aCyU.js","/kube/assets/paint-DGtRivOB.js","/kube/assets/pending-UXn4Vh7v.js","/kube/assets/place-BwP5FIXz.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-C3jIFBD1.js","/kube/assets/PlayHelpRow-DaW5M2LJ.js","/kube/assets/playPlan-CapbV7Bf.js","/kube/assets/precompile-DPZwKZPA.js","/kube/assets/prefs-DjBNJ4rd.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-DAlcpVJa.css","/kube/assets/ranked-DDqk_dde.js","/kube/assets/rankedFlow-BxuH7XAH.js","/kube/assets/RankedScreen-ChbxCYjE.js","/kube/assets/rankedSession-DpBqzNXy.js","/kube/assets/rankedTwo-C4E-z_pk.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-CkrRu4Ro.js","/kube/assets/Recipe-BUMETazG.js","/kube/assets/recognize-CmBWoua2.js","/kube/assets/replay-1UIAWh5f.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-DQtLGs_l.js","/kube/assets/replays-7vLnYa26.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-BK91N8Aq.js","/kube/assets/roundMachine-DXSUXlR3.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/RoundScreen-CL8WpTZL.js","/kube/assets/RoundScreen-MJYmJz-x.css","/kube/assets/roundView-D4Stvp1d.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-CUZqP6Nv.js","/kube/assets/Say-Bp53FVFN.js","/kube/assets/scan-CCvwulkd.js","/kube/assets/ScanExperience-B-z6a7b3.js","/kube/assets/ScanScreen-D0IgRvIo.js","/kube/assets/ScanScreen-Db4HH_G0.css","/kube/assets/scene-BeZrP_oV.js","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/scrambler-DdsVWhfW.js","/kube/assets/scrambler.worker-BdiG_Bnn.js","/kube/assets/scrambles-ZaTfaPaa.js","/kube/assets/ScrambleSheet-D3GeUtur.js","/kube/assets/ScramblesSheet-D4zTp0vw.js","/kube/assets/ScrambleSteps-6jyJVimS.css","/kube/assets/ScrambleSteps-DMGvv_Je.js","/kube/assets/ScrambleView-DrPQwaEO.js","/kube/assets/sea-CiXG2hjt.webp","/kube/assets/SettingsSheet-Crdnwfwk.js","/kube/assets/shareCard-mEN1tJ-g.js","/kube/assets/ShareSheet-CQ3OVGZY.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/Sheets-DwMJwstZ.js","/kube/assets/shell-CJWZtMIw.js","/kube/assets/sky-DH0IOF_4.js","/kube/assets/SkyRecords-BQy4CLSw.js","/kube/assets/SkyRecords-CXmR6mK2.css","/kube/assets/slices-DZrzc4lX.js","/kube/assets/SmartCubeMount-DNSu9C-J.css","/kube/assets/SmartCubeMount-Ds4KJRMn.js","/kube/assets/SmartOffer-Bg5MZJkP.css","/kube/assets/SmartOffer-m2EMlTSN.js","/kube/assets/snapshot-D0WjzrFE.js","/kube/assets/SolveSheet-BsD94F4G.js","/kube/assets/soundClipsPlayer-DYrN23SQ.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stein-DkrSbdtf.js","/kube/assets/stopt-bcQ4C2wz.js","/kube/assets/store-CZElsQIS.js","/kube/assets/studioRig-D3o7HlsV.js","/kube/assets/t-BtqD9LPz.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-us76TUyH.js","/kube/assets/text-9lLXYCPa.js","/kube/assets/text-BCK7wiZu.js","/kube/assets/three-DU1byTKr.js","/kube/assets/tokens-CVRN3UQW.js","/kube/assets/version-D9uQjDrP.js","/kube/assets/viewControl-DvtQ_9Co.js","/kube/assets/WatchLayer-BYZHbx4U.js","/kube/assets/WatchLayer-D-2zwwoR.css","/kube/assets/wipeFlow-D9IYRt0s.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/World-CcV0yrVn.js","/kube/assets/World-zOsguwo0.css","/kube/assets/worldHint-_vQIgNxi.js","/kube/assets/WorldLeagues-C0wej4nd.css","/kube/assets/WorldLeagues-DlMR825k.js","/kube/assets/WorldLink-BFxGmNOx.js","/kube/assets/worldModel-B9T__FCb.js","/kube/assets/worldNav-DYeb4Oyq.js","/kube/assets/WorldWatch-Bjb-B1Np.js","/kube/icons/monochrome-432.png","/kube/leaderboard-rules.html","/kube/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/privacy.html"];
const ENTRY = "/kube/assets/index-3yXsfdZ4.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube/assets/AboutSheet-BIe5_Q2i.js","/kube/assets/DuelLayers-p4JEWMKR.js","/kube/assets/FailedBody-Bmnasf--.js","/kube/assets/Farewell-BL0r5CPY.js","/kube/assets/Farewell-WX7zmaYM.css","/kube/assets/FeedbackSheet-BpaEFS3t.js","/kube/assets/GpsScreen-DtP78DDB.css","/kube/assets/GpsScreen-GG9ZrhCm.js","/kube/assets/GuideCheck-DWM9Tp7r.js","/kube/assets/JoinScreen-CE4FDs5X.js","/kube/assets/KTX2Loader-ByiqbxeH.js","/kube/assets/MovePad-bvimZv2P.js","/kube/assets/MovePad-q7KtqyIy.css","/kube/assets/MoveSigns-BSx5_hy0.js","/kube/assets/MyReplay-CT-nCZvc.js","/kube/assets/PlayHelpRow-DaW5M2LJ.js","/kube/assets/RankedScreen-ChbxCYjE.js","/kube/assets/Recipe-BUMETazG.js","/kube/assets/RoundScreen-CL8WpTZL.js","/kube/assets/RoundScreen-MJYmJz-x.css","/kube/assets/Say-Bp53FVFN.js","/kube/assets/ScanExperience-B-z6a7b3.js","/kube/assets/ScanScreen-D0IgRvIo.js","/kube/assets/ScanScreen-Db4HH_G0.css","/kube/assets/ScrambleSheet-D3GeUtur.js","/kube/assets/ScrambleSteps-6jyJVimS.css","/kube/assets/ScrambleSteps-DMGvv_Je.js","/kube/assets/ScrambleView-DrPQwaEO.js","/kube/assets/ScramblesSheet-D4zTp0vw.js","/kube/assets/SettingsSheet-Crdnwfwk.js","/kube/assets/ShareSheet-CQ3OVGZY.js","/kube/assets/ShareSheet-D_a5F9BZ.css","/kube/assets/Sheets-DwMJwstZ.js","/kube/assets/SkyRecords-BQy4CLSw.js","/kube/assets/SkyRecords-CXmR6mK2.css","/kube/assets/SmartCubeMount-DNSu9C-J.css","/kube/assets/SmartCubeMount-Ds4KJRMn.js","/kube/assets/SmartOffer-Bg5MZJkP.css","/kube/assets/SmartOffer-m2EMlTSN.js","/kube/assets/SolveSheet-BsD94F4G.js","/kube/assets/WatchLayer-BYZHbx4U.js","/kube/assets/WatchLayer-D-2zwwoR.css","/kube/assets/World-CcV0yrVn.js","/kube/assets/World-zOsguwo0.css","/kube/assets/WorldLeagues-C0wej4nd.css","/kube/assets/WorldLeagues-DlMR825k.js","/kube/assets/WorldLink-BFxGmNOx.js","/kube/assets/WorldWatch-Bjb-B1Np.js","/kube/assets/actions-Basp6N-2.js","/kube/assets/bandRoom-B-PsMvJn.js","/kube/assets/bests-DeIzQPDc.js","/kube/assets/board-BWfrHFqS.js","/kube/assets/cheat-D9yFaCLB.css","/kube/assets/clouds-C5OtG5hg.webp","/kube/assets/cockpit-29RA0TnQ.css","/kube/assets/cockpit-CRCMgvWE.js","/kube/assets/contract-xaEYb_fG.js","/kube/assets/controls-DY8IjTa0.js","/kube/assets/core-6Fox2abY.js","/kube/assets/cube-iSAOp81T.js","/kube/assets/debug-e29s2OK3.js","/kube/assets/download-CmO0QBqH.js","/kube/assets/duel-CuuhWITX.css","/kube/assets/earth-CvNxVQs_.webp","/kube/assets/earth-TFhAOEhy.js","/kube/assets/earthDownload-DAofYUfM.js","/kube/assets/earthLevels-CSK8qppi.js","/kube/assets/earthTextures-DVN_yMpI.js","/kube/assets/environment-CQvEdt1d.js","/kube/assets/facelets-CtRHj3-H.js","/kube/assets/features-D4dUVg3H.js","/kube/assets/follow-Btg9Bweu.js","/kube/assets/forest-D68Bxaqq.js","/kube/assets/format-CnScuqKj.js","/kube/assets/frame-BVWJ_ivi.js","/kube/assets/frameTime-4xFVSMU4.js","/kube/assets/gps-CdJJ24lq.css","/kube/assets/helpShowsEdit-BN6UTPgc.js","/kube/assets/identity-C-wlmO54.js","/kube/assets/index-3yXsfdZ4.js","/kube/assets/index-CzFWaNeO.css","/kube/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube/assets/keyHints-06D0FPgV.js","/kube/assets/keys-BMdKzqYR.js","/kube/assets/klipp-DZ0_18mP.js","/kube/assets/kubelyd-CEjb4k5i.wav","/kube/assets/lang-DyXZ4AgC.js","/kube/assets/lantern-Cfh_ZLbE.js","/kube/assets/lazyDebug-TMinuJkd.js","/kube/assets/leave-COZ7G0lP.js","/kube/assets/legacyLooks-Bc8aDpWg.js","/kube/assets/listName-DHxuR0_E.js","/kube/assets/listen-eRfkYB5a.js","/kube/assets/lookColors-DPp3Z3Du.js","/kube/assets/looks-DB7qhO58.js","/kube/assets/marks-DhD57rME.js","/kube/assets/measure-BFuxYKXJ.js","/kube/assets/messages.nb-BMDNYnGy.js","/kube/assets/migrations-CqLXANnM.js","/kube/assets/moveText-BJI-1Pr_.js","/kube/assets/name-DwzOVzEQ.js","/kube/assets/notation-CaTfMHiJ.js","/kube/assets/ocean-fKNgDhZU.js","/kube/assets/orientation-B-U0aCyU.js","/kube/assets/paint-DGtRivOB.js","/kube/assets/pending-UXn4Vh7v.js","/kube/assets/place-BwP5FIXz.js","/kube/assets/placeCache-DdwAkLT9.js","/kube/assets/plan-C3jIFBD1.js","/kube/assets/playPlan-CapbV7Bf.js","/kube/assets/precompile-DPZwKZPA.js","/kube/assets/prefs-DjBNJ4rd.js","/kube/assets/preload-helper-Ckw8o9UC.js","/kube/assets/ranked-DAlcpVJa.css","/kube/assets/ranked-DDqk_dde.js","/kube/assets/rankedFlow-BxuH7XAH.js","/kube/assets/rankedSession-DpBqzNXy.js","/kube/assets/rankedTwo-C4E-z_pk.js","/kube/assets/react-CFYXFdqO.js","/kube/assets/realStart-CkrRu4Ro.js","/kube/assets/recognize-CmBWoua2.js","/kube/assets/replay-1UIAWh5f.js","/kube/assets/replayDb-C6U2CxT7.js","/kube/assets/replayLog-DQtLGs_l.js","/kube/assets/replays-7vLnYa26.js","/kube/assets/rolldown-runtime-XKyaHtl9.js","/kube/assets/roundFlow-BK91N8Aq.js","/kube/assets/roundMachine-DXSUXlR3.js","/kube/assets/roundView-D4Stvp1d.js","/kube/assets/rounds-Bk2NBpDt.js","/kube/assets/rules-DJUn4HCk.js","/kube/assets/rules2-CUZqP6Nv.js","/kube/assets/scan-CCvwulkd.js","/kube/assets/scene-BeZrP_oV.js","/kube/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube/assets/scrambler-DdsVWhfW.js","/kube/assets/scrambler.worker-BdiG_Bnn.js","/kube/assets/scrambles-ZaTfaPaa.js","/kube/assets/sea-CiXG2hjt.webp","/kube/assets/shareCard-mEN1tJ-g.js","/kube/assets/shell-CJWZtMIw.js","/kube/assets/sky-DH0IOF_4.js","/kube/assets/slices-DZrzc4lX.js","/kube/assets/snapshot-D0WjzrFE.js","/kube/assets/soundClipsPlayer-DYrN23SQ.js","/kube/assets/stein-DkrSbdtf.js","/kube/assets/stein-atlas-DIHe4h0B.webp","/kube/assets/stopt-bcQ4C2wz.js","/kube/assets/store-CZElsQIS.js","/kube/assets/studioRig-D3o7HlsV.js","/kube/assets/t-BtqD9LPz.js","/kube/assets/terrain.worker-CqBzxqHc.js","/kube/assets/terrainCache-us76TUyH.js","/kube/assets/text-9lLXYCPa.js","/kube/assets/text-BCK7wiZu.js","/kube/assets/three-DU1byTKr.js","/kube/assets/tokens-CVRN3UQW.js","/kube/assets/version-D9uQjDrP.js","/kube/assets/viewControl-DvtQ_9Co.js","/kube/assets/wipeFlow-D9IYRt0s.js","/kube/assets/wiping-C43ZGAKh.js","/kube/assets/worldHint-_vQIgNxi.js","/kube/assets/worldModel-B9T__FCb.js","/kube/assets/worldNav-DYeb4Oyq.js","/kube/icons/apple-touch-icon.png","/kube/icons/favicon-32.png","/kube/icons/favicon-64.png","/kube/icons/icon-1024.png","/kube/icons/icon-192.png","/kube/icons/icon-512.png","/kube/icons/maskable-192.png","/kube/icons/maskable-512.png","/kube/icons/monochrome-432.png","/kube/index.html","/kube/leaderboard-rules.html","/kube/lisenser.txt","/kube/manifest.webmanifest","/kube/privacy.html","/kube/screenshots/bred.jpg","/kube/screenshots/telefon.jpg","/kube/splash/splash-1125x2436.png","/kube/splash/splash-1170x2532.png","/kube/splash/splash-1179x2556.png","/kube/splash/splash-1206x2622.png","/kube/splash/splash-1284x2778.png","/kube/splash/splash-1290x2796.png","/kube/splash/splash-1320x2868.png","/kube/splash/splash-750x1334.png","/kube/splash/splash-828x1792.png"]);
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
