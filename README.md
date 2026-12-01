<img src="assets/video-clipper.svg" width="72" height="72" alt="">

# Video Clipper for Firefox

Save part of a web video as an MP4. Mark the start and end in the player, preview the cut and save it on your computer. You can also join moments from several videos or crop the frame for a vertical clip.

Try a cut before installing. Choose any whole-second interval from a 20-second eclipse animation and download the resulting MP4. [Try the demo](https://flamingfury28.github.io/video-clipper/) · [Prova in italiano](https://flamingfury28.github.io/video-clipper/it/).

**[Install Video Clipper for Firefox](https://addons.mozilla.org/firefox/addon/video-clipper-in-out-mp4/?utm_source=github.com&utm_medium=referral&utm_content=readme)** · [Guida in italiano](INSTALLAZIONE.md)

For Firefox 142 or newer on Windows x64 or Linux x86_64. Exporting an MP4 requires the free desktop helper. The extension and helper run without a Video Clipper account or subscription.

## Save your first clip

[Watch the 28-second Firefox tutorial](https://flamingfury28.github.io/video-clipper/how-to-trim-video-in-firefox/) · [Guarda come tagliare un video in Firefox](https://flamingfury28.github.io/video-clipper/it/come-tagliare-video-firefox/).

1. Add the extension to Firefox. **Guided setup** opens the first time.
2. On Windows, [download the desktop helper](https://github.com/FlamingFury28/video-clipper/releases/download/helper-v1.9.218/VideoClipper-Helper-1.9.218-Windows-Setup-r2.exe), leave Firefox selected and click **Install**. It checks for FFmpeg and downloads it if needed. On Linux, download the helper from **Guided setup**, extract it and run `./installa-helper.sh firefox`. Return to the Firefox setup tab. It checks the connection automatically. [Full setup instructions](INSTALL.md).
3. Open a supported video and click Video Clipper. For example, to keep the 15 seconds from 02:10 to 02:25, set IN to 02:10 and OUT to 02:25. Preview the selection, then click **Save**.

[![Marking the start and end of clips in the Video Clipper editor](https://addons.mozilla.org/user-media/previews/full/435/435255.png?modified=1793015258)](https://addons.mozilla.org/firefox/addon/video-clipper-in-out-mp4/?utm_source=github.com&utm_medium=referral&utm_content=editor-preview)

## Downloads

These downloads work with Firefox extension **1.14.19** and **1.14.20**.

| Package | Download |
| --- | --- |
| Windows x64 | [Guided installer (r2)](https://github.com/FlamingFury28/video-clipper/releases/download/helper-v1.9.218/VideoClipper-Helper-1.9.218-Windows-Setup-r2.exe) · [Portable ZIP](https://github.com/FlamingFury28/video-clipper/releases/download/helper-v1.9.218/VideoClipper-Helper-1.9.218-Windows.zip) |
| Linux x86_64 | [Helper archive](https://github.com/FlamingFury28/video-clipper/releases/download/helper-v1.9.218/VideoClipper-Helper-1.9.218-Linux-x86_64.tar.gz) · [Linux setup](INSTALL.md#linux-x86_64) |
| Helper verification | [Windows installer SHA-256](https://github.com/FlamingFury28/video-clipper/releases/download/helper-v1.9.218/VideoClipper-Helper-1.9.218-Windows-Setup-r2.exe.sha256) · [Other package checksums](https://github.com/FlamingFury28/video-clipper/releases/download/helper-v1.9.218/VideoClipper-Helper-1.9.218-SHA256SUMS.txt) |
| Firefox offline installation | [Mozilla-signed XPI and checksum for 1.14.19](https://github.com/FlamingFury28/video-clipper/releases/tag/v1.14.19) |
| Chrome and Edge | [Separate unpacked Chromium build and instructions](INSTALL.md#chrome-and-edge) |

## Work with several clips

Mark each interval and preview it. Save the parts as one video or as separate numbered MP4s. To combine scenes from different videos, choose **Add to collection** for each selection. Open **Collection** to put them in order and export the result.

For a vertical video, draw a rectangle over the player and choose 9:16. You can also keep the original frame, adjust or remove audio, add a watermark or save the cut points as a project.

## Compatibility and privacy

Support depends on the player and source. Video Clipper handles compatible HTML5, MP4, WebM, HLS and DASH video. Selective mode retrieves the parts it needs when the source supports it. DRM-protected video and live streams are unsupported. Linux needs system FFmpeg and ffprobe. Snap/Flatpak integration is unverified. Desktop helper packages are available for Windows x64 and Linux x86_64.

Clips are processed locally. The source website or CDN supplies the media. Sharing a signed-in session is optional and can be revoked per site. [Privacy](PRIVACY.md) · [Changes](CHANGELOG.md) · [Third-party notices](THIRD-PARTY-NOTICES.md) · [Report a problem](https://github.com/FlamingFury28/video-clipper/issues).
