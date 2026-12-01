# Installare Video Clipper per Firefox

[English](INSTALL.md) · [Installa per Firefox](https://addons.mozilla.org/it/firefox/addon/video-clipper-in-out-mp4/?utm_source=github.com&utm_medium=referral&utm_content=install-it)

Aggiungi Video Clipper a Firefox per computer. Al primo avvio, apri il collegamento al programma per il tuo sistema nell’**Installazione guidata**. Questo programma gratuito crea il file MP4 sul tuo computer.

## Windows — percorso consigliato

1. Installa [Video Clipper dal catalogo Mozilla](https://addons.mozilla.org/it/firefox/addon/video-clipper-in-out-mp4/?utm_source=github.com&utm_medium=referral&utm_content=install-it). Al primo avvio si apre **Installazione guidata**, raggiungibile anche dalle impostazioni.
2. In **Installazione guidata**, scarica il programma per Windows x64. Aprilo, lascia Firefox selezionato e premi **Installa**. [Download manuali e impronte SHA-256](README.md#downloads).
3. Torna alla scheda **Installazione guidata**. Quando Firefox indica che il programma desktop è pronto, apri la [demo dell’eclissi](https://flamingfury28.github.io/video-clipper/it/) e fai clic su Video Clipper nella barra di Firefox. Dentro l’estensione imposta IN a 0:07 e OUT a 0:13, poi salva. Trovi il primo MP4 di sei secondi in `Downloads/Clips`, salvo che tu abbia scelto un’altra cartella.

Il programma prepara una cartella stabile nell’account Windows, sotto Programs/VideoClipper, e registra l’helper per i browser scelti. Non servono privilegi amministrativi, Python o configurazioni manuali del PATH. I file dell’helper precedente vengono conservati; se la registrazione non riesce, viene ripristinato il collegamento precedente.

Se FFmpeg, ffprobe e gli encoder necessari sono già disponibili e funzionanti, vengono riutilizzati. Altrimenti lascia selezionato **Prepara automaticamente gli strumenti video mancanti**: vengono scaricati circa 105 MB da gyan.dev, verificati per dimensione e SHA-256 e preparati accanto all’helper. L’archivio originale e la licenza restano nella cartella installata. Se rifiuti il download, gli strumenti con libx264/AAC devono essere già disponibili.

L’installer non ha una firma Authenticode separata. Scaricalo da questo repository e confronta le [impronte SHA-256](README.md#downloads). Non aggira i controlli di Windows. Se l’installazione fallisce, conserva il codice esatto: un controllo tecnico dell’helper o un pacchetto incompleto richiedono una verifica diversa da un download degli strumenti non riuscito. Usa i dettagli mostrati per scegliere cosa riprovare. Conserva un’eventuale vecchia cartella funzionante finché la nuova è verificata.

Se il pannello era aperto, chiudilo e riaprilo. Riavvia Firefox solo se mantiene il vecchio collegamento all’helper. L’installer non chiude il browser e non modifica i profili personali.

## Lingua

In **Impostazioni → Generali → Lingua**, scegli **Automatico**, **Italiano** o **English**. Automatico segue la lingua del browser: italiano per le lingue italiane, inglese negli altri casi. Il cambio è immediato e viene conservato. Titoli dei video, nomi personalizzati, percorsi e testo del sito restano intatti.

## Linux x86_64

Scarica l’archivio Linux dall’**Installazione guidata** o dai [download manuali](README.md#downloads). Estrailo interamente in una cartella permanente ed esegui `./installa-helper.sh firefox` come utente del browser, senza sudo. FFmpeg e ffprobe con libx264/AAC devono essere disponibili tramite il sistema. Torna alla scheda **Installazione guidata** in Firefox. Il collegamento viene verificato automaticamente quando torni sulla scheda.

Se sposti la cartella, registra di nuovo l’helper. Conserva insieme tutti i file estratti. Il collegamento con browser Snap/Flatpak non è verificato.

## Chrome ed Edge

Estrai lo [ZIP Chromium](https://github.com/FlamingFury28/video-clipper/releases/download/v1.13.13/VideoClipper-1.13.13-Chromium.zip) in una cartella stabile. Da `chrome://extensions` o `edge://extensions`, attiva la modalità sviluppatore e carica la cartella come estensione non pacchettizzata.

Nel programma di installazione Windows seleziona anche il browser scelto. La registrazione per Firefox da sola non basta. In alternativa, l’helper portatile accetta `VideoClipperHelper.exe --install --browser chrome` oppure `--browser edge`. Questa build Chromium separata è precedente alla release Firefox: il nuovo recupero MediaSource di Firefox non è dichiarato per questo ZIP. Non è dichiarata la pubblicazione negli store Chrome/Edge.

Per macOS, Android e iOS non è ancora disponibile un pacchetto helper verificato.

## Uso e problemi

Seleziona il player giusto, imposta IN/OUT, guarda l’anteprima e salva. In **Clip → Esportazione** puoi scegliere file unito/separati, formato, ritaglio e audio. Le regole per il nome e la lingua sono nelle impostazioni.

Se il programma desktop, gli strumenti video o la cartella richiedono attenzione, torna in **Installazione guidata** e leggi l’esito del controllo automatico. **Diagnostica** verifica player e permessi e salva un rapporto senza valori dei cookie, URL delle sorgenti, titoli o percorsi locali. Se un sito richiede l’accesso, concedi la sessione facoltativa solo nel contesto del browser dove sei autenticato. La ricerca avanzata richiede un consenso separato.

Non eliminare la cartella registrata dell’helper prima di aver verificato la sostituzione. Il pacchetto portatile comprende comandi di verifica installazione e ripristino. Svuotare la cronologia elimina i riferimenti, non le clip. Leggi [Privacy](PRIVACY.md) e i limiti di compatibilità nel [README](README.md).
