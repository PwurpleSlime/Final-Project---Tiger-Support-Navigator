"use strict";

(function (app) {
  const keys = {
    bookmarks: "tigerSteps.bookmarks",
    tasks: "tigerSteps.tasks"
  };

  function readArray(key, isValidItem, showNotice) {
    // Keep saved items in this browser, and explain if they can't be read.
    try {
      const stored = localStorage.getItem(key);
      if (stored === null) return [];
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed) || !parsed.every(isValidItem)) {
        throw new TypeError("Saved data has an unexpected format.");
      }
      return parsed;
    } catch (error) {
      console.error(`Could not read ${key} from localStorage.`, error);
      showNotice("Some saved information could not be read. It has not been changed; you can keep using the app for this visit.");
      return [];
    }
  }

  function save(key, value, showNotice) {
    // Save on this device only; the app does not send this information anywhere.
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Could not save ${key} to localStorage.`, error);
      showNotice("Your change is visible for this visit, but this browser could not save it. Check your browser storage settings.");
      return false;
    }
  }

  app.storage = { keys, readArray, save };
})(window.TigerSteps = window.TigerSteps || {});
