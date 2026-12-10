# 🚫 X No Ads

**X No Ads** is a userscript that hides promoted posts and in-feed ads on X (Twitter), logged in or logged out. Fewer ads, more of the posts you care about! 🎉

Useful for anyone who wants a cleaner timeline without installing a full browser extension.

## ✨ Features

- 🏠 Hides ads between posts in the home timeline, search and post pages.
- 🌍 Detects the ad label ("Ad", "Promoted", "Annuncio") and its translations (English, Italian, Spanish, French, German, Portuguese, Polish, Czech, Japanese, Korean, Chinese).
- 🔄 Also checks posts loaded while you scroll.
- 👤 Works logged in and logged out, on `x.com` and `twitter.com`.
- 🪶 Lightweight: no external libraries, no settings, no panel.

## 🚀 Installation

1. 🧩 Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey.
2. 📦 Install the script from [Greasy Fork](https://greasyfork.org/it/scripts/610189-x-no-ads), or open the file [`x-no-ads.user.js`](https://raw.githubusercontent.com/bartopanzer/x-no-ads/main/x-no-ads.user.js) of this repository and confirm the installation.
3. 🎯 Open [x.com](https://x.com): ads are hidden automatically.

New to userscripts? Follow the [Tampermonkey documentation](https://www.tampermonkey.net/documentation.php).

## ⭐ Support

Like it? Leave a rating or review on [Greasy Fork](https://greasyfork.org/it/scripts/610189-x-no-ads) and give the repository a star on GitHub. It helps other people find the script. 💙

## 🔒 Privacy

- 🚫 No data is collected, stored or sent anywhere.
- 🏠 The script only runs in your browser, on `x.com` and `twitter.com`.
- 📦 No external servers and no remote libraries.

## ⚠️ Limits

- X changes its page structure often, so some ads may slip through until the script is updated.
- Only ads with a label or ad tracking are hidden. Suggestions such as "Who to follow" are kept.
- Not an official product and not affiliated with X.

## 🐞 Bug reports

Open an [issue on GitHub](https://github.com/bartopanzer/x-no-ads/issues) or write on [Greasy Fork](https://greasyfork.org/it/scripts/610189-x-no-ads). If an ad is not hidden, open the browser console (F12) and check that `[X No Ads] script loaded` appears, then attach the HTML of the ad's `cellInnerDiv` element. 🙏

## 📜 License

MIT.

## 📝 Changelog

### 0.1

- First release: hides promoted posts and in-feed ads on X, logged in or logged out.
