# Bookmarker-Websites

**Live:** https://noura-saad19.github.io/Bookmarker-Websites/

A bookmark manager that runs entirely in the browser. You type a name and a URL, press the button, and the site joins a list below with a Visit link and a Delete button. The list is kept in `localStorage`, so it is still there after a reload.

**Stack:** HTML, CSS, Bootstrap 5.0.2, Font Awesome Free 5.15.3, vanilla JavaScript. No framework, no build step, no server code.

**What it does:**
- `#siteName` and `#siteURL` are the two fields, each with an error line under it.
- An empty field shows "Name is required" or "URL is required".
- A name or a URL already in the list is refused with "Name and URL already exist".
- A URL without a protocol is saved as `https://…`, and anything that is not http or https is refused with "Please enter a valid URL, for example https://example.com".
- Bookmark names are escaped before they are drawn, so a name that contains HTML shows as text instead of running.
- Each saved row has a Visit button that opens the site in a new tab, and a Delete button that removes the row.
- The list is read back from `localStorage` under the key `siteList` when the page loads.

**Files:**

```
index.html                      the page: the two fields, the error lines, the list container
CSS/all.min.css                 Font Awesome icons
CSS/bootstrap.css               Bootstrap 5
CSS/style.css                   the site's own styles
JavaScript/main.js              add, validate, draw and delete the bookmarks
JavaScript/bootstrap.min.js     Bootstrap
JavaScript/popper.min.js        Popper, needed by Bootstrap
```

**Run it locally:**
1. `git clone https://github.com/Noura-Saad19/Bookmarker-Websites.git`
2. `cd Bookmarker-Websites`
3. Start a static server: `python3 -m http.server 8000` (on Windows use `py -m http.server 8000`).
4. Open http://localhost:8000 in the browser.
5. Stop the server with Ctrl+C when you are done.

The folders are `CSS` and `JavaScript` with capitals and the page asks for them with exactly that case, so keep the case if you rename anything. Double-clicking `index.html` opens the page too; if the list does not survive a reload, that browser is blocking `localStorage` on `file://`, and the server above is the fix. Bookmarks belong to one browser on one address, so a list saved on port 8000 does not appear on port 3000.
