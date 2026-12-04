// Member 3: Read + search frontend
let students = [];

async function renderTable(search = "") {
    const tbody = document.querySelector("#student-table tbody");
    if (!tbody) return;

    const trimmed = (search || "").trim();
    const endpoint = trimmed
        ? `read.php?search=${encodeURIComponent(trimmed)}`
        : "read.php";

    try {
        const result = await apiRequest(endpoint, "GET");

        if (!result || !result.success) {
            students = [];
            tbody.innerHTML = "";
            const tr = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 4;
            td.textContent = (result && result.message) || "Failed to load records";
            tr.appendChild(td);
            tbody.appendChild(tr);
            return;
        }

        students = Array.isArray(result.data) ? result.data : [];
        tbody.innerHTML = "";

        if (students.length === 0) {
            const tr = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 4;
            td.textContent = "No records yet";
            tr.appendChild(td);
            tbody.appendChild(tr);
            return;
        }

        students.forEach((student) => {
            const tr = document.createElement("tr");

            const nameTd = document.createElement("td");
            nameTd.textContent = student.name;

            const courseTd = document.createElement("td");
            courseTd.textContent = student.course;

            const yearTd = document.createElement("td");
            yearTd.textContent = student.year_level;

            const actionsTd = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.type = "button";
            editBtn.textContent = "Edit";
            editBtn.addEventListener("click", () => {
                if (typeof startEdit === "function") {
                    startEdit(student.id);
                }
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", () => {
                if (typeof deleteStudent === "function") {
                    deleteStudent(student.id);
                }
            });

            actionsTd.appendChild(editBtn);
            actionsTd.appendChild(deleteBtn);

            tr.appendChild(nameTd);
            tr.appendChild(courseTd);
            tr.appendChild(yearTd);
            tr.appendChild(actionsTd);

            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error("Error rendering student table:", err);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            renderTable(e.target.value);
        });
    }

    renderTable();
});