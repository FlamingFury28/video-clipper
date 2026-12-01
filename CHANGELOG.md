# Changes / Novità

## 1.14.19 / helper 1.9.218

Save recognizes HStream DASH sources and Video.js players with extensionless HLS playlists. Returning to the player source makes fallback recording available again. In the full-page editor, Save waits for pending panel settings to be applied. Changing only the quality of a clip preserves audio preferences for subsequent clips.

Salva riconosce le sorgenti DASH di HStream e i player Video.js con playlist HLS senza estensione. Quando torni alla sorgente del player, Salva può di nuovo usare la registrazione di ripiego. In Pagina intera, Salva attende che tu applichi le impostazioni modificate nel pannello. Cambiare solo la qualità di una clip conserva le preferenze audio per le clip successive.

## 1.13.55 / helper 1.9.193

Save just your selected ranges from more DASH players, including Shaka 5.3.1 through 5.3.5 on compatible media CDNs. Joined and separate clips now work when the site uses nested media folders or shares timing information between tracks. If you already have helper 1.9.193, update only the extension.

Il download dei soli intervalli ora funziona anche su player Shaka da 5.3.1 a 5.3.5 che servono video DASH da un CDN compatibile. Puoi salvare parti distanti, unite o separate, anche quando il sito organizza i segmenti in sottocartelle o condivide i tempi tra più tracce. Se hai già l’helper 1.9.193, basta aggiornare l’estensione.

## 1.13.53 / helper 1.9.193

Save multiple clips across separate audio transitions in a compatible DASH video. Helper 1.9.193 downloads the segments needed for your selections. You can export one joined MP4 or separate files.

Puoi salvare più tagli che attraversano cambi di traccia audio diversi nello stesso video DASH compatibile. Con l’helper 1.9.193 vengono scaricati i segmenti necessari per le parti selezionate. Puoi ottenere un MP4 unico oppure file separati.

## 1.13.51 / helper 1.9.192

Save a clip on a compatible multi-period DASH video even when playback is in a different period. Video Clipper keeps your cuts and playback position for both joined and separate MP4 files. Install helper 1.9.192 for this change.

Sui video DASH compatibili puoi salvare i tagli anche quando il player si trova in un altro periodo del video. Sia con un MP4 unico sia con file separati, i tagli e la posizione del player vengono conservati. Questa novità richiede l’helper 1.9.192.

## 1.13.49 / helper 1.9.191

On XVideos, seeking before clicking Save could trigger a source-changed error. Video Clipper now recognizes the video while the player refreshes its quality level. Compatible Shaka players can also save just the selected segments when the playhead is past an audio track transition. Cuts and playback position are preserved. The existing 1.9.191 helper works with this release.

Su XVideos, spostarsi nel video prima di premere Salva poteva far apparire “sorgente cambiata”. Video Clipper ora riconosce il filmato anche mentre il player aggiorna la qualità. Con i player Shaka compatibili puoi salvare solo i segmenti selezionati anche quando hai già superato il cambio di traccia audio. I tagli e la posizione di riproduzione vengono conservati. Puoi continuare a usare l’helper 1.9.191.

## 1.13.47 / helper 1.9.191

Save supported DASH clips even when you open Video Clipper after the player has started. For an AAC audio change near your cuts, helper 1.9.191 verifies the original nearby segments. Joined and separate clips keep your times. You can cancel during preparation and save again with the same selection.

Puoi salvare le clip DASH supportate anche aprendo Video Clipper dopo il player. Se la traccia AAC cambia vicino al taglio, l’helper 1.9.191 verifica i segmenti originali vicini. Le clip unite e separate conservano i tuoi tempi. Puoi annullare durante la preparazione e salvare di nuovo con la stessa selezione.

## 1.13.45 / helper 1.9.190

Fixes a selective DASH save when the selected Shaka player changes AAC configuration in a scene that has not been buffered. With helper 1.9.190, Video Clipper can use the neighboring original segments if it observed the selected player from startup and can verify the audio boundary. Joined and separate clips keep their markers. A failed buffered export also returns the player to its previous position.

Corregge il salvataggio selettivo quando il player Shaka cambia configurazione audio AAC in una scena ancora da caricare. Con l’helper 1.9.190, Video Clipper può usare i segmenti vicini al taglio quando ha osservato il player selezionato fin dall’avvio e può verificare il limite della traccia. I marcatori vengono conservati per le clip unite e separate. Se il salvataggio dal buffer fallisce, il video torna al punto precedente.

## 1.13.43 and helper 1.9.189 — Selective DASH clips after seeking

The extension remembers short audio gaps observed in the selected Shaka player while you mark your cuts. The helper checks the original audio samples, so a supported DASH clip can still be exported after the player drops that section from its buffer. Joined and separate files use the same clip timings.

L’estensione conserva in memoria le brevi pause audio osservate sul player Shaka selezionato mentre imposti i tagli. L’helper verifica i campioni originali e può salvare una clip DASH supportata anche dopo che il tratto è uscito dal buffer. Le parti unite e i file separati mantengono gli stessi minutaggi.

## Helper 1.9.188 — DASH configuration changes and valid AAC tails

Helper 1.9.188 adds verified selective DASH saves across H.264 configuration or resolution changes, keeping one stable output size for joined or separate parts. It also fixes valid AAC clips ending at the original source tail on Windows and Linux. Selected fragments, decode neighbors and small original configuration witnesses are fetched; no implicit complete-source fallback. Update only the helper if extension 1.13.41 is already installed. Website and format support remains limited to verified paths.

Verified with actual compiled Windows/Linux helpers in silent isolated Firefox 142/160, one-click joined/separate exports, native images, native audio recordings and independent AAC controls. Original source identity, sample-table/payload checks and every selected range remain strict. Signed extension 1.13.41 is unchanged. Private source and user/browser data are excluded.

L’helper 1.9.188 aggiunge i tagli selettivi DASH verificati attraverso cambi di configurazione o risoluzione H.264, con dimensioni di uscita stabili per parti unite o separate. Corregge inoltre i tagli AAC validi fino alla fine della sorgente su Windows e Linux. Scarica i frammenti selezionati, i vicini necessari alla decodifica e piccoli frammenti originali di verifica della configurazione; nessun download completo automatico. Se hai già l’estensione 1.13.41, aggiorna soltanto l’helper. Restano i limiti dei siti e formati verificati.

## Extension 1.13.41 / Helper 1.9.187 — Legacy HLS first frame / Primo fotogramma HLS

Extension 1.13.41 and helper 1.9.187 improve selective clipping from qualified legacy HLS H.264 players, including the first displayed frame. Reordered initial decode samples and distant parts preserve the native video/AAC timeline. Joined and separate exports are verified; missing source audio warns without blocking saving. Projects, queue, markers and output settings survive upgrade and recovery. Update both components for the IN=0 correction. This does not claim universal website or format support.

Estensione 1.13.41 e helper 1.9.187 migliorano i tagli selettivi nei player HLS H.264 verificati, anche dal primo fotogramma. Campioni iniziali riordinati e parti distanti mantengono i tempi nativi di immagini e audio. Verificati file uniti e separati; l’audio assente produce un avviso senza bloccare il salvataggio. Progetti, coda, marcatori e impostazioni restano conservati dopo aggiornamento e recupero. Aggiorna entrambi i componenti per la correzione da IN=0. La compatibilità non è universale per ogni sito o formato.

Catalog version 1.13.41 has the same runtime payload as approved direct version 1.13.40, except manifest.version. Silent isolated Firefox 142/160 on Windows/Linux verifies native images, independent AAC, permanent signature/restart and multipart projects/queue/cuts-file preservation. No new permissions, personal-profile changes or implicit full-source download fallback.

## Helper 1.9.186 — Video-only DASH / DASH senza audio

Helper 1.9.186 fixes selective saving of qualified video-only DASH clips across periods. Fractional offsets, a different segment-index clock and negative decoder preroll no longer block these verified cases; microsecond timing follows Firefox so a boundary image is preserved. Unselected VTT subtitles no longer reject the selected video. H.264, VP9 and AV1 sources were checked in isolated Firefox, with joined or separate MP4 output. Missing audio is a warning and does not block saving. Cuts and playback settings stay intact. If extension 1.13.39 is installed, update only the helper.

L’helper 1.9.186 corregge il salvataggio selettivo dei video DASH senza audio verificati attraverso più periodi. Offset frazionari, un clock diverso nell’indice dei segmenti e il preroll negativo non bloccano più questi casi; i tempi seguono Firefox per conservare l’immagine al cambio di periodo. I sottotitoli VTT non selezionati non fanno rifiutare il video. Sorgenti H.264, VP9 e AV1 sono state verificate in Firefox isolato, con MP4 unito o file separati. L’audio assente produce un avviso e il salvataggio prosegue. Tagli e impostazioni di riproduzione restano intatti. Con l’estensione 1.13.39 aggiorna solo l’helper.

Verified on Windows and Linux with silent isolated Firefox tests. The transfer stays bounded to the required media fragments, decoder neighbours and source checks; there is no automatic full-source fallback. HEVC native browser export and the remaining format limits stay unverified.

## Helper 1.9.185 — Native DASH clocks / Clock DASH del browser

Helper 1.9.185 lets qualified Firefox DASH clips save selectively when period offsets do not align with the original track clocks. It follows the browser's actual video and audio timing instead of rejecting those sources or moving a boundary image. It also fixes a later-part save failure caused by a rounded local movie start. Single clips and joined parts are checked through one Save click with cuts and playback settings preserved. If extension 1.13.39 is installed, update only the helper.

L’helper 1.9.185 permette di salvare in modo selettivo le clip DASH verificate in Firefox anche quando il cambio di periodo non coincide con i clock originali delle tracce. Mantiene i tempi effettivi di immagini e audio del browser e corregge un errore nel salvataggio delle parti successive, causato dall’arrotondamento dell’inizio del file intermedio. Clip singole e parti unite sono verificate con un clic su Salva, conservando tagli e impostazioni di riproduzione. Se hai l’estensione 1.13.39, aggiorna soltanto l’helper.

