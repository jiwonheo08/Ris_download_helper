'use strict';
document.getElementById('downloads').addEventListener('click', () => chrome.tabs.create({url:'chrome://downloads/'}));
document.getElementById('settings').addEventListener('click', () => chrome.tabs.create({url:'chrome://settings/downloads'}));
