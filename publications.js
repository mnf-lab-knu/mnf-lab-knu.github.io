const filters = document.querySelector("#filters");
const search = document.querySelector("#search");
const year = document.querySelector("#year");
const group = document.querySelector("#group");
const result = document.querySelector("#result-count");
const entries = Array.from(document.querySelectorAll("#entries article"), (element) => ({
  element,
  text: element.textContent.toLowerCase(),
}));

function filterPapers() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const { element, text } of entries) {
    const matches =
      (!year.value || element.dataset.year === year.value) &&
      (!group.value || element.dataset.group === group.value) &&
      terms.every((term) => text.includes(term));
    element.hidden = !matches;
    if (matches) count += 1;
  }
  result.textContent =
    count === 0 ? "No publications match these filters." :
      count === 1 ? "1 publication" : `${count} publications`;
}

filters.addEventListener("input", filterPapers);
filters.addEventListener("change", filterPapers);
filters.hidden = false;
filterPapers();
