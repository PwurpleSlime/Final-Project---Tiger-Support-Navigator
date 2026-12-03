"use strict";

(function (app) {
  function init(resources, showNotice) {
    const elements = {
      list: document.querySelector("#resource-list"),
      total: document.querySelector("#resource-total"),
      empty: document.querySelector("#empty-results"),
      search: document.querySelector("#resource-search"),
      category: document.querySelector("#category-filter"),
      availability: document.querySelector("#availability-filter"),
      sort: document.querySelector("#sort-filter"),
      clear: document.querySelector("#clear-filters"),
      savedToggle: document.querySelector("#saved-toggle")
    };

    let bookmarks = app.storage.readArray(app.storage.keys.bookmarks, (value) => typeof value === "string", showNotice);
    let savedOnly = false;

    function populateCategories() {
      const categories = [...new Set(resources.map((resource) => resource.category))].sort((a, b) => a.localeCompare(b));
      for (const category of categories) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        elements.category.append(option);
      }
    }

    function availabilityLabel(availability) {
      if (availability === "both") return "On campus & online";
      return availability === "online" ? "Online" : "On campus";
    }

    function matchesAvailability(resource, filter) {
      // Items offered both ways also match either single-format choice.
      if (!filter) return true;
      if (filter === "both") return resource.availability === "both";
      return resource.availability === filter || resource.availability === "both";
    }

    function getVisibleResources() {
      const query = elements.search.value.trim().toLocaleLowerCase();
      const category = elements.category.value;
      const availability = elements.availability.value;
      let visible = resources.filter((resource) => {
        const matchesText = !query || `${resource.name} ${resource.description}`.toLocaleLowerCase().includes(query);
        return matchesText
          && (!category || resource.category === category)
          && matchesAvailability(resource, availability)
          && (!savedOnly || bookmarks.includes(resource.id));
      });

      if (elements.sort.value === "alphabetical") {
        visible = visible.sort((a, b) => a.name.localeCompare(b.name));
      }
      return visible;
    }

    function makeDetail(label, value) {
      const paragraph = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      paragraph.append(strong, document.createTextNode(value));
      return paragraph;
    }

    function createCard(resource) {
      const card = document.createElement("article");
      card.className = "resource-card card col";

      const top = document.createElement("div");
      top.className = "card-top d-flex align-items-center justify-content-between gap-2";
      const category = document.createElement("span");
      category.className = "category-tag";
      category.textContent = resource.category;
      const availability = document.createElement("span");
      availability.className = "availability-tag";
      availability.textContent = availabilityLabel(resource.availability);
      const bookmark = document.createElement("button");
      const isBookmarked = bookmarks.includes(resource.id);
      bookmark.className = "bookmark-button";
      bookmark.type = "button";
      bookmark.dataset.bookmark = resource.id;
      bookmark.setAttribute("aria-pressed", String(isBookmarked));
      bookmark.setAttribute("aria-label", `${isBookmarked ? "Remove bookmark for" : "Bookmark"} ${resource.name}`);
      bookmark.title = isBookmarked ? "Remove bookmark" : "Save resource";
      const heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      heart.setAttribute("viewBox", "0 0 24 24");
      heart.setAttribute("aria-hidden", "true");
      heart.setAttribute("focusable", "false");
      const heartShape = document.createElementNS("http://www.w3.org/2000/svg", "path");
      heartShape.setAttribute("d", "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z");
      heartShape.setAttribute("fill", isBookmarked ? "currentColor" : "none");
      heartShape.setAttribute("stroke", "currentColor");
      heartShape.setAttribute("stroke-width", "1.8");
      heartShape.setAttribute("stroke-linecap", "round");
      heartShape.setAttribute("stroke-linejoin", "round");
      heart.append(heartShape);
      bookmark.append(heart);
      top.append(category, availability, bookmark);

      const title = document.createElement("h3");
      title.textContent = resource.name;
      const description = document.createElement("p");
      description.className = "resource-description";
      description.textContent = resource.description;

      const details = document.createElement("details");
      details.className = "card-details";
      const summary = document.createElement("summary");
      summary.textContent = "More details";
      const content = document.createElement("div");
      content.className = "detail-content";
      content.append(
        makeDetail("Who it may be for", resource.who),
        makeDetail("Where / how", resource.location),
        makeDetail("A next step", resource.nextStep)
      );
      const link = document.createElement("a");
      link.className = "official-link";
      link.href = resource.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Visit official FHSU page ↗";
      content.append(link);
      details.append(summary, content);
      card.append(top, title, description, details);
      return card;
    }

    function render() {
      // Refresh the cards to match the search and choices on the page.
      const visible = getVisibleResources();
      elements.list.replaceChildren(...visible.map(createCard));
      elements.total.textContent = `${visible.length} ${visible.length === 1 ? "resource" : "resources"}`;
      elements.empty.hidden = visible.length > 0;
      elements.savedToggle.setAttribute("aria-pressed", String(savedOnly));
      elements.savedToggle.innerHTML = `<span aria-hidden="true">${savedOnly ? "♥" : "♡"}</span> Saved <span id="saved-count">${bookmarks.length}</span>`;
    }

    elements.list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-bookmark]");
      if (!button) return;
      const resourceId = button.dataset.bookmark;
      bookmarks = bookmarks.includes(resourceId)
        ? bookmarks.filter((id) => id !== resourceId)
        : [...bookmarks, resourceId];
      app.storage.save(app.storage.keys.bookmarks, bookmarks, showNotice);
      render();
    });

    for (const control of [elements.search, elements.category, elements.availability, elements.sort]) {
      control.addEventListener("input", render);
      control.addEventListener("change", render);
    }

    elements.clear.addEventListener("click", () => {
      elements.search.value = "";
      elements.category.value = "";
      elements.availability.value = "";
      elements.sort.value = "recommended";
      savedOnly = false;
      render();
      elements.search.focus();
    });

    elements.savedToggle.addEventListener("click", () => {
      savedOnly = !savedOnly;
      render();
    });

    populateCategories();
    render();
  }

  app.initDirectory = init;
})(window.TigerSteps = window.TigerSteps || {});
