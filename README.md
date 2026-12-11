# Bookmarker-Websites

**Live:** https://noura-saad19.github.io/Bookmarker-Websites/

A small bookmark manager that runs in the browser.

You type a site name and a URL and press the button; the site is added to a list below, shown as a link, and the list is kept in `localStorage`, so it survives a reload. Names and URLs are validated before they are accepted, and a duplicate name or URL is refused with a message.

**Stack:** HTML, CSS, vanilla JavaScript, Bootstrap 4, Font Awesome. No framework, no build step.

**Run it locally:**

```bash
cd Bookmarker-Websites
python3 -m http.server 8000
```

Then open http://localhost:8000. The bookmarks live in the browser, per browser and per origin, so a list added on `localhost:8000` does not appear on `localhost:3000`.
