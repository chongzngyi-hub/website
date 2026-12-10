# Cinematic Team Website Template

A multi-page, editable static website template for GitHub Pages.

## Files
- `index.html` — homepage
- `team.html` — profile cards and click-to-open profile modals
- `activities.html` — activities and milestones
- `problems.html` — problem / solution sections
- `gallery.html` — photo gallery, lightbox, browser-only photo preview upload, YouTube embed
- `styles.css` — shared design and responsive layout
- `script.js` — menu, scroll reveals, profile popups, gallery
- `images/` — replace the placeholder photos with your own

## Add your own photos
Upload your pictures into the `images` folder, then edit the `src="images/..."` path in the relevant HTML page. Keep filenames simple (e.g. `team-day.jpg`). If you use a different filename, update the HTML path too.

## Add a YouTube video
In `gallery.html`, replace `VIDEO_ID` in:
`https://www.youtube.com/embed/VIDEO_ID`
with the ID from your YouTube link. For example, in `https://www.youtube.com/watch?v=AbCd123`, the ID is `AbCd123`.

For a video file stored in your repo, replace the iframe with:
```html
<video controls poster="images/video-cover.jpg">
  <source src="videos/our-video.mp4" type="video/mp4">
</video>
```
Create a `videos` folder and upload the MP4 there. Large videos can make a GitHub repository slow or exceed its file limits, so hosting video on YouTube or another video service is usually better.

## Gallery upload note
The “Add photos to preview” button selects photos from your device and adds them to the gallery only in your current browser session. It does NOT commit files to GitHub or permanently publish them. For permanent publication, upload the images to `images/` in the repository and add/update gallery entries in `gallery.html`.

## Publish with GitHub Pages
1. Upload all files and the `images` folder to your repository.
2. In the repository, open Settings → Pages.
3. Select “Deploy from a branch”, branch `main`, folder `/ (root)`, then Save.
4. Wait for the Pages build, then visit your configured Pages URL or custom domain.

## Customise
Search each HTML file for placeholder names and text, then replace them. Keep the shared `styles.css` and `script.js` files in the same root folder.
