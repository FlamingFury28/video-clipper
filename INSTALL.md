# Install Video Clipper for Firefox

[Italiano](INSTALLAZIONE.md) · [Install for Firefox](https://addons.mozilla.org/firefox/addon/video-clipper-in-out-mp4/?utm_source=github.com&utm_medium=referral&utm_content=install-en)

Install Video Clipper in desktop Firefox, then use **Guided setup** to download the matching helper for your computer. The helper is the free program that creates your MP4.

## Windows — recommended

1. Install [Video Clipper from Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/video-clipper-in-out-mp4/?utm_source=github.com&utm_medium=referral&utm_content=install-en). Its first-run page opens **Guided setup**. You can reopen it from Settings at any time.
2. In **Guided setup**, download the Windows x64 installer, open it and click **Install**. Leave Firefox selected. [Manual downloads and checksums](README.md#downloads).
3. Return to the **Guided setup** tab. When it shows that the desktop helper is ready, open the [eclipse demo](https://flamingfury28.github.io/video-clipper/) and click Video Clipper in the Firefox toolbar. In the extension, set IN to 0:07 and OUT to 0:13, then save. Your first six-second MP4 goes to `Downloads/Clips` unless you selected another folder.

The installer works for the current Windows account, under its local Programs/VideoClipper folder. It needs no administrator access or separate Python installation. It registers the helper automatically and preserves previous helper files. If browser registration fails, the previous connection is restored.

Installed FFmpeg/ffprobe and encoders are reused when healthy. Otherwise, leave **Prepare video tools automatically if missing** checked: the installer downloads about 105 MB directly from gyan.dev, verifies the exact size and SHA-256, then prepares tools beside the helper. No PATH changes or manual extraction. The original vendor download and license remain in the installed folder. If you decline the download, both tools and libx264/AAC must already be available.

The installer is not Authenticode signed. Download it from this repository and compare [SHA-256 checksums](README.md#downloads). It does not bypass Windows security controls. If setup fails, keep its exact error code. A failed helper check or incomplete package is different from a failed tools download; use the displayed details when choosing what to retry. Keep a working old helper folder until the replacement is verified.

If Video Clipper was open during setup, close and reopen its panel. Reopen Firefox if it retains an old helper connection. The installer does not close the browser or modify its profiles.

## Language

In **Settings → General → Language**, choose **Automatic**, **Italiano** or **English**. Automatic follows the browser UI language: Italian for Italian locales, English otherwise. The choice applies immediately and is retained. Video titles, custom names, paths and site content are preserved.

## Linux x86_64

Download the Linux archive from **Guided setup** or the [manual downloads](README.md#downloads). Extract it in full to a permanent folder and run `./installa-helper.sh firefox` as the user running Firefox. Do not use sudo for helper registration. Provide FFmpeg and ffprobe with libx264/AAC through your system's package manager, then return to **Guided setup** in Firefox. It checks the connection automatically when you return to the tab.

Moving the helper folder requires registration again. Keep the bundled files together. Snap/Flatpak browser access to the native helper has not been verified.

## Chrome and Edge

Extract the [Chromium extension ZIP](https://github.com/FlamingFury28/video-clipper/releases/download/v1.13.13/VideoClipper-1.13.13-Chromium.zip) to a stable folder. In `chrome://extensions` or `edge://extensions`, enable developer mode and **Load unpacked** that folder.

On Windows, choose Chrome/Edge in the guided helper installer. Registering Firefox alone does not connect the other browsers. The portable helper can also register with `VideoClipperHelper.exe --install --browser chrome` or `--browser edge`. This separate Chromium build is older than the Firefox release; the new Firefox MediaSource capture is not claimed for it. No Chrome Web Store or Edge Add-ons publication is claimed.

No verified helper package is currently provided for macOS, Android or iOS.

## First save and troubleshooting

Choose the intended video, mark IN and OUT, preview, then save. In **Clip → Export**, choose joined/separate output, format, crop and audio. Choose a language and naming rules in Settings.

If the helper, video tools or output folder need attention, return to **Guided setup** and read the connection status. **Diagnostics** checks the selected player and optional permissions, and exports a report without cookie values, source URLs, video titles or local paths. For a site that needs authentication, enable optional per-site session access only in the browser context where you are logged in. Advanced source search is a separate permission.

Do not delete a registered helper folder before a replacement works. For portable installations, the package includes installation-status and rollback commands. Clearing history removes references, not saved clips. Read [Privacy](PRIVACY.md) and the compatibility limits in [README](README.md).