Qualified scope: recognized Firefox native-host invocation, finite clear H.264 DASH with stable AAC or Opus across bound periods. Original coded bytes and MP4 tables stay unchanged and are checked independently. Firefox presentation offsets are converted per container clock; the output keeps the exact first-image origin even between microseconds. Engine identity is internal host metadata, never chosen from a page field or HTTP user-agent. No new extension permission or implicit full-source fallback.

Verified with original stereo Opus, AAC 48 kHz and mono AAC 44.1 kHz, negative and positive offsets, every output image against the native player, original PCM and independent final AAC. Windows/Linux compiled helpers and permanently installed signed Firefox 142/160 checked separately. The Windows recorder's constant sub-sample phase is calibrated only before the splice and held fixed afterwards; no product PCM or timeline correction. Muted Firefox 142 native audio recording is not claimed as a waveform pass; its saved PCM/reference is qualified separately. 120 corrupt packet/table/configuration witnesses are rejected and 4,138 numeric vectors match an independent control.

Unknown/Chromium fractional clock policies, ambiguous half-microsecond offsets without observed evidence and video-only fractional periods remain outside this new path. Existing earlier qualified paths remain available; explicit full-source compatibility is unchanged.

## Helper 1.9.184 — Selective Opus periods / Periodi Opus selettivi

Helper 1.9.184 adds selective saving for qualified DASH videos whose Opus audio spans several periods. It keeps the original audio continuity and precise image timestamps, including a boundary inside an audio packet. Single clips and joined parts are verified through the normal Save button without downloading the full source. Original PCM and final AAC were checked independently, including native Firefox 160 playback on Windows and Linux. If extension 1.13.39 is installed, update only the helper. Unqualified formats still require an explicit compatibility choice.

L’helper 1.9.184 aggiunge il salvataggio selettivo dei video DASH verificati con audio Opus distribuito su più periodi. Mantiene la continuità dell’audio e i tempi precisi delle immagini anche quando il cambio cade dentro un pacchetto audio. Clip singole e parti unite sono verificate dal normale pulsante Salva senza scaricare tutta la sorgente. I campioni originali e l’AAC finale sono controllati in modo indipendente, anche rispetto alla riproduzione nativa di Firefox 160 su Windows e Linux. Se hai l’estensione 1.13.39, aggiorna soltanto l’helper. I formati non verificati richiedono ancora una scelta esplicita di compatibilità.

Verified scope: clear finite fragmented-MP4 DASH, H.264 and a stable Opus configuration; original coded packets, explicit Period/PTO mapping and bounded decoder preroll. Exact video clock retained for qualified Opus movies and joined parts. Original mono/stereo Opus decoding is checked at 2.5, 10, 20, 40, 60 and 120 ms packet durations. Existing AAC/HLS rendering commands remain byte-identical without the new Opus attestation. Firefox 142 native capture marks its recorded audio track muted: its image and saved-PCM checks are reported separately, not as a native waveform pass. Nonintegral original track offsets and changing/unqualified configurations remain outside this new path. No implicit full-source fallback or new extension permissions.

## Helper 1.9.183 — HLS cut boundaries / Bordi dei tagli HLS

Helper 1.9.183 corrects the IN/OUT clock for qualified XVideos clear HLS sources with H.264 video without B frames. It retains the image already visible at IN, preserves original audio delays and supports joined or separate parts. Actual compiled Windows/Linux helpers were checked with permanently installed Firefox 142/160; the long-cut reference verifies all 3,061 video frames and 5,740 AAC packets. Other codecs and reordered streams retain their existing bounded paths. If extension 1.13.39 is installed, update only the helper. Support is not universal; full-source compatibility remains an explicit setting.

L’helper 1.9.183 corregge i tempi IN/OUT delle sorgenti HLS XVideos verificate, con video H.264 senza B-frame. Conserva l’immagine già visibile all’IN, mantiene gli eventuali ritardi originali dell’audio e permette parti unite o separate. I binari Windows/Linux sono verificati con Firefox 142/160 installato in modo permanente; il controllo del taglio lungo verifica tutti i 3.061 fotogrammi e i 5.740 pacchetti AAC. Altri codec e flussi con riordino mantengono i percorsi parziali esistenti. Se hai l’estensione 1.13.39, aggiorna soltanto l’helper. Non è garantito ogni formato; il download completo resta una scelta esplicita di compatibilità.

The new path uses original bounded MPEG-TS packet clocks and a fine local movie timescale. A warning-only video save remains available for silent inputs; unsupported valid codecs, B frames and changing audio track sets keep the existing checked route. No implicit full-source fallback or extension permission change.

Verified: actual Windows 160 long cut 172.871–295.290 s, Linux 160 short cut, Linux 142 joined parts and Windows 142 separate files, all with signed extension 1.13.39 and restart. The long native image check and independent frame-index control pass; its independent AAC reference is bound to 431 unchanged original PES access units. The earlier reference with a millisecond movie clock remains recorded as failed rather than being overwritten. Firefox tests use an isolated null audio backend. Legacy DASH/audio component evidence is reused for unchanged paths; the previous 1.9.182 release records its full qualification below.

## Helper 1.9.182 — Selective DASH periods / Periodi DASH selettivi

With the existing signed extension 1.13.39, the new helper saves selected intervals across qualified clear DASH periods, with H.264 video and AAC LC mono/stereo audio. It preserves actual early/late audio transitions, avoids losing an edge sample at 44.1 kHz and keeps exact AAC packet timestamps. Joined files, numbered separate files and video-only saves with an audio warning are verified.

Actual compiled helpers passed Firefox 142/160 checks on Windows and Linux. Three-period stereo exports match all 118 native player frames and all 219 AAC packets of an independent encode; native waveform checks cover both channels and both transitions. Shaka and dash.js cases are included. Eight ordinary MP4/HLS exports, eight native protocol cases, two previews and isolated installer preparation also pass. The extension XPI is unchanged; install helper 1.9.182 separately. Unqualified configurations do not silently start a complete download.

Con l’estensione 1.13.39 già firmata, l’helper 1.9.182 salva intervalli anche attraverso più periodi DASH nei formati verificati H.264 e AAC LC mono/stereo. Corregge l’audio ai cambi di periodo, un campione perso sui bordi a 44,1 kHz e piccoli errori nei timestamp AAC. Verificati file uniti o separati e salvataggio senza audio con avviso, su Firefox 142/160 in Windows e Linux. Il pacchetto dell’estensione non cambia: aggiorna soltanto l’helper se hai già la 1.13.39. La compatibilità universale non è garantita.

## 1.13.39 + helper 1.9.181 — Legacy HLS selective clipping

Extension 1.13.39 with helper 1.9.181 improves selective clipping from older HLS players, including the verified FluidPlayer/hls.js 0.12.4 path. It keeps native video timing and AAC audio, gathers missing segments even when loading was stopped, and restores the player’s position and loading state. Install both components for these legacy-player corrections. Earlier helpers keep their ordinary source path; universal website support is not claimed.

L’estensione 1.13.39 con l’helper 1.9.181 migliora i tagli selettivi dai player HLS meno recenti, incluso il percorso FluidPlayer/hls.js 0.12.4 verificato. Conserva tempi video e audio AAC nativi, raccoglie i segmenti mancanti anche quando il caricamento era fermo e ripristina posizione e stato del player. Per queste correzioni aggiorna entrambi. Gli helper precedenti mantengono il percorso ordinario; non è garantito ogni sito.

Verified with the compiled helper on Windows Firefox 142/160 and Linux Firefox 160: one-click H.264/AAC exports, native image comparison and preserved markers/playhead. Two distant parts of an original numbered fixture retain all sampled frames without fetching intervening segments. Strict guards still reject real clock gaps, video without random access, advertisements, protected tracks and ambiguous engines. Projects, cuts backup/import and recovery from 1.13.38 remain included. Broader selective-format work continues.

## 1.13.38 — Project preservation and cuts backup

Version 1.13.38 expands the projects archive from 40 to 200 entries without deleting existing work. In **Clip → Project and shortcuts**, use **Save a copy of cuts** for a local JSON containing all ordered ranges, the active part and duration, even when project storage is unavailable. **Load cuts onto this video** explicitly restores those ranges after checking the current video and duration; this file does not include output settings or source identity. Private-window cuts can be exported and imported without creating persistent projects. Existing saved projects retain their export settings. Older matching XVideos drafts can use **Restore onto this video** to reopen the editor without starting a download. If a save fails, its status is shown instead of a misleading success.

La 1.13.38 amplia l’archivio da 40 a 200 progetti senza eliminare quelli esistenti. In **Clip → Progetto e scorciatoie**, usa **Salva copia dei tagli** per creare un JSON locale con tutte le parti ordinate, parte attiva e durata, anche quando Conserva progetto non è disponibile. **Carica tagli su questo video** ripristina esplicitamente gli intervalli dopo aver verificato video corrente e durata: il file non contiene impostazioni di uscita né identità della sorgente. Funziona anche in una finestra privata senza creare progetti persistenti. I progetti già conservati mantengono le impostazioni di esportazione. I vecchi progetti XVideos compatibili possono usare **Recupera su questo video** per riaprire l’editor senza avviare un download. Un salvataggio fallito mostra il suo esito senza conferme ingannevoli.

Verified with actual cuts-file download/import, all-part recovery after reload, and preservation of the original 40 projects on isolated Firefox 142/160 Windows and Firefox 160 Linux. Separate private-mode and real XVideos editor-recovery tests pass; the old-schema draft used there is a controlled fixture. Helper 1.9.180 and source-detection modules are unchanged. The existing long-cut OUT-frame discrepancy of about one frame remains; no recovery of never-recorded closed-page cuts is claimed.

