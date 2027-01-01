# Dirty Little Habits

Track your time and habits by growing a greenhouse. Every task is a potted plant: keep up with it and it grows, ignore it and it dries out.

- Timers or simple done / not done, with daily, weekly and monthly goals
- A notebook with each plant's growth, a log of every entry and a list for today
- Prizes with your own rules, each with a random prop to place in the greenhouse
- A new painted pot every day, and a warehouse to keep them in

## Your data

Everything is stored in your browser on this device. Nothing is sent anywhere.
Open **All tasks → Backup, export and import** to pick a backup folder, save a copy, or bring one in on another device.

## Works offline

Nothing is loaded from the internet. After the first visit the service worker (`sw.js`) keeps a copy, so the app opens with no connection.
It can be installed to your home screen (browser menu → **Install app** / **Add to Home Screen**).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `sw.js` | Offline copy and updates. Always upload it together with `index.html` |
| `manifest.json` | Name and icons for installing |
| `icon-*.png`, `apple-touch-icon.png` | Home screen icons |
