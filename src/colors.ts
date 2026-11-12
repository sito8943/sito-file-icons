import { FILE_CATEGORY, type FileCategory } from "./constants";

// Fallback palette, close to sito-file-browser's --color-tag-* tokens.
const GRAY = "#98989d";
const GREEN = "#66c54f";
const PURPLE = "#aa6cd9";
const BLUE = "#3a97f5";
const RED = "#f55d5d";
const ORANGE = "#f5a03c";

const token = (category: FileCategory, fallback: string): string =>
  `var(--sito-file-icon-${category}, ${fallback})`;

// One CSS colour per category, for category badges and optional coloured file glyphs. Each is an
// app-neutral custom property (`--sito-file-icon-<category>`) with a hex fallback, so an app can
// re-theme any category by defining the property and get sensible colours when it does not.
export const FILE_CATEGORY_COLORS: Readonly<Record<FileCategory, string>> = {
  [FILE_CATEGORY.ARCHIVE]: token(FILE_CATEGORY.ARCHIVE, GRAY),
  [FILE_CATEGORY.AUDIO]: token(FILE_CATEGORY.AUDIO, PURPLE),
  [FILE_CATEGORY.VIDEO]: token(FILE_CATEGORY.VIDEO, RED),
  [FILE_CATEGORY.IMAGE]: token(FILE_CATEGORY.IMAGE, GREEN),
  [FILE_CATEGORY.PDF]: token(FILE_CATEGORY.PDF, RED),
  [FILE_CATEGORY.WORD]: token(FILE_CATEGORY.WORD, BLUE),
  [FILE_CATEGORY.SPREADSHEET]: token(FILE_CATEGORY.SPREADSHEET, GREEN),
  [FILE_CATEGORY.CSV]: token(FILE_CATEGORY.CSV, GREEN),
  [FILE_CATEGORY.PRESENTATION]: token(FILE_CATEGORY.PRESENTATION, ORANGE),
  [FILE_CATEGORY.CODE]: token(FILE_CATEGORY.CODE, ORANGE),
  [FILE_CATEGORY.TEXT]: token(FILE_CATEGORY.TEXT, GRAY),
  [FILE_CATEGORY.MARKDOWN]: token(FILE_CATEGORY.MARKDOWN, BLUE),
};

// The CSS colour for a category (see FILE_CATEGORY_COLORS).
export const fileCategoryColor = (category: FileCategory): string =>
  FILE_CATEGORY_COLORS[category];
