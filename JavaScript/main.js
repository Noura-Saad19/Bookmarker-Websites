var siteNameInput = document.getElementById("siteName");
var siteURLInput = document.getElementById("siteURL");
var errorMessages = document.getElementsByClassName("error");
var siteContainer;

try {
    var storedList = JSON.parse(localStorage.getItem("siteList"));
    siteContainer = Array.isArray(storedList) ? storedList : [];
}
catch (e) {
    siteContainer = [];
}

if (siteContainer.length > 0) {
    displaySites();
}

function addSite() {
    var name = siteNameInput.value.trim();
    var url = normalizeURL(siteURLInput.value);

    if (!validateInput(name, url)) {
        return;
    }

    if (!checkSiteName(name) || !checkSiteURL(url)) {
        showNameError("Name and URL already exist");
        return;
    }

    hideAlerts();
    var site = {
        name: name,
        url: url,
    };
    siteContainer.push(site);
    localStorage.setItem("siteList", JSON.stringify(siteContainer));
    displaySites();
    clearData();
}

function clearData() {
    siteNameInput.value = "";
    siteURLInput.value = "";
}

function hideAlerts() {
    for (var i = 0; i < errorMessages.length; i++)
        errorMessages[i].style.display = "none";
}

function displaySites() {
    var cartona = '';
    for (var i = 0; i < siteContainer.length; i++) {
        var site = siteContainer[i];
        var safeName = escapeHTML(site.name);
        var safeURL = normalizeURL(site.url) || "#";
        cartona +=
            '<div class="display">' +
                '<h4 class="bookmark-name">' + safeName + '</h4>' +
                '<div class="bookmark-actions">' +
                    '<a class="btn bg-primary text-white" target="_blank" rel="noopener noreferrer" href="' + escapeHTML(safeURL) + '">Visit</a>' +
                    '<button class="btn bg-danger text-white" onclick="deleteSite(' + i + ')">Delete</button>' +
                '</div>' +
            '</div>';
    }
    document.getElementById("displayBody").innerHTML = cartona;
}

function validateInput(name, url) {
    var isValid = true;

    if (name === "") {
        showNameError("Name is required");
        isValid = false;
    }
    if (siteURLInput.value.trim() === "") {
        showURLError("URL is required");
        isValid = false;
    }
    else if (url === null) {
        showURLError("Please enter a valid URL, for example https://example.com");
        isValid = false;
    }

    return isValid;
}

function deleteSite(index) {
    siteContainer.splice(index, 1);
    localStorage.setItem("siteList", JSON.stringify(siteContainer));
    displaySites();
}

function checkSiteName(name) {
    if (name == null || name == "") {
        return false;
    }

    for (var i = 0; i < siteContainer.length; i++) {
        if (siteContainer[i].name === name)
            return false;
    }
    return true;
}

function checkSiteURL(url) {
    if (url == null || url == "") {
        return false;
    }
    for (var i = 0; i < siteContainer.length; i++) {
        if (normalizeURL(siteContainer[i].url) === url)
            return false;
    }
    return true;
}

/* Accepts http and https only, and adds https:// when the user leaves the protocol out.
   Returns null for anything else, so a value like javascript:alert(1) never reaches an href. */
function normalizeURL(value) {
    var url = String(value == null ? "" : value).trim();
    if (url === "") {
        return null;
    }
    if (!/^https?:\/\//i.test(url)) {
        url = "https://" + url;
    }
    try {
        var parsed = new URL(url);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            return null;
        }
        if (parsed.hostname.indexOf(".") === -1) {
            return null;
        }
        return parsed.href;
    }
    catch (e) {
        return null;
    }
}

/* Bookmark names are user input, so they are escaped before going into innerHTML. */
function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function showNameError(message) {
    var nameError = document.getElementById('nameError');
    nameError.innerHTML = message;
    nameError.style.display = 'block';
}

function showURLError(message) {
    var urlError = document.getElementById('urlError');
    urlError.innerHTML = message;
    urlError.style.display = 'block';
}
