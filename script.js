
const semesterTabs = document.querySelectorAll("[data-semester]");
const content = document.getElementById("materials-container");
const searchInput = document.getElementById("search-input");

let activeSemester = "11";

function renderMaterials() {
  if (!content) return;

  const query = searchInput?.value.toLowerCase() || "";

  const filtered = library.filter(item => {
    const matchesSemester = item.semester === activeSemester;
    const matchesSearch =
      item.code.toLowerCase().includes(query) ||
      item.name.toLowerCase().includes(query);

    return matchesSemester && matchesSearch;
  });

  content.innerHTML = "";

  if (filtered.length === 0) {
    content.innerHTML = "<p>No subjects found.</p>";
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "subject-card";

    const title = document.createElement("h3");
    title.textContent = item.code;

    const name = document.createElement("p");
    name.textContent = item.name;

    const button = document.createElement("button");
    button.textContent = "Open Folder";

    button.addEventListener("click", event => {
      event.stopPropagation();

      const folder = item.materials?.find(
        material => material.type === "FOLDER"
      );

      if (folder) {
        window.open(folder.url, "_blank", "noopener,noreferrer");
      } else {
        alert("Folder link is not available yet.");
      }
    });

    card.append(title, name, button);
    content.appendChild(card);
  });
}

semesterTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    activeSemester = tab.dataset.semester;
    renderMaterials();
  });
});

searchInput?.addEventListener("input", renderMaterials);

renderMaterials();
