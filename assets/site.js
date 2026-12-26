// Tooltips for elements with data-tip, and sorting for tables.
const tip = document.createElement("div");
tip.className = "tip";
tip.hidden = true;
document.body.append(tip);

function showTip(target) {
  tip.textContent = target.dataset.tip;
  tip.hidden = false;
  const mark = target.getBoundingClientRect();
  const left = mark.left + mark.width / 2 - tip.offsetWidth / 2;
  const maxLeft = document.documentElement.clientWidth - tip.offsetWidth - 8;
  tip.style.left = `${Math.max(8, Math.min(left, maxLeft)) + scrollX}px`;
  tip.style.top = `${Math.max(mark.top + scrollY - tip.offsetHeight - 6, scrollY + 4)}px`;
}
function hideTip() {
  tip.hidden = true;
}
for (const target of document.querySelectorAll("[data-tip]")) {
  target.addEventListener("pointerenter", () => showTip(target));
  target.addEventListener("pointerleave", hideTip);
  target.addEventListener("focus", () => showTip(target));
  target.addEventListener("blur", hideTip);
}

for (const table of document.querySelectorAll("table[data-sortable]")) {
  const headers = [...table.tHead.rows[0].cells];
  for (const [column, header] of headers.entries()) {
    header.querySelector("button")?.addEventListener("click", () => {
      const isNumber = header.classList.contains("n");
      const current = header.getAttribute("aria-sort");
      // Numbers start from the largest, names from A.
      const first = isNumber ? "descending" : "ascending";
      const second = isNumber ? "ascending" : "descending";
      const order = current === first ? second : first;
      for (const h of headers) h.removeAttribute("aria-sort");
      header.setAttribute("aria-sort", order);
      const sign = order === "ascending" ? 1 : -1;
      const body = table.tBodies[0];
      const key = (row) => row.cells[column].dataset.sort;
      const rows = [...body.rows].sort((a, b) =>
        isNumber
          ? sign * (Number(key(a)) - Number(key(b)))
          : sign * key(a).localeCompare(key(b)),
      );
      body.append(...rows);
    });
  }
}
