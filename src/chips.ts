// The parts of YouTube's chip bar data that are used here.
export interface Chip {
  chipViewModel?: {
    text?: string;
    selected?: boolean;
    displayType?: string;
    accessibilityLabel?: string;
    tapCommand?: unknown;
  };
}

export interface ChipBar {
  chips: Chip[];
}

interface ListItem {
  listItemViewModel: {
    title: { content: string };
    isSelected?: boolean;
    rendererContext: { commandContext: { onTap: unknown } };
  };
}

export interface Expanded {
  bar: ChipBar;
  /** How many chips at `start` came out of the dropdown. */
  count: number;
  start: number;
  /** Which chips should look selected. */
  on: boolean[];
}

function dropdownItems(chip: Chip): ListItem[] | undefined {
  const command = chip.chipViewModel?.tapCommand as any;
  const items =
    command?.innertubeCommand?.showSheetCommand?.panelLoadingStrategy?.inlineContent?.sheetViewModel?.content
      ?.listViewModel?.listItems;

  if (!Array.isArray(items) || items.length === 0) return undefined;

  // Leave the dropdown alone if any entry has a shape we do not know.
  const known = items.every(
    (item) =>
      typeof item?.listItemViewModel?.title?.content === "string" &&
      item.listItemViewModel.rendererContext?.commandContext?.onTap,
  );

  return known ? items : undefined;
}

export function selectedIn(bar: ChipBar): boolean[] {
  return bar.chips.map((chip) => chip.chipViewModel?.selected === true);
}

/** Replaces the dropdown chip with one chip per entry. Undefined when there is no dropdown. */
export function expandDropdown(bar: ChipBar): Expanded | undefined {
  const start = bar.chips.findIndex((chip) => dropdownItems(chip));
  const items = bar.chips[start] && dropdownItems(bar.chips[start]);

  if (!items) return undefined;

  const sorts = items.map(({ listItemViewModel: item }) => ({
    chipViewModel: {
      text: item.title.content,
      // YouTube's bar keeps a single selected chip, so a selected sort would
      // unselect "Members only". The sort is marked through `on` instead.
      selected: false,
      displayType: "CHIP_VIEW_MODEL_DISPLAY_TYPE_UNSPECIFIED",
      accessibilityLabel: item.title.content,
      tapCommand: item.rendererContext.commandContext.onTap,
    },
  }));
  const on = selectedIn(bar);

  on.splice(start, 1, ...items.map((item) => item.listItemViewModel.isSelected === true));

  return {
    bar: { ...bar, chips: bar.chips.toSpliced(start, 1, ...sorts) },
    count: sorts.length,
    start,
    on,
  };
}

/** The look right after a click, until YouTube answers with new data. */
export function afterClick({ count, on, start }: Expanded, index: number): boolean[] {
  const isSort = (i: number) => i >= start && i < start + count;

  return on.map((value, i) => (isSort(i) === isSort(index) ? i === index : value));
}