## Extension 1.13.37 / existing helper 1.9.180 — resume older XVideos cuts, 17 November 2026

- Fix a second defect found while qualifying the actual1.13.35→1.13.36 upgrade: old projects retained their cuts/settings, but their page-only asset hash no longer matched the new UUID-bound video, so no resume action was offered.
- Offer explicit Resume on this video only for the exact legacy XVideos binding, same page/audio context and compatible duration/ranges. Keep all original ordered parts and output settings. No automatic reassignment to a different known media UUID.
- Verify actual failed-save recovery from1.13.35 with two parts and custom output settings, without entering new times, plus four negative stored-plan guards. Retain the selected-player HLS recognition from1.13.36 and the existing helper1.9.180.
- Keep existing long-clip boundary and site/format limitations documented below. No new permissions, helper rebuild, cookie-consent change or private-source publication.

## Extension 1.13.36 / existing helper 1.9.180 — XVideos selected-player HLS, 17 November 2026

- Reproduce `SELECTIVE_UNAVAILABLE` with signed 1.13.35 and actual helper 1.9.180: the custom XVideos player was missed and page extraction omitted codec declarations.
- Bind the exact native video, main container and active HLS engine to the page identifier and stable media UUID. Exclude unrelated players, attached ads, fake playback, live and DRM. Signed-token renewal retains cuts; a different media UUID requires confirmation.
- Verify real-site one-click short exports on Firefox 142/160 Windows and Firefox160 Linux with audio/video and native edge-frame comparisons; separately exercise controlled native DOM rival/ad/identity cases. The subsequent upgrade test found that old page-only projects needed the explicit legacy recovery added in1.13.37.
- No new permission, helper build or silent full-video compatibility fallback. The short HLS trace consumes four of65 media segments including probes.
- Keep a known boundary limit visible: a122.419-second request completes with audio/video, duration122.44 and unchanged cuts, but its strict native OUT-frame comparison finds roughly one frame of discrepancy in the unchanged helper path. Frame-exact long-clip boundaries are not claimed.

## Extension 1.13.35 / existing helper 1.9.180 — keep cuts before player response, 17 November 2026

- Fix two defects reproduced in signed 1.13.34: a lost snapshot reply could leave no durable recovery intent with draft autosave off; settings changed during a slow reply could replace the originally requested export settings.
- Preserve all ordered clicked parts and freeze output settings/download mode before requesting the page snapshot. Resume retains the original audio, output grouping, quality, framing and destination after reload without re-entering times.
- Distinguish PLAYER_TIMEOUT / PLAYER_DISCONNECTED from helper failures. Only a verified timeout on the exact same known source can use one automatic retry. Disconnections/uncertain outcomes remain explicit recovery cases.
- Verify late replies do not duplicate output and pending cancellation does not restart. No new permissions, helper rebuild or cookie-consent change.
- The actual reported Pornhub page is still behind its age/consent notice in the isolated browser; that notice was not accepted and its complete export is not claimed verified. Existing site/format and YouJizz IN-frame timing limits remain.

## Extension 1.13.34 / existing helper 1.9.180 — failed-save recovery, 16 November 2026

- Preserve all ordered parts, filename and export settings before native download. Resume save reuses the original intent after editor/default changes or page reload; existing multipart projects and queues survive a signed upgrade.
- Add one opt-out automatic retry for verified recoverable failures on the same selected source. Unknown/changed sources, uncertain interruptions, existing outputs, encoding already begun and separate-file jobs prevent automatic replay. Interrupted work remains available for explicit resume.
- Fix a reproduced false SOURCE_CHANGED when queued cuts differ from the live editor. Alternate cuts require the correct job lock and exact document/player/revision/asset/audio identity.
- Accept small duration refinements during an owned MSE capture only while identity/editor fields remain unchanged and saved cuts stay in bounds. Restore the paused player position after gathering.
- Keep up to 20 private local failure summaries with original times and preparation checkpoints. Clear technical log deletes these without deleting projects. No cookie values, source URLs, titles, local paths, telemetry or new permissions.
- The reported real Pornhub page remains behind its age/terms notice in the isolated browser; complete export of that exact page is not claimed verified. Helper 1.9.180 stays unchanged, including documented YouJizz IN-frame limits. Paused selective-format research is excluded.

## Helper 1.9.180 / existing extension 1.13.33 — Beeg source recovery, 16 November 2026

- Fix a reproduced Beeg HTTP 400 caused by a prefix zero in an API integer id, while retaining the original selected public video id.
- Follow the site's separate play-reference request when metadata no longer contains HLS resources. Verify matching metadata and playlist ids; preserve legacy responses and optional session consent.
- Three real one-click saves pass with the exact Windows/Linux binaries, including the full reported 09:47.832–11:19.498 interval on Windows Firefox 160. Markers and paused player position remain unchanged.
- Seven new API cases, nine parent transport cases, eight signed-addon MP4/HLS exports on Firefox 142/160, eight native cases, two previews and isolated installer preparation pass.
- This is a helper-only update. Signed extension 1.13.33 stays unchanged. Existing encoding/timeline limits remain; paused selective-format research is excluded.

## Extension 1.13.33 / Helper 1.9.179 — YouJizz recovery, 16 November 2026

- Helper 1.9.179 fixes selective recovery from YouJizz: protocol-relative CDN references inherit HTTPS, valid legacy HLS cache hints are accepted and raw network timeouts keep a precise diagnostic. The helper updates separately from the extension. The stricter native IN-frame comparison still shows about two frames of offset on this player; that is not claimed fixed.
- Two real-page one-click exports with the exact Windows/Linux binaries produced 2-second, 48-frame MP4s with audio and unchanged markers. The bounded worker selected three HLS media segments, not the full source. The user's exact network timeout was not reproduced.
- Eight Firefox 142/160 MP4/HLS compatibility exports, eight native cases, two previews and isolated installer checks passed. Twenty-five of 26 inherited HLS cases pass; the same repeated-AES-key expectation fails in the public parent. Fourteen focused new cases pass. The strict native image check remains failed and preserved.
- The addon changes only its version and guided setup links; fifteen other files match signed 1.13.32. No new permissions. Unfinished DASH-period audio work is excluded. Private project sources and workspace archives are not published.

## Extension 1.13.32 / Helper 1.9.178 — selective DASH clocks and EOF, 16 November 2026

- Preserves original DASH packet clocks and the first partial selected frame in qualified H264/AV1/HEVC/VP9 sources, including AAC or Opus audio. Uses verified sample tables, copied-packet checks and decoded-frame witnesses.
- Adds explicit SegmentList URL binding and verifies flat SIDX layouts. Video-only DASH saves with a warning; available audio cannot be silently omitted.
- Fixes maximum OUT rejected when a player exposes 120.010 seconds and its MPD rounds to 120.000. Actual terminal fragments, sample coverage and the observed player end are checked. A wrong player duration or missing audio epoch is still rejected.
- Restores typed M4A/M4V fragments and same-origin script or extensionless segment URLs. Changed manifests and altered local media remain rejected.
- Exact Windows/Linux binaries with signed 1.13.31 pass 23 isolated Firefox exports (142/160), eight native compatibility cases and two preview checks. Ninety-six focused units pass. Independent comparisons verify images and waveform clocks; the maximum VP9/Opus export has 96 images and measured audio displacement of -0.5 ms. The installer passes isolated payload/preparation checks with no personal browser registration.
- Controlled maximum-OUT VP9/Opus export observes 846,033 media bytes including player loading/preroll versus 8,487,727 full-fragment bytes, with segments 10–40 absent. This is a fixture measurement, not a fixed saving promise.
- Extension 1.13.32 changes only its version and helper download links; all 15 other payload files match signed 1.13.31. Update the helper separately. No new permissions. Windows HEVC browser export remains unverified. Other site/format limits remain; private Python and workspace archives remain private.

## Extension 1.13.31 / Helper 1.9.177 — exact packet durations, 16 November 2026

- Fixes omitted H264/AAC packet durations, including the Linux FFprobe 6 B-frame case left open in 1.9.176. Exact sample tables, addresses, sizes, hashes, tracks and clocks establish duration; frame rate is not guessed. Copied and finalized local MP4 tables are verified too.
- Finalizes joined VFR output when the preliminary final-packet duration is absent, avoiding an internal KeyError while retaining frame-count, clock and final duration checks. Missing audio remains a warning; no silent full-source fallback.
- Sixty-two focused units pass. Exact Windows/Linux binaries with signed 1.13.30 pass 16 exports after permanent restart on Firefox 142/160: eight MP4/HLS plus eight normal/B-frame two-part tail exports. Independent comparisons verify 34 presented images and two PCM windows per tail at zero measured displacement. Eight native compatibility cases, two worker preview/export cases and isolated installer checks pass.
- Extension 1.13.31 changes only manifest.version and helper URLs to 1.9.177; fifteen other files match 1.13.30. It receives its own signature/install/restart checks. Update the helper separately for the fixes.
- Controlled Linux Firefox 160 B-frame traffic is 617,643 observed media bytes including loading/rearming versus 6,090,242 full-fragment bytes, with segments 10–40 absent. Saving adds no media requests in that paused test. Buffer/preroll overhead and site/format limits remain; this is not a fixed saving promise. Historical direct-DASH first-frame phase remains open. Private Python sources and workspace archives remain private.

## Extension 1.13.30 / Helper 1.9.176 — selected MediaSource windows, 16 November 2026

