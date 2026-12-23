'use strict';
// Only handle actual .ris filenames, not URL guesses or other file types.
// Chrome's per-type auto-open setting handles whether a save dialog is shown.
chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  const name = String(item.filename || '').split(/[\\/]/).pop();
  if (!name || !/\.ris$/i.test(name) || item.incognito) {
    suggest();
    return;
  }
  suggest({filename: `RIS/${name}`, conflictAction: 'uniquify'});
});
