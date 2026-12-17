UPU LAGOS BRANCH — OFFLINE PHOTO GALLERY WEBSITE
=================================================

IMPORTANT: THIS REBUILD PUTS EVERY IMAGE FILE IN AN IMAGE FOLDER AND EVERY DISPLAYED IMAGE SOURCE IN AN HTML <img> TAG.
There is NO content.js image list and no JavaScript-managed photo collection.

1. OPEN THE WEBSITE
-------------------
- Extract the UPU-LAGOS-GALLERY-REBUILT folder.
- Open the folder.
- Double-click index.html.
- The site runs locally in a modern browser. Bootstrap CSS and JavaScript are included locally.
- No internet connection is required.

2. WHERE TO PUT YOUR PHOTOGRAPHS
--------------------------------
assets/images/awardees/       Award recipient portraits
assets/images/executives/    Excos / executive portraits
assets/images/events/        Event and ceremony photographs
assets/images/sliders/       Hero and other slider photographs
assets/images/flyers/        Event flyers and promotional designs
assets/images/gallery/       General union photo gallery
assets/images/testimonials/  Member portrait photographs
assets/images/chairman/      Chairman message portrait
assets/images/logo/          Official UPU logo

3. HOW TO CHANGE ANY PICTURE — NO JAVASCRIPT EDITING
----------------------------------------------------
Example: change the first awardee portrait.

A. Copy your new portrait into:
   assets/images/awardees/

B. Open index.html in Notepad, VS Code or another text editor.

C. Search for this image tag:
   <img src="assets/images/awardees/awardee-01.svg" alt="Portrait of award recipient one">

D. Change ONLY the src value to your image filename, for example:
   <img src="assets/images/awardees/chief-ada-okafor.jpg" alt="Chief Ada Okafor">

E. Save index.html and refresh the browser.

The picture is controlled by the HTML image tag. You can change it from ANY section, slider or card by changing that section's own img src path. If the same photo appears in two places, change both image tags separately.

4. HOW TO REPLACE A SLIDER IMAGE
--------------------------------
Find the slider section in index.html and replace the src on the relevant <img> tag.
For example:
   <div class="hero-slide"><img src="assets/images/sliders/hero-01.svg" alt="...">

Put your new photo in assets/images/sliders/ and change the src to its filename.
Do the same for the awardee slider, executives slider and events slider. The slider code only moves the HTML slides; it does not contain image filenames.

5. HOW TO ADD ANOTHER AWARDEE / EXECUTIVE / EVENT
-------------------------------------------------
Copy an existing card block in index.html, paste it beside the other cards, and update:
- The image src path in its <img> tag.
- The alt text.
- The person's/event's name and caption.
- The award category or role.

For an awardee card, search for: class="person-card".
For an executive slide, search for: class="executive-card".
For an event slide, search for: class="event-card".
For a gallery tile, search for: class="gallery-tile".

6. IMAGE TIPS
-------------
- Awardees and executives: use clear portrait photos (JPG, JPEG, PNG or WebP).
- Events: landscape photographs work best.
- Flyers: use the original flyer file; it is displayed with object-fit: contain to avoid cropping.
- Use sensible filenames without unusual symbols, e.g. awardee-john-doe.jpg.
- Keep the images inside the relevant assets/images subfolder.
- If a picture does not appear, check spelling, file extension and folder path.

7. BRANDING AND WORDING
-----------------------
- The UPU logo is in assets/images/logo/upu-logo.jpg.
- Most website wording can be changed directly in index.html.
- Vision, mission, code of conduct, history and chairman's message are clearly marked as editable placeholders. Replace them with approved UPU content before publishing.

8. OFFLINE LIBRARIES
--------------------
- Bootstrap 5.3.6 CSS: assets/vendor/bootstrap/css/bootstrap.min.css
- Bootstrap 5.3.6 bundle: assets/vendor/bootstrap/js/bootstrap.bundle.min.js
- Bootstrap Icons stylesheet (embedded font): assets/vendor/bootstrap-icons/bootstrap-icons.css
- Custom slider and animation behaviour: assets/js/main.js

The sliders use lightweight local JavaScript and real HTML image tags. No Swiper CDN or online service is used.

9. IMPORTANT
------------
This is a frontend-only gallery. It does not upload photos to a server or provide a multi-user admin dashboard. To update the website, replace files in the image folders and edit the corresponding img src tags in index.html.
