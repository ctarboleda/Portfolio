# Portfolio

A plain HTML site. Nothing to install or build.

## Put it online

1. Open `github.com/ctarboleda/Portfolio` (it must stay **public**).
2. Choose **Add file > Upload files** and drag in everything inside this folder (not the folder itself). `index.html` must sit at the top level.
3. Commit, then open **Settings > Pages** and set the source to **Deploy from a branch**, `main`, `/ (root)`.
4. After a few minutes the site is at `https://ctarboleda.github.io/Portfolio`.

A computer is easier than a phone for the upload step.

## Change the words

Edit `content.js`. Text in `[brackets]` shows in grey until you replace it and remove the brackets.

## Add or move pictures

Upload pictures next to `index.html`, then edit two lists in `content.js`:

- `spread` is the collage. `x`, `y` and `w` are percentages of the page width, so change them to move or resize a picture.
- `projects` is what opens when a picture is tapped.

File names must match exactly. `Ramps.JPG` and `ramps.jpg` are different files on GitHub. Export iPhone HEIC photos as JPG first. Aim for 2000 px on the long side and under 500 KB.

## Before sharing it

- Add the live address to the marked spot in `index.html`, so shared links show a preview picture (`christian-arboleda-portfolio-preview.jpg`).
- The site asks search engines not to list it. To be found on Google, delete the `noindex` line in `index.html`.
- The site and repository are public. Leave out home address, phone number, school schedule, and other people's faces unless they agreed. Phone photos can also carry location data, so remove it when exporting.

The typeface is Host Grotesk (license in `LICENSE.txt`).
