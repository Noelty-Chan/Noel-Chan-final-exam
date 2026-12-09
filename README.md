# Noel

Noel is a responsive, outer-space themed landing site with project cards, an interactive authentication panel, and NASA space photography. Its visual style uses a near-black olive background, pale lime accents, Manrope typography, and Cormorant Garamond italic accents.

## Run locally

Serve the folder over HTTP so the browser can load the Firebase ES modules:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The page uses Google Fonts and the Firebase JavaScript SDK from their CDNs, so those resources require an internet connection.

## Features

- Responsive layout tuned for desktop (1920px), tablet (1019px), and mobile (500px), with navigation and project-grid adjustments at smaller breakpoints.
- The mobile projects grid displays three rows in a single column.
- Eyebrow labels and the projects heading’s “View all projects” link have been removed; its title now sits below the olive divider.
- Full-width Orion Nebula hero photograph with a dark gradient rising from the bottom.
- Project cards with Mars, Saturn, and Moon photography; project details overlay the imagery, and each “Explore the story ↗” link sits in a full-width strip below its image with a lime bottom border. Clicking a card or link opens a centered details dialog without requiring authentication. The dialog supports keyboard opening, Escape, backdrop click, and a close button.
- Small star-shaped glints trail the mouse cursor on devices with a fine pointer; the effect is disabled when reduced motion is preferred and on touch devices.
- Interface cards, panels, dialogs, inputs, and controls use square corners.
- Firebase Authentication UI for email/password account creation and login, Google popup sign-in, and password reset. The header login button and page CTA buttons were removed; signup is available through text links, and the **Log in** tab is in the auth panel.
- Footer with the Noel logo, Instagram/YouTube/LinkedIn icons in warm off-white (`#F0EFE8`), copyright, and “Stay curious. Look Up.” Desktop uses separate centered rows; mobile groups the logo and right-aligned social icons on the first row, with copyright and motto on the second.
- Lime-underlined “Let’s Connect ↗” call to action that matches the project-link styling.
- A reusable vector logo in `noel-logo.svg`.

## Project files

- `index.html` — page structure, project content, dialogs, and authentication panel.
- `style.css` — responsive layout, color palette, image treatments, and component styles.
- `main.js` — Firebase Authentication, auth panel behavior, mobile navigation, and project dialogs.
- `noel-logo.svg` — the space-themed Noel logo as a single vector graphic.
- `assets/` — local NASA photographs used in the hero and project cards.

## Firebase setup and known issues

The Firebase Web app configuration is in `main.js`. It identifies the project as `final-exam-noel-chan`, although the initial prompt named `noel-chan-final-exam`. The supplied Web app config was used; confirm this is the intended Firebase project before deploying.

Enable **Email/Password** and **Google** providers in Firebase Authentication, and add the local or hosted domain to Firebase Authentication’s authorized domains. Those console settings could not be verified from this workspace. Firebase Hosting deployment configuration is also not present yet (`firebase.json` and `.firebaserc` are absent), despite “Add Firebase Hosting” appearing in one requested commit message.

Other issues encountered during development:

- The installed Firebase CLI (15.35.0) requires Node.js 20 or later, while the available Node.js version is 16.5.0. The CLI could not inspect the Firebase project settings.
- An extra Firebase initialization snippet in `main.js` redeclared existing module constants and prevented the module from loading. It was removed while implementing project dialogs.
- GitHub rejected pushes containing the local private commit email (GH007). The unpublished commits were amended to use the account’s GitHub noreply email.
- A push initially failed because the sandbox could not resolve `github.com`; retrying with network permission succeeded.
- Social icons currently link to the platform homepages because Noel-specific social profile URLs were not provided.

## Image credits

