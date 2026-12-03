"use strict";

(function (app) {
  function init(resources, showNotice) {
    const elements = {
      form: document.querySelector("#task-form"),
      id: document.querySelector("#task-id"),
      title: document.querySelector("#task-title"),
      titleError: document.querySelector("#task-title-error"),
      resource: document.querySelector("#task-resource"),
      due: document.querySelector("#task-due"),
      submit: document.querySelector("#task-submit"),
      cancel: document.querySelector("#cancel-edit"),
      open: document.querySelector("#open-tasks"),
      completed: document.querySelector("#completed-tasks"),
      openCount: document.querySelector("#open-count"),
      completedCount: document.querySelector("#completed-count"),
      openEmpty: document.querySelector("#open-empty"),
      completedEmpty: document.querySelector("#completed-empty")
    };

    let tasks = app.storage.readArray(
      app.storage.keys.tasks,
      (value) => value && typeof value.id === "string" && typeof value.title === "string" && typeof value.completed === "boolean",
      showNotice
    );

    function populateResources() {
      for (const resource of resources) {
        const option = document.createElement("option");
        option.value = resource.id;
        option.textContent = resource.name;
        elements.resource.append(option);
      }
    }

    function compareTasks(a, b) {
      // Put dated tasks first, with the soonest date at the top.
      if (!a.due && !b.due) return a.createdAt - b.createdAt;
      if (!a.due) return 1;
      if (!b.due) return -1;
      return a.due.localeCompare(b.due) || a.createdAt - b.createdAt;
    }

    function formatDueDate(dateValue) {
      if (!dateValue) return "No due date";
      const date = new Date(`${dateValue}T12:00:00`);
      return `Due ${new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date)}`;
    }

    function createTaskElement(task) {
      const item = document.createElement("li");
      item.className = "task-item";

      const checkbox = document.createElement("input");
      checkbox.className = "task-check";
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.dataset.complete = task.id;
      checkbox.setAttribute("aria-label", `${task.completed ? "Reopen" : "Complete"}: ${task.title}`);

      const copy = document.createElement("div");
      copy.className = "task-copy";
      const title = document.createElement("span");
      title.className = "task-title";
      title.textContent = task.title;
      const meta = document.createElement("span");
      meta.className = "task-meta";
      meta.textContent = formatDueDate(task.due);
      copy.append(title, meta);

      const connectedResource = resources.find((resource) => resource.id === task.resourceId);
      if (connectedResource) {
        const resourceLink = document.createElement("a");
        resourceLink.className = "task-resource-link";
        resourceLink.href = connectedResource.url;
        resourceLink.target = "_blank";
        resourceLink.rel = "noopener noreferrer";
        resourceLink.textContent = connectedResource.name;
        copy.append(resourceLink);
      }

      const controls = document.createElement("div");
      controls.className = "task-controls d-flex gap-1";
      const edit = document.createElement("button");
      edit.className = "task-action btn btn-link";
      edit.type = "button";
      edit.dataset.edit = task.id;
      edit.setAttribute("aria-label", `Edit: ${task.title}`);
      edit.title = "Edit task";
      edit.textContent = "✎";
      const remove = document.createElement("button");
      remove.className = "task-action btn btn-link";
      remove.type = "button";
      remove.dataset.delete = task.id;
      remove.setAttribute("aria-label", `Delete: ${task.title}`);
      remove.title = "Delete task";
      remove.textContent = "×";
      controls.append(edit, remove);
      item.append(checkbox, copy, controls);
      return item;
    }

    function render() {
      // Keep finished tasks separate from steps that still need attention.
      const open = tasks.filter((task) => !task.completed).sort(compareTasks);
      const completed = tasks.filter((task) => task.completed).sort(compareTasks);
      elements.open.replaceChildren(...open.map(createTaskElement));
      elements.completed.replaceChildren(...completed.map(createTaskElement));
      elements.openCount.textContent = String(open.length);
      elements.completedCount.textContent = String(completed.length);
      elements.openEmpty.hidden = open.length > 0;
      elements.completedEmpty.hidden = completed.length > 0;
    }

    function setError(message) {
      elements.titleError.textContent = message;
      elements.title.setAttribute("aria-invalid", String(Boolean(message)));
    }

    function resetForm() {
      elements.form.reset();
      elements.id.value = "";
      elements.submit.innerHTML = "<span aria-hidden=\"true\">＋</span> Add next step";
      elements.cancel.hidden = true;
      setError("");
    }

    function submit(event) {
      event.preventDefault();
      // Don't add a task until there's a short reminder in the form.
      const title = elements.title.value.trim();
      if (!title) {
        setError("Enter a short task so you know what your next step is.");
        elements.title.focus();
        return;
      }

      setError("");
      const editingId = elements.id.value;
      if (editingId) {
        tasks = tasks.map((task) => task.id === editingId
          ? { ...task, title, resourceId: elements.resource.value, due: elements.due.value }
          : task);
        app.storage.save(app.storage.keys.tasks, tasks, showNotice);
        render();
        resetForm();
        showNotice("Your task was updated.");
        return;
      }

      tasks.push({
        id: globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        title,
        resourceId: elements.resource.value,
        due: elements.due.value,
        completed: false,
        createdAt: Date.now()
      });
      app.storage.save(app.storage.keys.tasks, tasks, showNotice);
      render();
      resetForm();
      showNotice("Your next step was saved.");
    }

    function startEditing(id) {
      const task = tasks.find((item) => item.id === id);
      if (!task) return;
      elements.id.value = task.id;
      elements.title.value = task.title;
      elements.resource.value = task.resourceId || "";
      elements.due.value = task.due || "";
      elements.submit.innerHTML = "Save changes";
      elements.cancel.hidden = false;
      setError("");
      elements.title.focus();
    }

    function handleAction(event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      const completionId = target.dataset.complete;
      if (completionId) {
        tasks = tasks.map((task) => task.id === completionId ? { ...task, completed: target.checked } : task);
        app.storage.save(app.storage.keys.tasks, tasks, showNotice);
        render();
        showNotice(target.checked ? "Task marked complete." : "Task moved back to your upcoming list.");
        return;
      }

      const editId = target.dataset.edit;
      if (editId) {
        startEditing(editId);
        return;
      }

      const deleteId = target.dataset.delete;
      if (deleteId) {
        const deletedTask = tasks.find((task) => task.id === deleteId);
        tasks = tasks.filter((task) => task.id !== deleteId);
        if (elements.id.value === deleteId) resetForm();
        app.storage.save(app.storage.keys.tasks, tasks, showNotice);
        render();
        showNotice(deletedTask ? `Removed "${deletedTask.title}" from your list.` : "Task removed.");
      }
    }

    elements.form.addEventListener("submit", submit);
    elements.title.addEventListener("input", () => {
      if (elements.title.value.trim()) setError("");
    });
    elements.cancel.addEventListener("click", resetForm);
    elements.open.addEventListener("click", handleAction);
    elements.completed.addEventListener("click", handleAction);
    elements.open.addEventListener("change", handleAction);
    elements.completed.addEventListener("change", handleAction);

    populateResources();
    render();
  }

  app.initTasks = init;
})(window.TigerSteps = window.TigerSteps || {});
