import { expect, test } from "vitest";
import { afterClick, type ChipBar, expandDropdown } from "../src/chips";

const item = (content: string, isSelected?: boolean) => ({
  listItemViewModel: {
    title: { content },
    ...(isSelected && { isSelected }),
    rendererContext: { commandContext: { onTap: { command: content } } },
  },
});
const plain = (text: string, selected = false) => ({ chipViewModel: { text, selected, tapCommand: { command: text } } });
const withDropdown = (listItems: unknown[]): ChipBar => ({
  chips: [
    {
      chipViewModel: {
        text: "人気の動画",
        displayType: "CHIP_VIEW_MODEL_DISPLAY_TYPE_DROP_DOWN",
        tapCommand: {
          innertubeCommand: {
            showSheetCommand: {
              panelLoadingStrategy: {
                inlineContent: { sheetViewModel: { content: { listViewModel: { listItems } } } },
              },
            },
          },
        },
      },
    },
    plain("メンバー限定"),
    plain("公開", true),
  ],
});
const bar = withDropdown([item("新しい順"), item("人気の動画", true), item("古い順")]);

test("turns the dropdown into one chip per entry, with the entry's own command", () => {
  const chips = expandDropdown(bar)?.bar.chips.map((chip) => chip.chipViewModel);

  expect(chips?.map((chip) => chip?.text)).toEqual(["新しい順", "人気の動画", "古い順", "メンバー限定", "公開"]);
  expect(chips?.[2]?.tapCommand).toEqual({ command: "古い順" });
});

test("marks both the current sort and the current filter", () => {
  expect(expandDropdown(bar)?.on).toEqual([false, true, false, false, true]);
});

test("leaves a bar without a dropdown, or with an unknown one, alone", () => {
  expect(expandDropdown({ chips: [plain("新しい順", true), plain("古い順")] })).toBeUndefined();
  expect(expandDropdown(withDropdown([{ somethingElse: {} }]))).toBeUndefined();
});

test("a click changes only its own group", () => {
  const state = expandDropdown(bar)!;

  expect(afterClick(state, 2)).toEqual([false, false, true, false, true]);
  expect(afterClick(state, 3)).toEqual([false, true, false, true, false]);
});
