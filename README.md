# South Hills Casino Night · 2027

This static tour uses seven perspective decoration concepts. The original floor-plan image is packaged unchanged. It carries a May 16, 2026 footer and is used as the layout reference for the 2027 project. Pins indicate the selected station on that plan. Photo hotspots connect related concepts and do not encode measured camera headings or sightlines.

## Run locally

Serve this folder with any static HTTP server. For example, run `python3 -m http.server 8000` here and open `http://localhost:8000/`. The viewer has no backend, account, build step, or runtime dependency.

## Deploy to GitHub Pages

1. Unzip the download and place the contents of its top-level folder at the root of a GitHub repository. Keep the `assets/` folder beside `index.html`.
2. In **Settings → Pages**, under **Build and deployment**, choose **Deploy from a branch**. Pick `main` and **/(root)**, then save.
3. Open the Pages URL displayed by GitHub. All site assets use relative paths and work under a repository subdirectory.

## Assets and layout

`manifest.js` documents image filenames, native pixel dimensions, perspective projection, initial crop, connected locations, and image-relative inspection and navigation coordinates. The room and floor-plan images were recovered from the earlier Casino Night project. The ballroom and centerpiece concepts came from the project’s separately saved renderings. The [club’s event page](https://www.ridgleacountryclub.com/default.aspx?p=dynamicmodule&pageid=407440&ssid=334372&vnf=1) is an architecture and room reference.

The dance floor, banquet tables, DJ stage, seating counts, registration, prom court, buffet, ice cream and photo booth can be reviewed on the original floor plan. Some details in the concepts differ from the plan. Use the plan and committee-approved specifications for installation. Decoration dimensions needing measurement and prices needing quotes are identified in each inspection.

## 360° asset requirements

To produce the venue-accurate version, obtain authorized stitched 2:1 equirectangular captures from Ridglea, ideally 8192 × 4096, with compass alignment, unambiguous plan locations and adjacent sightlines. Start with the foyer, ballroom threshold, dance floor center and DJ stage. Expand with photos of the exterior, both sides of the arch, registration, prom court, left and right seating, banquet tables, Founders entrance and interior, cocktail and beverage areas, both buffet stations, ice cream, dessert, photo booth entry and backdrop, and prizes. Capture the installed decor when possible. Use true equirectangular projection with an open-source panoramic viewer and preserve the perspective mode for devices without WebGL. This project currently implements the perspective mode.

## Verification

Desktop Chrome browser automation verified first render, seven floor-plan stops, current-position state, all 15 directed scene links, inspection media, previous/next, zoom/reset, expand and guide controls. No app-origin console errors were found in normal browsing. The browser's own extension logged unrelated errors. No physical iPad or iPhone Safari test was performed.

Narrow portrait and landscape layouts were verified at 390 × 700 and 680 × 390 using Chrome frames. The same checks verified relative paths from a nested URL, failure and retry behavior for a missing image, and retention of the last valid scene. Keyboard pan and the automatic guided advance also passed. Physical touch and Safari remain unverified.
