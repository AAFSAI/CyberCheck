# How to give CyberGuidePost to business users

Business users never need to see GitHub or any code. CyberGuidePost is a single web page. Pick whichever of these suits you.

## Option 1: send them one file (works today)

1. Download `cyberguidepost.html` from the `dist` folder (or use the copy RMAT sends you).
2. Email it, put it on a USB stick, or share it from OneDrive, Google Drive or Dropbox.
3. The user double-clicks the file. It opens in their normal web browser (Edge, Chrome, Safari or Firefox) and works with no internet connection.

Their answers and ticks are saved in that browser on that computer. Nothing is sent anywhere.

## Option 2: a web link anyone can open (one-off set-up, about 5 minutes)

GitHub can host the page for free as a normal website.

1. In the CyberGuidePost repository on GitHub, go to **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and select **Save**.
3. After a minute or two the page is live at `https://aafsai.github.io/CyberCheck/`. Send users that link.

Free GitHub accounts can only publish Pages from a public repository. Because CyberGuidePost is open source under AGPL-3.0, making the repository public is expected.

## Option 3: your own website

Copy `dist/cyberguidepost.html` onto any website (for example an RMAT, association or council site) and link to it. No server code or database is needed.

## Keeping copies up to date

When the checklists or links change, rebuild the single file with `node tools/build-single-file.mjs` and send or upload the new `dist/cyberguidepost.html`. A web link (option 2 or 3) updates for everyone at once, so it is the better choice once you have more than a handful of users.
