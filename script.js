
document.addEventListener("DOMContentLoaded", () => {
  const results = document.getElementById("libraryResults");
  const searchInput = document.getElementById("searchInput");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  const tabs = document.querySelectorAll(".tab");

  let activeSemester = "all";

  function renderLibrary() {
    results.innerHTML = "";

    const query = searchInput.value.trim().toLowerCase();

    const filtered = library.filter(course => {
      const semesterMatch =
        activeSemester === "all" ||
        course.semester === activeSemester;

      const materialText = (course.materials || [])
        .map(item => item.title)
        .join(" ")
        .toLowerCase();

      const searchMatch =
        course.code.toLowerCase().includes(query) ||
        course.name.toLowerCase().includes(query) ||
        materialText.includes(query);

      return semesterMatch && searchMatch;
    });

    resultCount.textContent =
      `${filtered.length} subject(s) found`;

    emptyState.hidden = filtered.length !== 0;

    filtered.forEach(course => {
      const card = document.createElement("article");
      card.className = "course-card";

      const code = document.createElement("p");
      code.className = "kicker";
      code.textContent = course.code;

      const name = document.createElement("h3");
      name.textContent = course.name;

      const materialList = document.createElement("div");
      materialList.className = "material-list";

      (course.materials || []).forEach(material => {
        const link = document.createElement("a");

        link.className = "primary-btn";
        link.textContent =
          material.type === "FOLDER"
            ? "Open Folder →"
            : material.title;

        link.href = material.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        materialList.appendChild(link);
      });

      if (!course.materials || course.materials.length === 0) {
        const unavailable = document.createElement("p");
        unavailable.className = "muted";
        unavailable.textContent = "Materials coming soon.";
        materialList.appendChild(unavailable);
      }

      card.append(code, name, materialList);
      results.appendChild(card);
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activeSemester = tab.dataset.semester;

      tabs.forEach(item => {
        item.classList.remove("active");
      });

      tab.classList.add("active");
      renderLibrary();
    });
  });

  searchInput.addEventListener("input", renderLibrary);

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  renderLibrary();
});