- Fixes valid selected intervals rejected solely because unselected H264/AAC packets cross a finite append-window boundary. Complete admitted packets keep the exact observed clock; clipping requires a new random access point. Unknown clocks and incomplete selected video remain rejected.
- Limits local remuxing to the first complete boundary covering OUT, preserving packet/hash checks and avoiding an unselected clipped B-frame reference suffix. Missing audio remains a warning. Selective mode does not silently download the whole source.
- Extension 1.13.30 changes only manifest.version and guided-setup helper URLs to 1.9.176. All fifteen other extension files match 1.13.29. Update the helper separately for the fixes.
- Exact helper binaries qualified with signed 1.13.29 after permanent restart: Firefox 142/160 on Windows/Linux, eight MP4/HLS compatibility exports and four two-part tail exports, plus Windows Firefox 160 B-frame export. Independent image/PCM checks preserve identity and timing. Thirty-two focused units, eight native compatibility cases and two worker preview/export checks pass. Tests use isolated profiles and a verified null audio backend.
- Controlled tail requests skip segments 10–40; initial loading, rearming and preroll still require data beyond exported bytes. Linux FFprobe 6 still rejects the additional B-frame case when packet durations are absent. Historical direct-DASH first-frame phase remains a separate open issue. Synthetic tests do not certify every website.
- Helper 1.9.175 packages were kept local and never published after the additional remux defect was reproduced. No previous public package was overwritten. Private project Python sources remain private.

## Extension 1.13.29 / Helper 1.9.174 — dash.js and native buffer reliability, 16 November 2026

- Adds late capture rearming for uniquely bound supported dash.js VOD players, retaining playback state, source identity and parts after panel reopen.
- Accepts finite MSE append windows only when every observed packet is proved unclipped. Handles repeated MP4 initialization records only after proving they contain no samples.
- Preserves valid captured data after rejected native append/remove calls. Tracks accepted operations queued before earlier completion events in a bounded FIFO.
- The signed direct payload 1.13.28 exports two parts at 0.240–0.880 and 91.240–91.880 seconds on Firefox 142/160, Windows/Linux, after permanent installation and restart. Independent frame and audio checks pass. Catalog 1.13.29 has identical functional files and its own signature/install/restart proof.
- **Update both components for the new path.** No new permissions or automatic full-source fallback. Late dash.js recovery initially requires one clear video track, at most one audio track and no text tracks; website and format limits remain.
- Italiano: corretti cinque casi riprodotti nei player già avviati e nella cattura dei frammenti. Due parti distanti si salvano con un clic e restano alla riapertura. Aggiornare addon e helper174.
- [Verification and package hashes](HELPER-VERIFICATION-1.9.174.md).

## Extension 1.13.27 / Helper 1.9.173 — late players and fragment reliability, 16 November 2026

- Adds late capture rearming for uniquely bound supported hls.js VOD players, including nested open components, while preserving playback position and source identity.
- Fixes false clock rejection of fragmented MP4 initialization records and false missing audio caused by unselected gaps in cached media.
- Repairs out-of-order MP4 fragments only after independently proving packet and timestamp identity. Fixes missing AAC duration metadata from FFprobe 6 without guessing sample lengths.
- Verified one-click export of two parts near a late playhead after panel reopen with the actual signed package and exact Windows/Linux binaries. Independent frame and audio comparisons pass. Firefox signature enforcement, permanent installation and restart pass; MP4/HLS compatibility also passes on Firefox 142/160 with the prior signed extension.
- **Update both extension and helper.** No new permissions. Selective export retains its source/clock checks and does not silently start a full-source download. Local synthetic fixtures do not guarantee every website.
- Italiano: riarmo dei player hls.js compatibili già avviati, clock MP4 corretto e audio conservato fra tagli lontani. Aggiornare estensione e helper insieme; nessuna compatibilità universale promessa.
- [Verification and package hashes](HELPER-VERIFICATION-1.9.173.md).

## Extension 1.13.26 — player detection and panel recovery, 16 November 2026

- Fixes late-start export for supported Video.js players inside open web components, including nested components. Visible-player ambiguity and source identity safeguards remain enforced.
- Fixes a panel reconnect race after quick close/reopen: an obsolete connection can no longer reject a new valid mount. Parts are retained; obsolete tokens and duplicate current mounts remain rejected.
- Verified one-click export, two ranges after reopen and changed-source rejection in isolated Firefox 142/160, plus six actual collection cases. The signed package also exports after permanent install/restart on Windows and Linux; independent frame comparisons pass. Local synthetic fixtures do not certify every site.
- No new permissions. Helper 1.9.172 is unchanged; no helper update is needed if it is already installed.
- Italiano: corretti player nei componenti aperti e riconnessione del pannello, conservando i tagli e i controlli sulla sorgente. Restano i limiti di sito e formato.

## Extension 1.13.25 / Helper 1.9.172 — selective export, 16 November 2026

- Exports qualified MP4/WebM byte windows and supported HLS/DASH segments. Authorized MediaSource tabs can reuse already loaded fragments with bounded temporary local storage and player/source identity checks.
- Preserves fractional IN/OUT frames, VFR transitions and verified end tails. Fixes Linux Opus delay and missing remux audio durations; missing audio saves with a warning.
- Verifies multi-video collection joined/separate exports and eight-part project recovery. Corrects Italian/English error text and guided-setup links.
- Windows setup now validates the exact version-pinned file inventory instead of rejecting the valid 574-file helper package.
- Actual binaries and permanently signed Firefox 142/160 after restart were tested on Windows and Linux. MediaSource output has independent frame/audio comparisons; local fixtures do not certify every website.
- Selective mode does not silently fall back to a complete download. Unsupported cases may require the explicit full-source compatibility setting. Update extension and helper together.
- Italiano: download selettivo più preciso, frammenti già caricati nei player compatibili, audio mancante come avviso, tagli e recupero verificati. Nessuna compatibilità universale promessa.

## Helper 1.9.140 — selective WebM improvements