- Orion Nebula — [NASA Science](https://science.nasa.gov/image-detail/orion-nebula-xlarge_web/), NASA/ESA, M. Robberto, and the Hubble Space Telescope Orion Treasury Project Team.
- Mars panorama — [NASA/JPL](https://www.jpl.nasa.gov/images/pia26644-nasas-perseverance-rover-at-falbreen/), NASA/JPL-Caltech/ASU/MSSS.
- Saturn — [NASA Photojournal](https://science.nasa.gov/photojournal/staring-at-saturn/), NASA/JPL-Caltech/Space Science Institute.
- Moon — [NASA Science](https://science.nasa.gov/3d-resources/apollo-11-view-of-the-moon/), Johnson Space Center.

## Codex prompt log

The following user prompts guided the site’s creation and revisions. Minor whitespace and capitalization have been normalized for readability.

1. “Create a website that's responsive across desktop (1920px), tablet (1019px) and mobile (500px), includes an authentication page and has outer space theming across the website.”
2. “Connect site to Firebase project `noel-chan-final-exam`.”
3. “Consolidate existing .js files & name it `main.js`.”
4. “Push changes to GitHub & name commit `Create Initial Content & Add Firebase Hosting`.”
5. “Rename header navigation links to `Projects`, `About us` & `Contact us`.”
6. “Rename site to `Noel` & include copyright in the footer.”
7. “Update CSS to include” the specified near-black green, deep olive, warm off-white, muted grey, pale lime, and olive-grey border palette, plus a black gradient over the purple hero image.
8. “Update CSS to include” Manrope/Inter for body, headings, and navigation, and Cormorant Garamond/Georgia for italic accents.
9. “Push & sync changes to GitHub & name commit `Update Styling & Javascript`.”
10. “Create dialog boxes function when you click on homepage articles.”
11. “Remove log in button in the header.”
12. “Remove `coordinate coord-one`, `art-caption`, `coordinate coord-two`, `hero-proof`, `scroll-cue` & `stats`.”
13. “Update branding so that the logo is space-themed, that incorporates the name `Noel` & matches the site's current styling.”
14. “Convert brand logo to single vector graphic.”
15. “Replace images with large space-themed photography and a black gradient at the bottom of the hero.”
16. “Remove `community-stat`.”
17. “Remove span text `Made for the ones who look up` in footer & update footer so that there are 3 rows, one for the brand logo, one for three social media icons (instagram, youtube & linkedin) & one for the copyright & motto `Stay curious. Look Up.`”
18. “Push & sync changes to GitHub & name commit `Update Styling & Add Images`.”
19. “Create a `README.md` file & document Codex prompts used to create site, site features & the issues that occurred during the creation process.”
20. “Update styling so that content column has thin, low-contrast olive borders & dividers.”
21. “Update styling so that it includes a large, lightweight hero headline; lime italic serif for emphasis.”
22. “Update desktop layout so that project cards use a two-column image-and-text layout, with small uppercase labels and understated arrow links.” (Requested again later as the layout was refined.)
23. “Rename mission cards to projects & update dialog windows so that it’s centered & no longer asks for authentication.”
24. “Create animation for the hamburger menu in the mobile & tablet versions of the site so it transitions between a ‘close’ icon & ‘burger menu’ icon.”
25. “Update project cards grid in desktop version so that there are 2fr x 2fr with the last project card occupying to 2fr.”
26. “Remove Buttons & the accompanying styling.” The follow-up clarified: “call-to-action buttons.”
27. “Update header navigation so that it’s aligned right while the brand logo remains on the left side.” (Requested again later.)
28. “Remove `community-orb`.”
29. “Remove hamburger menu from tablet version & match its header styling with desktop version.”
30. “Update Tablet version of the project cards grid so it's 1 row & 3 columns.”
31. “Remove ‘Start your journey’ text link & replace it with existing ‘Explore Projects’ in hero section.”
32. “Replace play icon in ‘Explore Projects’ text link with `↗`.”
33. “Update styling so that `mission-info` & `card-top` text is placed on top of the project `mission-photo`.”
34. “Replace all mentions of ‘missions’ with ‘projects’.”
35. “Update styling so that font can be no smaller than 13px.”
36. “Update styling so that project cards don’t have a border.”
37. “Update project card `↗` link so that it includes ‘Explore the story’ text next to it & has bottom border that uses the existing green colour in the text.”
38. “Move project arrow link so that it's underneath the project image and the bottom border matches the width of the card.”
39. “Replace ‘Find your people’ with ‘Let's Connect’ & match the `cta-link` styling to the project arrow styling.”
40. “Update footer styling in mobile version so that it's two rows & social media icons are moved to the top row and aligned right similar to header navigation.”
41. “Update styling so that social media icons colour are `#F0EFE8`.”
42. “Update styling to remove rounded corners.”
43. “Create starry glitter trailing effect behind the cursor as the user move it across the site.”
44. “Update mobile version grid so that there are 3 rows and 1 column.”
45. “Remove `eyebrow`.”
46. “Remove text link in section heading ‘Go where curiosity takes you.’”
47. “Move section heading to underneath the divider.”

