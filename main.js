const STORAGE_KEY = "users_table_v1";

const form = document.getElementById("user-form");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const tbody = document.getElementById("table-body");

let users = loadUsers();
renderTable();

function loadUsers() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveUsers() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function renderTable() {
    tbody.replaceChildren();

    if (users.length === 0) {
        const emptyRow = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 3;
        cell.className = "text-center text-muted py-4";
        cell.textContent = "No entries yet. Add someone above.";
        emptyRow.appendChild(cell);
        tbody.appendChild(emptyRow);
        return;
    }

    users.forEach((user, index) => {
        const tr = document.createElement("tr");

        const nameTd = document.createElement("td");
        nameTd.textContent = user.name;

        const ageTd = document.createElement("td");
        ageTd.textContent = String(user.age);

        const actionTd = document.createElement("td");
        actionTd.className = "text-end";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-sm btn-outline-danger";
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.index = String(index);

        actionTd.appendChild(deleteBtn);
        tr.append(nameTd, ageTd, actionTd);
        tbody.appendChild(tr);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const trimmedName = nameInput.value.trim();
    const parsedAge = Number(ageInput.value);
    const isValidAge = Number.isInteger(parsedAge) && parsedAge >= 0 && parsedAge <= 100;

    nameInput.classList.toggle("is-invalid", !trimmedName);
    ageInput.classList.toggle("is-invalid", !isValidAge);

    if (!trimmedName || !isValidAge) {
        return;
    }

    users.push({ name: trimmedName, age: parsedAge });
    saveUsers();
    renderTable();

    form.reset();
    nameInput.classList.remove("is-invalid");
    ageInput.classList.remove("is-invalid");
    nameInput.focus();
});

tbody.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-index]");
    if (!button) return;

    const index = Number(button.dataset.index);
    users.splice(index, 1);
    saveUsers();
    renderTable();
});