- Reduces transferred data for some WebM clips, including multiple intervals, when partial responses can be verified as one source snapshot. Some servers still require earlier data or a full download.
- Tested with isolated Firefox 142 and 159, the signed 1.13.19 extension, multiple and overlapping clips, sparse-frame and variable-rate media, source mutation, truncation and cancellation. [Verification](HELPER-VERIFICATION-1.9.140.md).
- Windows installer and portable packages for Windows and Linux are in the [helper release](https://github.com/FlamingFury28/video-clipper/releases/tag/helper-v1.9.140); the Windows installer is not Authenticode-signed.

## Helper 1.9.139 — WebM with distant keyframes

- Reduces data transferred for supported WebM clips when keyframes are far apart, including some selections near the end. Existing source-identity and detected-truncation checks remain in place.
- Verified isolated Firefox 142/159 with signed extension 1.13.19 on Windows and Linux, long-keyframe media, source and binary regressions, multiple parts, cancellation and redirects. [Verification](HELPER-VERIFICATION-1.9.139.md).
- Some servers or formats still require earlier data or a complete download. The helper and Windows installer are not Authenticode signed.

## Helper 1.9.138 — selective WebM ranges

- Reduces data transferred for supported WebM selections, including clips at the start or end and some VP8/Vorbis, silent and delayed-audio files. Source identity is checked across requests and detected truncated media is rejected.
- Verified isolated Firefox 142/159 and signed extension 1.13.19 on Windows and Linux, source and binary regressions, multiple parts, cancellation and redirects. A 30-second public-site sample saved with audio and video; traffic was not measured.
- Some sources still require earlier data or a complete download. The helper and Windows installer are not Authenticode signed. [Verification](HELPER-VERIFICATION-1.9.138.md).

## Helper 1.9.137 — selective WebM and slow sources

- Improves selected WebM exports, including some clips near the end and sources that transfer data slowly. Validated source identity is preserved across requests and redirects.
- Signed Firefox 1.13.19 was tested after permanent installation and restart with helpers on Windows and Linux; local media tests cover multiple parts, changed sources and interrupted transfers. A one-second public-site sample includes audio and video.
- Some servers still require earlier data or a complete download. The Windows installer has no Authenticode signature; compare the supplied SHA-256 checksums.
- Italiano: migliorati alcuni salvataggi WebM, le connessioni lente e i tagli vicini alla fine. Alcune sorgenti richiedono ancora dati precedenti o il download completo.

## Extension 1.13.13 — safer project recovery

Video Clipper 1.13.13 improves project recovery and protects cuts and settings during player changes and automatic saving.

- A delayed restore cannot change a newly selected active part.
- Replacing one of several ranges preserves the earlier composition as a recoverable previous version.
- Re-enabling automatic project saving preserves edits made while it was disabled.
- Applying current export settings after recovery persists both the restored ranges and the settings, including when no draft existed.
- Queue outcome writes retain a bounded retry limit when storage fails; deferred project edits are saved after storage recovers.

The release also includes the recovery and stale-document fixes prepared in 1.13.10. Isolated tests cover Firefox project recovery, Chromium exports and project storage failures. Existing data cannot reconstruct cuts that were already absent. The native helper remains 1.9.3.

Italiano: più protezione per tagli, parte selezionata e impostazioni durante il recupero e il salvataggio dei progetti.

## Extension 1.13.7 — protect and verify project recovery

- Recovery now checks all saved ranges and the active part before reporting success. A document change during a pending save cancels the stale snapshot. Backups retain distinct names and durations, and stale recovery messages clear when a project is removed.
- Before autosave or an explicit save replaces a project with fewer parts, retain the previous composition as a restorable previous version. If storage is full, fail without replacing the saved project. Existing earlier backups are never deleted automatically.
- An isolated Firefox test saved eight distinct ranges, removed a part, and restored all eight from the previous version. Local background tests also cover reopening, failed recovery and full storage. This protects versions available at the time of saving; it cannot recreate already-lost ranges.
- Italiano: se un progetto viene salvato con meno parti, conserva la versione precedente recuperabile. Se l'archivio è pieno, non sovrascrive il progetto. I tagli già assenti dai dati salvati non possono essere ricostruiti automaticamente.

## Helper 1.9.3 — bounded source recovery and Windows setup, 27 October 2026

- When page extraction finds no formats and every observed HLS/DASH manifest returns HTTP 410, retry the same page at most twice. Identity, session scope and DRM checks remain active. If the site keeps the manifests unavailable, the save can still fail and reports HTTP 410.
- The Windows installer retries transient staging-directory move errors for a few seconds; it never overwrites a destination and remains cancellable. The installer is not Authenticode signed.
- Tests include Windows/Linux native compatibility, collection and page recovery, signed Firefox local exports and Chromium integration. Three clean installer preparations and transient, persistent and collision failure tests pass. A short sample from the reported page was saved using helper 1.9.2 with the same logic; the real-page Firefox test was blocked by the site's cookie overlay.
- Italiano: recupero automatico limitato quando i manifest risultano indisponibili con HTTP 410; migliorata l'affidabilita dell'installer Windows. Il successo dipende comunque dal sito.

## Helper 1.9.1 — valid source containers and reliable first Save, 27 October 2026

- Fixes automatic page recovery incorrectly applying encoded-MP4 frame-count requirements to downloaded sources. Valid WebM, Matroska and fragmented MP4 can omit nb_frames. Source video coverage is checked separately; the final encoded MP4 still requires positive frames, valid duration and full video coverage.
- Gives complete MPEG-TS downloads a local MP4 seek index through packet copying. A real fixture reproduced input seeking producing only audio; the indexed path matches decoded-seek pixels and retains strict output checks. No re-encoding is used for indexing, and source/indexed timelines must agree.
- The reported public-page failure and exact interval reproduce VIDEO_OUTPUT_MISSING with helper 1.9.0. Helper 1.9.1 saves that interval on one normal Save with the actual signed/permanent extension 1.13.3 after restart. Output video, audio and duration pass; the user URL, HTML and media are private.
- Nine real-container tests, native compatibility (4), Collection (8) and page-recovery (3) cases per platform pass. MP4/HLS exports pass on Firefox 142/158 Windows and 158 Linux. Three signed first-click container cases pass per platform. Twelve Chromium/native checks pass. Python coverage: 516 cases with six environment skips, including an affected-suite rerun after correcting a fake-media test fixture; unchanged product payload.
- New Windows guided installer and Linux archive contain binary helper 1.9.1 and upstream notices. Installer payload and clean preparation are verified without changing personal registrations. Extension 1.13.3 remains unchanged and Mozilla signed. No new permissions or session access.
- Italiano: corretto il rifiuto di sorgenti valide senza conteggio fotogrammi e il taglio MPEG-TS senza indice. Verificato il caso reale al primo clic. Per questo errore serve aggiornare l’helper alla1.9.1, oltre all’estensione1.13.3 per le correzioni dei player pubblicitari.

## 1.13.3 — explicit advertising markers and embedded players, 27 October 2026

- Fixes three additional failures reproduced with signed 1.13.2: a larger data-ad=true player winning selection, an ad-only child frame blocking main-page recovery, and an advertising marker placed around the frame in its parent document.
- Uses explicit markers and accessible same-origin frame ancestry. Nested frames are bounded to 16 ancestors; inaccessible, cross-origin, opaque and unmarked contexts retain their guards. No size, title or duration guesses.
- Returning from manual to automatic selection applies the same advertisement filter. Adding/removing the parent marker updates eligibility, so a recovered embedded video is not lost permanently. Main-player advertisements remain blocked.
- Ten targeted local DOM/media cases and four native first-click export cases per platform pass. Actual signed/permanent Firefox 158 after restart on Windows and Linux produces the correct film, frames, audio and 1.2-second selection with one normal Save per case. Firefox 142 source exports also pass all four cases. These fixtures are local, not new live-site claims.
- All 102 JavaScript suites, 12 Chromium/native checks, 15 release-tool tests (2 environment skips) and 3 permanent signature/restart checks pass. Only content.js and the manifest version change; helper 1.9.0 and collection evidence are reused after matching unchanged hashes. No new permissions.
- Italiano: corretti altri blocchi del primo salvataggio con player pubblicitari grandi o incorporati e il ritorno alla selezione automatica. Verificati file, fotogrammi e audio; helper invariato.

## 1.13.2 — first-save recovery beside video advertisements, 27 October 2026

- Fixes a reproduced public XVideos case where two sidebar video advertisements made a blob-backed main player appear ambiguous. The first normal Save previously failed before page extraction.
- Recognizes explicit advertising placements and excludes them from automatic selection and page-video uniqueness checks. The fix uses structural advertising markers, not video size, title, duration or media URL guesses. Main-player advertisements remain blocked, including blob-backed players; ordinary multiple-video pages and unmarked neighbors keep their guards.
- Signed permanent 1.13.1 reproduces the failure. The new signed XPI saves the reported public page on one normal Save click; the created MP4 is independently checked for audio and the selected duration. No browser-session sharing or consent changes. The user URL, HTML and clip metadata remain private.
- Six targeted local DOM/media cases, 101 JavaScript suites, 12 Chromium/native cases, 15 release-tool tests (2 environment skips), Firefox 142 native exports and signed/restarted Firefox 158 Windows/Linux collection exports pass. Only content.js and the manifest version change; helper 1.9.0 and its hash-bound tests are reused.
- Italiano: corretto il primo salvataggio bloccato dai player pubblicitari laterali. Il caso reale ora produce la clip con un solo clic; helper invariato, nessun nuovo permesso.

## 1.13.1 — Collection loading and readable file errors, 27 October 2026

- Saved Collection entries now refresh an already-open panel as soon as startup storage loading completes. A paused player no longer leaves restored clips apparently missing. Invalid/unavailable storage is reported without replacing saved data.
- Opening a moved/missing MP4 or an unavailable helper now reports the actual error in Collection. Playback updates preserve the message; a new action or changed collection clears it, and old replies cannot replace the current action.
- Previous signed permanent 1.13.0 reproduces the missing-file feedback failure. Fixed source and signed Firefox Windows/Linux exports verify opaque-player collection, navigation, ordered joined output, identical separate copies, restart persistence and stable missing-file feedback during playback.
- 100 JavaScript suites, 12 Chromium/native cases, 15 release-tool tests (2 environment skips) and bilingual narrow layouts pass. Helper 1.9.0 and content.js are byte-identical; prior 507 Python tests (6 environment skips) and binary evidence are reused by hash. Update only the extension if helper 1.9.0 is installed.
- Italiano: Raccolta visibile dopo un caricamento lento ed errori Apri file leggibili anche durante la riproduzione. Helper invariato, nessun nuovo permesso.

## 1.13.0 — verified page recovery and clips from multiple videos, 27 October 2026

- Fixes the repeated first-click block for a unique visible opaque player. Page recovery starts automatically when appropriate, with a new helper capability gate, unique extraction, known provider/video identity checks and full-duration verification before output publication.
- Missing extractor duration is verified against the downloaded media. Multiple results, incompatible durations, ads, live/DRM media, ambiguous matched configurations and previews remain excluded. Existing X/YouTube identity paths and scoped session choices are retained.
- New Collection saves verified individual MP4s, supports clips from different videos in one tab, ordering, one joined export or separate copies. Hash checks detect changed local files; originals are kept and output names are never overwritten. Storage failure can retry metadata registration without downloading again.
- YouTube page/player IDs must agree before selecting a new video. Full same-site navigation resumes with existing or explicitly granted optional site access; temporary activeTab access expires in Firefox.
- Joined output preserves order, fits the first clip frame without stretching, handles missing audio and avoids cumulative frame-rounding drift. Collection is excluded from private windows.
- Real Firefox 142/158 Windows/Linux exports, signed restart persistence, frame/audio checks, exact separate hashes, 97 JavaScript suites, 507 Python tests (6 environment skips), 12 Chromium/native checks and 12 bilingual narrow-panel layouts verified. Local synthetic media; no universal or authenticated-site success claim.
- Requires extension 1.13.0 and helper 1.9.0. Installer engine and third-party dependencies are unchanged; the helper remains compatible with signed 1.12.13. One isolated installer preparation initially failed with a staging access error; a clean second run of the identical package passed. Cause is not established.
- Italiano: salvataggio diretto dal pulsante con recupero verificato della pagina e nuova Raccolta da video diversi, unita o separata. Aggiornare entrambi i componenti; file originali e consensi conservati.

## 1.12.13 — keep clip parts when the player moves, 26 October 2026

- Fixes a reproduced case where a site moves the same video element into newly created open Shadow DOM components. Candidate cleanup previously ran before discovery, reset the selected parts and could export a default segment instead.
- Follow only already-observed connected videos through reachable open ancestors before cleanup. No whole-document scan, closed-root access or extra permission. Manual selection, busy players and nested open roots keep their identity and ranges; genuinely changed sources still require confirmation.
- Thirteen focused actual-DOM cases pass, including delayed sources, replacement, known/new/nested roots, manual/busy selection, changed sources, closed roots, detached nodes and adoption into another document.
- Old signed 1.12.12 reproduces the wrong export after restart. Firefox 142 source checks and signed permanent/restarted 1.12.13 on Windows/Ubuntu Firefox 158 verify two retained parts and independently check frames, audio, order and duration. Local synthetic media; no authenticated-site claim.
- All 93 JavaScript suites, twelve Chromium/native checks and three signature/install/restart checks pass. Helper 1.8.3 and its Windows/Linux packages are unchanged; existing hash-matched helper/Python evidence is reused.
- Italiano: i siti che riorganizzano il player non azzerano più le parti scelte spostando lo stesso video. Correzione provata con salvataggi reali; nessun nuovo permesso, helper 1.8.3 invariato.

## 1.12.12 + helper 1.8.3 — native Firefox MP4 timing, 26 October 2026

- Fixes a reproduced native Firefox MP4 case where the video track starts after audio. Saving the full range shown by the player could fail with SOURCE_RANGE_INVALID; shorter exports could show earlier frames while audio remained correct.
- A narrowly verified native MP4 timeline is aligned by copying video packets with corrected timestamps. Audio, chosen markers and the existing range tolerance stay unchanged. Manual sources, MSE, other browsers, page extraction, selected audio and ambiguous tracks do not qualify; truly shorter video remains rejected.
- Actual native Firefox duration/decoded frames/audio and independent output checks cover full, partial, joined and separate clips. Windows Firefox 142 and signed permanent/restarted Windows and Ubuntu Firefox 158 pass. No duration getter is overridden and no authenticated-site coverage is claimed.
- Both extension 1.12.12 and helper 1.8.3 are required. The new Windows/Linux binaries retain MP4/HLS compatibility with signed extension 1.12.11. Guided downloads point to the new helper; clean Windows setup and portable video tools are verified.
- All 92 JavaScript suites, 496 Python tests (six environment skips), twelve Chromium/native checks and signature/install/restart checks pass. The private test runner now terminates timed-out owned Windows process trees immediately; this was a test-infrastructure issue, separate from the product correction.
- Italiano: corregge un falso errore di durata e i fotogrammi anticipati negli MP4 nativi Firefox con video e audio che iniziano in momenti diversi. Audio e marcatori restano invariati. Aggiornare sia estensione sia helper; nessun nuovo permesso.

## 1.12.11 — queued clips across multiple tabs, 26 October 2026

- Fixes a queue that could stay waiting when the same video was open in several tabs and the first tab reported an incompatible duration. The old signed 1.12.10 reproduces this in isolated Firefox with real MediaSource duration changes.
- Candidate selection now includes the existing duration and interval checks, so another compatible document can consume the queued intent. Video/audio identity, normal-profile requirements, post-claim checks, captured parts/settings and one export per intent remain enforced.
- Twenty-four focused Firefox/Chromium API cases cover compatible alternatives and rejection of other video/audio, private tabs, invalid players and wrong durations, with automatic draft saving on and off. Twenty audio snapshot/renewal boundary cases also pass.
- All 92 JavaScript suites pass. Native Firefox exports verify frames, audio and joined intervals on Windows 142 and the signed package after restart on Windows/Linux 158. Permanent signature/restart and four Chromium MV3 checks pass. Existing helper evidence is reused unchanged.
- Italiano: una scheda con durata incompatibile non blocca più una clip in coda se un’altra scheda dello stesso video è pronta. Nessun nuovo permesso o aggiornamento helper; resta compatibile la 1.8.2.

## 1.12.10 — preserve ranges during duration recovery, 26 October 2026

- Fixes silent marker truncation when a player temporarily reports a shorter duration. Active and inactive parts retain their original intervals; the old signed XPI reproduces the loss with real MediaSource duration changes in Firefox.
- Saving waits while any part is outside the duration, then recovers automatically when compatible metadata returns. Source revisions invalidate pending snapshots. A real video replacement still requires its existing confirmation.
- Explicit confirmation can adapt intervals to a source that remains shorter. Reset is not offered for an initial interval outside the current duration.
- Eight focused native/Video.js DOM cases and three actual Firefox MediaSource/native MP4 cases per tested browser cover active ranges, inactive parts, recovery and explicit confirmation. Exact signed 1.12.10 passes after restart on Windows and Ubuntu Firefox 158; Firefox 142 passes on the same functional source bytes. Exported frames, audio and intervals are verified.
- All 89 JavaScript suites have passing evidence: 88 in the full run and one successful repeat after a local browser navigation buffer error. Four Chromium MV3 checks and three signature/permanent/restart checks pass. Existing helper evidence is reused by hash; helper 1.8.2 needs no reinstall.
- Italiano: i marcatori non vengono più accorciati silenziosamente se il player cambia durata. Sono protette anche le parti non selezionate; al ritorno della durata corretta il recupero è automatico. Nessun nuovo permesso.

## 1.12.9 / helper 1.8.2 — protect existing output files, 26 October 2026

- Helper 1.8.2 fixes a race where another application's file replacing the output reservation could be overwritten, or deleted after a failed final move. A verified file now commits atomically without replacing an occupied name.
- Keeps collision suffixes, separate-part ordering/rollback and cancellation after successful publication. The fault was reproduced in helper 1.8.1 source on a real temporary Windows filesystem before the fix.
- Real Windows/Linux binaries pass concurrent exports, foreign-file and empty-reservation preservation, Unicode titles and separate parts. The full Windows Python run passes 489 tests with six environment skips; eight targeted publication cases pass on each OS.
- Extension 1.12.9 changes only the two Guided setup download URLs and manifest version. No new permissions, source/player changes or session access. The already signed 1.12.8 also works with the new helper.
- The exact 1.12.9 XPI and helper pass MP4/HLS exports after permanent restart on Windows Firefox 142/158 and Ubuntu Firefox 158. Installer payload verification and isolated setup with verified portable tools pass. Upstream dependencies/notices are unchanged.
- Italiano: il nuovo helper evita sovrascritture o eliminazioni di file estranei durante la pubblicazione della clip. Aggiornare il programma desktop per ricevere la correzione; la nuova estensione aggiorna i download della guida, senza nuovi permessi.

## 1.12.8 — durable queue cancellation, 26 October 2026

- Fixes a cancelled queued clip resuming after a browser restart when its cancellation record encountered a temporary storage failure.
- Recovers cancellation metadata automatically through bounded retries. Pending cancellation blocks the queue; a message explains when to wait before closing the browser. No cancelled export is restarted.
- Preserves known completed results and the real terminal acknowledgement of active native jobs, including completion winning a cancellation race.
- Reproduced in signed 1.12.7 before the fix. Eight targeted Firefox/Chromium cases, 87 JavaScript suites and signed native MP4/restart checks on Windows and Linux pass. No new permissions; helper 1.8.1 is unchanged.
- Italiano: l'annullamento della coda recupera da solo un errore temporaneo di registrazione e resta valido dopo riavvio. Gli esiti nativi restano autorevoli; nessuna reinstallazione helper necessaria.

## 1.12.7 — explicit queue resume without draft autosave, 26 October 2026

- Fixes explicitly queued clips left idle after the selected player/audio returns or the browser restarts when automatic draft saving is off.
- Separates queue context discovery from draft persistence/restoration. Captured ranges and output remain attached to the queued intent; no automatic drafts are written or restored while the option is off.
- Keeps selected media/audio, duration, private-tab, source and session-consent guards. A finished or uncertain interrupted intent is not automatically replayed.
- Verified before the fix in signed 1.12.6, ten targeted Firefox/Chromium cases, 86 JavaScript suites and real MP4 exports after permanent restart on Windows and Linux. Helper 1.8.1 is unchanged.
- Italiano: la coda esplicita riparte anche con Conserva automaticamente il lavoro disattivato, senza salvare o ripristinare bozze. Intervalli e impostazioni catturati restano validi; media/audio diversi, finestre private e durate incompatibili rimangono esclusi.

## 1.12.6 — queue outcome recovery, 26 October 2026

- Fixes a queue item stuck Running after a completed native export when its completion record could not be written. The visible status reflects the real result.
- Retries terminal metadata at 1, 5 and 30 seconds, without replaying the native export. New queue claims wait for a durable outcome. A later successful project operation also commits pending results and resumes the queue.
- Preserves interrupted/no-auto-replay behavior after a worker/browser restart. English and Italian explain pending records. No new permissions or helper update; helper 1.8.1 is unchanged.
- Verified in the older signed XPI before the fix, 12 Firefox/Chromium durability/concurrency/restart cases, 84 JavaScript suites and real signed Firefox MP4/restart checks on Windows and Linux.
- Italiano: recupera automaticamente gli errori temporanei di registrazione della coda senza esportare di nuovo le clip concluse. Stato reale visibile, tentativi limitati e recupero anche da una successiva operazione sul progetto. Dopo riavvio i lavori incerti restano interrotti; helper 1.8.1 invariato.

## 1.12.5 — Firefox update guidance, 26 October 2026

- Replaces the blocked XPI update link with a local two-step guide to Firefox’s add-on manager. The Mozilla catalog is a separate link; the guide also works without a successful optional GitHub check.
- Chrome and Edge receive their own ZIP instead of a Firefox XPI. English and Italian messages distinguish GitHub releases from Mozilla catalog availability.
- Verified signed permanent upgrade from 1.12.2 and restart with settings retained. No new permissions or helper reinstall; helper 1.8.1 is unchanged.
- Italiano: aggiornamento guidato dal gestore Firefox, nessun XPI aperto dal contesto dell’estensione. Catalogo separato, ZIP corretto per Chrome/Edge, guida disponibile anche senza esito GitHub. Impostazioni conservate e helper 1.8.1 invariato.

## 1.12.3 — embedded player reconnects, 26 October 2026

- Fixes a reproduced editor lock after an iframe player reconnects during a native export. The player stays pinned, the active job reclaims its token on the new port, and completed/orphaned locks are released safely after success, cancellation or error.
- Handles a retry made while disconnected and a video removed during saving. Source renewal follows the verified same-document connection; document/player/job guards and audio/range checks remain enforced. Another document cannot receive the old job’s token.
- Verification: 82 JavaScript suites, including 11 added lifecycle scenarios and the existing Save ownership cases; five failures reproduced with the old signed 1.12.2 in Firefox, then five corrected real-port/native MP4 cases with subsequent saves. Firefox 142 checks and signed installation/restart evidence are recorded in the verification metadata. Test-only DevTools listeners target the selected iframe port without changing the extension payload.
- No helper rebuild, new permissions, external requests or session-consent changes. Helper 1.8.1, installers and upstream notices are reused unchanged.

## 1.12.2 — selected media identity, 26 October 2026

- Fixes a reproduced X identity error when one post reuses the same player, blob URL and duration for another video. The previous media’s cached/manual sources are discarded and the interval remains pending confirmation for a different video.
- URL tokens and cover changes for the same media item still renew normally. No extra requests, permissions, session access or helper update. Helper 1.8.1 and its verified Windows/Linux packages are reused unchanged.
- The old signed 1.12.1 package reproduces the error with controlled X/CDN replies and actual Firefox/native exports. The corrected payload passes 82 JavaScript suites, including 87 existing X cases and six new identity/cache/manual/renewal cases. Real Firefox 142/158 checks cover replacement with and without a poster; signature-enforced installation/restart evidence is recorded with the delivered XPI. Fixtures do not establish universal or authenticated live-X compatibility.

## 1.12.1 + helper 1.8.1 — reliable Unicode filenames, 26 October 2026

- Fixes a final-publication failure reproduced on the old Linux helper: emoji, accented and non-Latin titles exceeded the filesystem’s UTF-8 filename limit after range/part metadata was added. Complete names now fit UTF-8 and UTF-16 limits, including collision suffixes. Existing clips are preserved; normal filenames retain their form.
- The extension previews the naming contract advertised by the helper. Read-only capability checks are shared, cached and bounded; an absent or slow helper keeps the editor usable, and stale player requests are rejected.
- Helper 1.8.1 binaries and guided Windows installer verified; no extraction, session-consent, permission or encoding changes. Upstream dependencies/notices are reused because their versions are unchanged.
- Verification: 480 Python tests (6 environment skips), 81 JavaScript suites, 7 exact-binary cases on each OS, signed Firefox MP4/HLS exports after restart on Windows 142/158 and Linux 158, a Unicode-named clip with preview/file equality from the signed 1.12.1 editor, 3 signature/install/restart checks and 4 Chromium MV3 language cases.
- Developer diagnostics now recognize nested localization catalogs and report changed/extra files correctly. Release and installer builds retain version/hash guards.

## 1.12.0 — English and guided helper setup, 26 October 2026

- Full English and Italian interface with automatic browser-language selection and a persistent manual choice. Includes editor, settings, history, projects, diagnostics, consents and crop controls; original user/video data remains unchanged.
- First install opens guided setup. New Windows x64 installer embeds the unchanged helper 1.8.0, prepares a stable per-user folder and browser connection, reuses healthy video tools or verifies a pinned vendor FFmpeg download. No administrator access, Python installation or manual PATH edits. Existing helper 1.8.0 users can keep it.
- Local translation only, no translation service, no new extension permissions. Installer updates are separate from Mozilla extension updates. Linux retains its verified binary archive and system FFmpeg requirement.
- Verification: 80 JavaScript suites, release-package integrity checks, real Firefox language/setup/crop/export checks, clean portable-tool setup with PATH isolated, corrupt archive/payload rejection and actual per-user Firefox registration. Signature/restart verification is recorded with the signed package.

## 1.11.1 — public Mozilla catalog, 26 October 2026

- Approved and publicly downloadable from [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/video-clipper-in-out-mp4/). Replaces catalog 1.4.7 with the current trim/crop/audio/separate-file features.
- Only `manifest.version` changes from verified direct release 1.11.0. All ten functional files match byte for byte; helper 1.8.0 is unchanged. Existing functional evidence is reused by payload equality. The new signed XPI also passes permanent installation, signature enforcement and restart checks in isolated Firefox 158.0.1.
- Store listing: clearer English/Italian name and summary, benefits-first description, original icon and three actual-extension screenshots with localized captions. Helper requirements and supported platforms are visible before installation.
- The approved 1.11.0 direct/GitHub distribution remains available. Current catalog status supersedes the historical 1.4.7 statements below. Installation guide and privacy version scope are updated.

## 1.11.0 + helper 1.8.0 — current direct distribution (26 October 2026)

The [signed GitHub release](https://github.com/FlamingFury28/video-clipper/releases/tag/v1.11.0) replaces 1.4.6 as the latest public direct download. It includes the verified 1.11.0 extension and separate helper 1.8.0 binaries for Windows and Linux x86_64. Intermediate direct releases developed since 1.4.6 are included in this cumulative update.

- Rectangular crop over the original page player; Original/free, phone 9:16, 16:9, 1:1 and 4:5 without stretching. Export volume 0–200% or remove audio; optional controls and remembered settings. Watermark applied after cropping.
- Multiple parts can become one MP4 or separate numbered files; one source acquisition, ordered intervals, no overwriting existing results.
- Firefox browser-theme palette, native light/dark fallback in other browsers, customizable editor shortcuts and browser commands, one settings page for checking published extension/helper updates.
- Cumulative improvements: local watermark, filename sources/templates/defaults, separate history, output profiles, projects/queue, privacy-preserving diagnostics and bounded recovery of expired sources.
- Fixes cover X post/media identity, direct-source matching, visible/embedded player selection, same-video URL renewal, selection locking during save, queue/cancellation races and private-history persistence. Matching and range validation remain enforced.
- Verified packages: Firefox permanent signed XPI, Chromium unpacked ZIP, Windows helper ZIP, Linux x86_64 helper TAR.GZ and SHA-256 list. No project Python source archive is published.
- Verification: 79 JavaScript suites; 474 Python tests (6 environment skips); 33 signed Firefox functional cases; 9 signature/restart checks; 16 binary checks; 24 Chrome/Edge cases. Controlled media and isolated profiles; not a guarantee for all live sites.

La 1.11.0 è firmata e approvata per distribuzione diretta unlisted/Self. Il catalogo listed resta alla **1.4.7, approvata**, separata e priva delle nuove funzioni. Le vecchie voci sotto descrivono gli stati storici al momento dell'invio, non lo stato corrente. Aggiornare l'XPI non aggiorna l'helper: per tutte le funzioni usa 1.11.0 / 1.8.0. [Installazione](INSTALLAZIONE.md) · [Privacy aggiornata](PRIVACY.md).

## 1.4.7 — catalog submission; manifest version only

- Inviata al solo catalogo Mozilla (listed); stato verificato **Awaiting Review**, validazione con **0 errori e 0 avvisi**. [Submission AMO](https://addons.mozilla.org/en-US/developers/addon/video-clipper-in-out-mp4/versions/6610420), accessibile all'autore.
- Cambia esclusivamente `manifest.version` da 1.4.6 a 1.4.7. I dieci file funzionali coincidono byte per byte con la 1.4.6; nessuna modifica a funzionalità, permessi o helper.
- L'helper resta **1.4.3**, nella [release GitHub 1.4.6](https://github.com/FlamingFury28/video-clipper/releases/tag/v1.4.6). Le prove della coppia 1.4.6/1.4.3 sono riutilizzate dopo il confronto dei payload.
- La **1.4.6 unlisted resta Self / Approved**, con distribuzione diretta GitHub attiva. Non è stata creata una nuova release GitHub né sostituito l'XPI firmato.
- Il numero 1.4.7 è stato autorizzato per il catalogo dopo il rifiuto AMO del numero 1.4.6 già esistente. L'invio non attesta la pubblicazione o l'approvazione del catalogo.

## 1.4.6 — published signed extension + verified helper 1.4.3

La [release GitHub v1.4.6](https://github.com/FlamingFury28/video-clipper/releases/tag/v1.4.6) distribuisce l'estensione firmata Mozilla **1.4.6**, l'helper Windows **1.4.3**, il pacchetto completo e gli hash SHA-256. Le istruzioni di installazione correnti sono in [INSTALLAZIONE](INSTALLAZIONE.md). La firma è per distribuzione diretta unlisted; il catalogo listed rimane un flusso separato.

- Migliora il riconoscimento Vidstack e i cambi di stato del player, compresi pubblicità, dirette e contenuti cifrati.
- Migliora trasporto HLS/DASH, mantenimento della traccia audio identificata, gestione degli header e degli errori transitori.
- Verifica la copertura temporale della traccia video MP4 prima di pubblicare il risultato; migliora le anteprime e i montaggi quando l'audio termina prima del video.
- Conserva taglio singolo e unione ordinata di più intervalli dello stesso video, con riordino facoltativo e anteprima della sola parte selezionata.
- Verificati gli hash di tutti i file del pacchetto, XPI firmato e helper. Riutilizzate le prove già registrate di installazione permanente/riavvio, esportazioni con XPI firmato su Firefox 142.0 (3 casi) e 158.0.1 (6 casi), 4 controlli nativi e 34 test v3/refresh del binario. Ricontrollata la risposta nativa del binario 1.4.3 estratto dallo ZIP.
- Aggiornare entrambi i componenti. Python, yt-dlp, EJS e Deno sono inclusi; FFmpeg/ffprobe con libx264/AAC restano separati.
- Le prove locali non attestano ogni sito reale. DRM, dirette e shadow DOM chiuso restano esclusi.

## Cronologia delle verifiche prima della pubblicazione GitHub 1.4.6

Le indicazioni seguenti su asset mancanti e descrizione Mozilla obsoleta descrivono le verifiche precedenti a questa pubblicazione. Per download e installazione valgono i collegamenti correnti sopra.

Stato verificato il 22 ottobre 2026. Le voci storiche descrivono il loro contesto; per installare valgono [README](README.md) e [INSTALLAZIONE](INSTALLAZIONE.md).

## Verifica aggiuntiva degli artefatti — 2026-10-22

- Conservati gli stati AMO e i requisiti helper documentati nella [verifica precedente](https://github.com/FlamingFury28/video-clipper/commit/fcd7230891952809081efd801569a2da1e2e1a38). La successiva lettura pubblica del link XPI 1.4.5 ha restituito HTTP 404; il codice di tale versione e le pagine AMO autenticate non sono stati riesaminati in questa verifica aggiuntiva.
- Scaricati direttamente ZIP Windows e XPI GitHub 1.4.1: hash conformi ai checksum pubblicati, hash dell'eseguibile helper conforme a `PRODUCT.json` incluso, XPI nello ZIP identico all'asset separato.
- Verificati nel manifest GitHub 1.4.1 versione, ID estensione e Firefox minimo 142.0; nelle preferenze il pulsante è **Verifica configurazione**. Corretta l'etichetta nelle istruzioni.
- Il codice 1.4.1 controlla `multi-part-export-v1` per l'unione; alcuni altri messaggi di aggiornamento citano ancora helper 1.4.0. La distribuzione documentata resta la coppia 1.4.1/1.4.1.
- Nessuna nuova prova completa di esportazione in Firefox. L'assenza di un download pubblico della 1.4.5 in questa lettura non dimostra un ritiro da Mozilla.

## 1.4.6 — Mozilla direct distribution approved; helper 1.4.3 required

- Il [gestore AMO](https://addons.mozilla.org/en-US/developers/addon/video-clipper-in-out-mp4/versions/) mostra **Self / Approved**; è la versione diretta approvata più recente osservata.
- Le [note AMO](https://addons.mozilla.org/en-US/developers/addon/video-clipper-in-out-mp4/versions/6609239) richiedono helper **1.4.3**.
- Nessuna release GitHub 1.4.6 o asset helper 1.4.3 è stato trovato nella verifica. L'approvazione non prova la pubblicazione nel catalogo né la disponibilità del pacchetto Windows su GitHub.

## 1.4.5 — Mozilla direct distribution approved; helper 1.4.2 required

- Approvazione automatica comunicata il 22 ottobre 2026 alle 18:21 circa, ora italiana. AMO registra la versione come **Self / Approved**, non come versione pubblicata nel catalogo.
- Le [note AMO](https://addons.mozilla.org/en-US/developers/addon/video-clipper-in-out-mp4/versions/6609010) documentano identità del contenuto selezionato, ulteriori adattatori dei player, ricerca facoltativa delle sorgenti, contesti di sessione Firefox isolati e verifica della sorgente. Queste indicazioni non certificano tutti i siti.
- Le note richiedono helper **1.4.2**. Nel relativo [XPI approvato](https://addons.mozilla.org/firefox/downloads/file/5153129/video_clipper_in_out_mp4-1.4.5.xpi) il controllo del percorso v3 rifiuta helper 1.4.1 con `HELPER_UPDATE_REQUIRED`.
- L'helper binario della release GitHub 1.4.1 dichiara capacità v3 ma fallisce tale controllo. Il confronto di artefatti e capacità non è una nuova prova completa di esportazione in Firefox con la coppia mista. Nessun helper 1.4.2 è stato trovato nelle release GitHub.
- I percorsi pubblici legacy presenti nel codice non consentono di dichiarare la coppia estensione 1.4.5 / helper 1.4.1 pienamente compatibile.

## 1.4.2 — catalog submission awaiting review

- Il [gestore AMO](https://addons.mozilla.org/en-US/developers/addon/video-clipper-in-out-mp4/versions/) mostra **AMO / Awaiting Review**, con validazione senza errori né avvisi. La revisione non risulta conclusa.
- La pagina del prodotto, vista dall'account dell'autore, avvisa che l'inserzione non è pubblica. Non interpretare l'email della 1.4.5 come approvazione della 1.4.2 listed.

## 1.4.1 — multiple intervals in one MP4; published GitHub distribution

- [Release pubblicata il 22 ottobre 2026](https://github.com/FlamingFury28/video-clipper/releases/tag/v1.4.1), con **VideoClipper-1.4.1-signed.xpi**, **VideoClipper-1.4.1-Windows.zip** e **VideoClipper-1.4.1-SHA256SUMS.txt**.
- Unione di più intervalli dello stesso video in un MP4 nell'ordine dell'elenco, anche sovrapposti o ripetuti; riordino facoltativo, annullamento e cronologia della composizione.
- Anteprima della sola parte selezionata e salvataggio singolo conservati.
- La distribuzione richiede entrambi i componenti **estensione 1.4.1 / helper 1.4.1**. Python, yt-dlp, EJS e Deno sono inclusi; FFmpeg/ffprobe con libx264/AAC restano nel PATH.
- La release documenta installazione permanente e riavvio con firma Firefox attiva, esportazione singola e unione con il binario, ordine video/audio, durata e riproduzione fino alla fine. Prove su media sintetici locali, non certificazione di ulteriori siti.

I dettagli delle versioni intermedie non sono ricostruiti per supposizione.

## 1.3.1 — historical public AMO submission

Video Clipper 1.3.1

- Saves from the selected player's media sources first, avoiding another video from a page with several players. Page extraction is used only when the video can be identified unambiguously.
- Adds Video.js public-API source discovery alongside JW Player and X/Twitter support; improves linked players, dynamically loaded/nested frames, about:blank and srcdoc documents.
- Keeps Search for other videos available while a player is selected, preserving the selected range during the search.
- Adds optional Firefox session use per site. It is off by default, asks for the displayed domains and cookie permission, uses the tab's cookie store and the top-level site's partition, and can be revoked in settings. Only consent is saved; the scoped cookies are sent to the local export job and its temporary cookie file is cleaned up after success, failure or cancellation.
- Introduces a compact editor with readable timestamps, reachable preview/save/cancel actions, collapsible settings/history and visible completed-file actions.
- Automatically repairs timestamps on Enter or leaving the field: clamps to the video duration and IN/OUT bounds, carries excess seconds/minutes, rounds milliseconds and restores the last valid value for ambiguous text. Corrections are explained and range changes can be undone.

IMPORTANT: MP4 export now requires Windows helper 1.3.0 or later and FFmpeg/ffprobe with libx264/AAC. Updating the extension does not update the helper. Updated helper and instructions: https://github.com/FlamingFury28/video-clipper/releases/tag/v1.3.1

Firefox 142+; interface in Italian. Compatibility was checked with synthetic MP4/HLS/DASH media and the actual extension in isolated Firefox. Additional live sites remain unverified. DRM, live streams and closed shadow roots are unsupported.

---

Video Clipper 1.3.1

- Il salvataggio prova prima le sorgenti del player selezionato, evitando di scegliere un altro filmato nelle pagine con più video. L'estrazione della pagina è usata solo quando identifica il video senza ambiguità.
- Aggiunge il recupero delle sorgenti tramite le API pubbliche di Video.js, accanto a JW Player e X/Twitter; migliora i video dentro link, i frame dinamici e annidati e i documenti about:blank/srcdoc.
- Cerca altri video resta disponibile con un player selezionato e conserva l'intervallo durante la ricerca.
- Aggiunge la sessione Firefox facoltativa per sito, disattivata inizialmente. Richiede il consenso ai domini mostrati e ai cookie, specifica archivio della scheda e partizione del sito principale ed è revocabile nelle impostazioni. Nelle preferenze resta solo il consenso: i cookie selezionati vanno al job locale e al suo file temporaneo, ripulito dopo successo, errore o annullamento.
- Ridisegna il pannello come editor compatto: timestamp leggibili, anteprima/salvataggio/annullamento raggiungibili, impostazioni e cronologia richiudibili e azioni del file salvato direttamente disponibili.
- Corregge automaticamente i timestamp con Invio o all'uscita dal campo: limita durata e confini IN/OUT, riporta secondi/minuti in eccesso, arrotonda i millisecondi e ripristina l'ultimo valore valido quando il testo è ambiguo. Spiega la correzione e permette di annullare le modifiche all'intervallo.

IMPORTANTE: per esportare MP4 serve ora l'helper Windows 1.3.0 o successivo, oltre a FFmpeg/ffprobe con libx264/AAC. Aggiornare l'estensione non aggiorna l'helper. Helper aggiornato e istruzioni: https://github.com/FlamingFury28/video-clipper/releases/tag/v1.3.1

Firefox 142+; interfaccia in italiano. Verificati media sintetici MP4/HLS/DASH e l'estensione reale in Firefox isolato. Gli ulteriori siti reali restano da verificare. DRM, dirette e shadow DOM chiuso non sono supportati.

## Historical release notes


## 1.2.2 — signature pending

- Shows visible cross-origin embedded domains when no video is accessible.
- Adds a direct user-click request for one chosen player host, followed by another detection attempt.
- Handles denial/retry and rejects stale work after tab, activation or player changes.
- Keeps existing required permissions; host grants are optional and remain revocable in Firefox.
- Validated with 250 Python tests (248 passed, 2 Windows privilege skips), 31 JavaScript suites and a synthetic JW-style iframe fixture on two origins. The live video of a particular website has not been exported by these tests.

Historical status recorded for 1.2.2: signature was pending and 1.2.0 was then the latest downloadable signed release. These statements do not describe current availability or compatibility with later extensions.

Video Clipper 1.2.0

- Detects HTML5 videos inside open shadow DOM components, including nested components and roots created after activation.
- Fixes preview completion when OUT is the end of a looping video; restores the previous playback position and state.
- Makes player selection, command feedback and activation more reliable when videos, frames or tabs change during pending operations.
- Improves movable/resizable dock gestures, fullscreen transitions and iframe alignment for borders, padding and internal navigation.
- Preserves preference drafts, confirms successful writes and supports retries after failures. Improves local history, clipboard feedback and keyboard focus.
- Improves local export validation, Windows filenames, resolution limits, cancellation, progress reporting and temporary-file handling.

The Windows distribution now includes a compiled helper with Python and dependencies. FFmpeg/ffprobe remain a separate requirement.

---

Video Clipper 1.2.0

- Rileva video HTML5 nei componenti con shadow DOM aperto, anche annidati o creati dopo l’attivazione.
- Corregge la fine dell’anteprima quando OUT coincide con la fine di un video in ripetizione; ripristina posizione e stato precedenti.
- Migliora selezione del player, esiti dei comandi e attivazione quando video, frame o scheda cambiano durante operazioni in attesa.
- Migliora trascinamento e ridimensionamento del pannello, passaggi a schermo intero e allineamento degli iframe con bordi, padding o navigazione interna.
- Conserva le bozze delle preferenze, conferma la scrittura riuscita e permette di riprovare dopo un errore. Migliora cronologia locale, copia dei percorsi e focus da tastiera.
- Migliora verifica dell’esportazione locale, nomi Windows, limiti di risoluzione, annullamento, avanzamento e gestione dei temporanei.

La distribuzione Windows include ora un helper eseguibile con Python e dipendenze. FFmpeg/ffprobe restano necessari separatamente.
