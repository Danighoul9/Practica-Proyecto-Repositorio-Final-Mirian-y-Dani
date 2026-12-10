/** @vitest-environment jsdom */
import { beforeEach, describe, expect, it, vi } from "vitest";

const page = `
  <form id="task-form">
    <input id="task-input">
    <button type="submit">Añadir</button>
  </form>
  <span id="task-count"></span>
  <div id="filter-group">
    <button data-filter="all">Todas</button>
    <button data-filter="active">Pendientes</button>
    <button data-filter="completed">Completadas</button>
  </div>
  <button id="clear-completed"></button>
  <ul id="task-list"></ul>
  <div id="empty-state"></div>
  <div class="progress-track">
    <span id="progress-fill"></span>
  </div>
  <span id="progress-label"></span>
  <span id="progress-percent"></span>
  <p id="progress-message"></p>
  <time id="current-date"></time>
`;

beforeEach(async () => {
  localStorage.clear();
  document.body.innerHTML = page;
  vi.resetModules();
  await import("../app.js");
});

describe("lista de tareas", () => {
  it("añade, completa, filtra y elimina tareas", () => {
    const form = document.querySelector("#task-form");
    const input = document.querySelector("#task-input");

    input.value = "Estudiar Git";
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(document.querySelector(".task-text").textContent).toBe("Estudiar Git");
    expect(JSON.parse(localStorage.getItem("brujula.tasks.v1"))).toHaveLength(1);
    expect(document.querySelector("#task-count").textContent).toBe("1");

    const checkbox = document.querySelector(".task-check");
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event("change", { bubbles: true }));

    expect(document.querySelector(".task-item").classList.contains("is-completed")).toBe(true);
    expect(document.querySelector("#task-count").textContent).toBe("0");

    document.querySelector('[data-filter="active"]').click();
    expect(document.querySelectorAll("#task-list li")).toHaveLength(0);

    document.querySelector('[data-filter="completed"]').click();
    expect(document.querySelectorAll("#task-list li")).toHaveLength(1);

    document.querySelector(".delete-button").click();
    expect(document.querySelectorAll("#task-list li")).toHaveLength(0);
    expect(JSON.parse(localStorage.getItem("brujula.tasks.v1"))).toHaveLength(0);
  });

  it("actualiza la etiqueta accesible al completar una tarea", () => {
    const form = document.querySelector("#task-form");
    const input = document.querySelector("#task-input");

    input.value = "Estudiar Git";
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    let checkbox = document.querySelector(".task-check");
    expect(checkbox.getAttribute("aria-label")).toBe(
      'Marcar "Estudiar Git" como completada',
    );

    checkbox.checked = true;
    checkbox.dispatchEvent(new Event("change", { bubbles: true }));

    checkbox = document.querySelector(".task-check");
    expect(checkbox.getAttribute("aria-label")).toBe(
      'Marcar "Estudiar Git" como pendiente',
    );
  });
});