import { afterClick, type ChipBar, type Expanded, expandDropdown, selectedIn } from "./chips";

// Runs in the page's own world: the chips are YouTube's data, held by this element.
interface Grid extends HTMLElement {
  data?: { header?: { chipBarViewModel?: ChipBar } };
  set?(path: string, value: unknown): void;
}

const GRID_SELECTOR = 'ytd-browse[page-subtype="channels"] ytd-rich-grid-renderer';
const BUTTON_SELECTOR = "#header chip-bar-view-model button";

// Keyed by the data, because YouTube puts old data back when going back in history.
const expanded = new WeakMap<ChipBar, Expanded>();
// Grids whose chips were painted here and may be reused for a channel without a dropdown.
const painted = new WeakSet<Grid>();

function paint(grid: Grid, on: boolean[]): void {
  const buttons = grid.querySelectorAll<HTMLElement>(BUTTON_SELECTOR);

  // Not drawn yet; the next mutation brings us back.
  if (buttons.length !== on.length) return;

  buttons.forEach((button, i) => {
    const selected = on[i] === true;
    const chip = button.querySelector(".ytChipShapeChip");

    if (button.getAttribute("aria-selected") !== String(selected)) button.setAttribute("aria-selected", String(selected));
    chip?.classList.toggle("ytChipShapeActive", selected);
    chip?.classList.toggle("ytChipShapeInactive", !selected);
  });
}

function update(grid: Grid): void {
  const header = grid.data?.header;
  let bar = header?.chipBarViewModel;

  if (!header || !bar || !grid.set) return;

  const result = expandDropdown(bar);

  if (result) {
    bar = result.bar;
    expanded.set(bar, result);
    grid.set("data.header", { ...header, chipBarViewModel: bar });
  }

  const state = expanded.get(bar);

  if (state) {
    painted.add(grid);
    paint(grid, state.on);
  } else if (painted.delete(grid)) {
    paint(grid, selectedIn(bar));
  }
}

new MutationObserver(() => {
  for (const grid of document.querySelectorAll<Grid>(GRID_SELECTOR)) update(grid);
}).observe(document, { attributeFilter: ["aria-selected"], childList: true, subtree: true });

window.addEventListener(
  "click",
  (event) => {
    const button = event.target instanceof Element ? event.target.closest(BUTTON_SELECTOR) : null;
    const grid = button?.closest<Grid>(GRID_SELECTOR);
    const bar = grid?.data?.header?.chipBarViewModel;
    const state = bar && expanded.get(bar);

    if (!button || !grid || !state) return;

    state.on = afterClick(state, [...grid.querySelectorAll(BUTTON_SELECTOR)].indexOf(button));
    paint(grid, state.on);
  },
  true,
);
