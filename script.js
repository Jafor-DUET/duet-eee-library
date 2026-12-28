const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const results = document.getElementById("libraryResults");
const emptyState = document.getElementById("emptyState");
let activeSemester = "all";

function makeCard(subject) {
  const card = document.createElement("article");
  card.className = "course-card";
  const top = document.createElement("div");
  top.className = "card-top";
  const badge = document.createElement("span");
  badge.className = "course-badge";
  badge.textContent = subject.code;
  const semester = document.createElement("span");
  semester.className = "semester-label";
  semester.textContent = subject.semester === "11" ? "SEMESTER 1.1" : "SEMESTER 1.2";
  top.append(badge, semester);

  const title = document.createElement("h3");
  title.textContent = subject.name;
  const code = document.createElement("p");
  code.className = "course-code";
  code.textContent = "DUET EEE · " + subject.code;

  const materials = document.createElement("div");
  materials.className = "materials";
  if (!subject.materials || subject.materials.length === 0) {
    const note = document.createElement("p");
    note.className = "empty-material";
    note.textContent = "Materials will be added soon.";
    materials.append(note);
  } else {
    subject.materials.forEach(item => {
      const a = document.createElement("a");
      a.className = "material-link";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.title + " ↗";
      materials.append(a);
    });
  }
  card.append(top, title, code, materials);
  return card;
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = library.filter(subject => {
    const matchesSemester = activeSemester === "all" || subject.semester === activeSemester;
    const searchable = [subject.code, subject.name, ...(subject.materials || []).map(m => m.title)].join(" ").toLowerCase();
    return matchesSemester && searchable.includes(q);
  });
  results.replaceChildren(...filtered.map(makeCard));
  emptyState.hidden = filtered.length !== 0;
  resultCount.textContent = q ? `${filtered.length} course(s) found` : `${filtered.length} course(s) in this view`;
}

searchInput.addEventListener("input", render);
document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    activeSemester = button.dataset.semester;
    document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab === button));
    render();
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
render();
