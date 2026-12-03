"use strict";

(function (app) {
  const notice = document.querySelector("#app-notice");
  const primaryResourceUrl = "http://localhost:8000/resources.json";

  function showNotice(message) {
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    notice.textContent = message;
    notice.hidden = false;
  }

  function showLoadError(error) {
    console.error("Could not load the resource directory.", error);
    notice.setAttribute("role", "alert");
    notice.setAttribute("aria-live", "assertive");
    notice.replaceChildren(
      document.createTextNode("Could not load the resource list from localhost:8000 or the built-in placeholder. Check the local resource file, then try again. ")
    );
    const retry = document.createElement("button");
    retry.className = "load-retry btn btn-outline-danger btn-sm";
    retry.type = "button";
    retry.textContent = "Retry";
    retry.addEventListener("click", loadResources);
    notice.append(retry);
    notice.hidden = false;
  }

  function isResourceList(value) {
    // Check the file shape first so one typo doesn't break the whole directory.
    const requiredFields = ["id", "name", "category", "description", "who", "location", "nextStep", "url"];
    return Array.isArray(value) && value.length > 0 && value.every((resource) =>
      resource
      && requiredFields.every((field) => typeof resource[field] === "string")
      && ["on-campus", "online", "both"].includes(resource.availability)
    ) && new Set(value.map((resource) => resource.id)).size === value.length;
  }

  async function fetchResourceList(url) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(`Resource request failed with status ${response.status}.`);
      }

      const resources = await response.json();
      if (!isResourceList(resources)) {
        throw new TypeError("The resource file does not match the expected format.");
      }
      return resources;
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function startApp(resources, usingPlaceholder) {
    notice.hidden = true;
    notice.replaceChildren();
    app.initDirectory(resources, showNotice);
    app.initTasks(resources, showNotice);

    if (usingPlaceholder && notice.hidden) {
      showNotice("Using the built-in resource list because localhost:8000 was unavailable or returned invalid data.");
    }
  }

  async function loadResources() {
    // Try localhost first, then use the resource list bundled with the app.
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    notice.textContent = "Loading FHSU resources…";
    notice.hidden = false;

    try {
      const resources = await fetchResourceList(primaryResourceUrl);
      startApp(resources, false);
    } catch (primaryError) {
      console.info("The preferred resource list was unavailable; using the built-in list.", primaryError);
      if (isResourceList(app.placeholderResources)) {
        startApp(app.placeholderResources, true);
      } else {
        showLoadError(new TypeError("The built-in resource list does not match the expected format."));
      }
    }
  }

  loadResources();
})(window.TigerSteps);
