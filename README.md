# RIS Download Helper

A lightweight Chrome extension for researchers who frequently download RIS citation files and want to keep them organized without changing the behavior of other downloads.

## Features

- Routes downloads with a `.ris` filename into the `RIS/` subfolder of Chrome's default download directory.
- Preserves Chrome's normal handling of other file types.
- Prevents filename conflicts by assigning unique names to duplicate files.
- Does not send data to external servers.

## Installation

1. Download this repository as a ZIP and extract it, or clone it with Git.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the folder containing `manifest.json`.

## Optional: Open citations with EndNote on macOS

1. In Finder, select a downloaded RIS file and choose **Get Info**.
2. Under **Open with**, select EndNote and click **Change All**.
3. Download a RIS file from a trusted academic source. In Chrome's download list, enable **Always open files of this type**, if available.
4. Test a RIS download and another file type (e.g., PDF). If desired, keep **Ask where to save each file before downloading** enabled in Chrome's download settings.

The extension only determines the suggested download path. Automatic opening, file association, and whether a save dialog appears depend on Chrome, the operating system, and browser policies. The extension does not bypass security warnings or explicit Save As dialogs.

## Privacy and permissions

The extension uses Chrome's `downloads` permission to determine filenames. It does not access page contents, send information to an external server, or delete existing files. It leaves incognito downloads and files without a `.ris` extension unchanged.

## Limitations

- Files with extensions such as `.enw` or `.txt` are not handled.
- Browser and operating system behavior may vary; the original release has not been verified end-to-end in Chrome and EndNote.
- The extension popup and original detailed instructions (`README.txt`) are in Korean.

## Uninstall

Go to `chrome://extensions/` and remove RIS Download Helper. Chrome auto-open settings and operating-system file associations must be reverted separately if desired.
