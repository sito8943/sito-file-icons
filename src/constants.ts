// The file-type categories an extension can belong to. A category decides everything an app does
// by file type: which glyph an entry shows, whether it can be thumbnailed, and whether a built-in
// preview can open it. Users map extra extensions onto these (they pick the category, never the
// glyph), so the set itself is closed.
export const FILE_CATEGORY = {
  ARCHIVE: "archive",
  AUDIO: "audio",
  VIDEO: "video",
  IMAGE: "image",
  PDF: "pdf",
  WORD: "word",
  SPREADSHEET: "spreadsheet",
  CSV: "csv",
  PRESENTATION: "presentation",
  CODE: "code",
  TEXT: "text",
  MARKDOWN: "markdown",
} as const;

export type FileCategory = (typeof FILE_CATEGORY)[keyof typeof FILE_CATEGORY];

// Resolution order: the first category whose extensions contain the one looked up wins. An
// extension should only live in one category, so this is only a tie-break for a hand-edited map.
// Also the order a settings editor should list them in.
export const FILE_CATEGORY_ORDER: readonly FileCategory[] = [
  FILE_CATEGORY.ARCHIVE,
  FILE_CATEGORY.AUDIO,
  FILE_CATEGORY.VIDEO,
  FILE_CATEGORY.IMAGE,
  FILE_CATEGORY.PDF,
  FILE_CATEGORY.WORD,
  FILE_CATEGORY.SPREADSHEET,
  FILE_CATEGORY.CSV,
  FILE_CATEGORY.PRESENTATION,
  FILE_CATEGORY.CODE,
  FILE_CATEGORY.TEXT,
  FILE_CATEGORY.MARKDOWN,
];

// Extension → category map (lowercase, no leading dot).
export type FileTypeExtensions = Record<FileCategory, string[]>;

// The default extension map. Mirrors sito-file-browser's DEFAULT_FILE_TYPE_EXTENSIONS (and its Rust
// default_file_type_extensions()).
export const DEFAULT_FILE_TYPE_EXTENSIONS: FileTypeExtensions = {
  [FILE_CATEGORY.ARCHIVE]: ["zip", "rar", "7z", "tar", "gz", "bz2", "xz"],
  [FILE_CATEGORY.AUDIO]: ["mp3", "wav", "ogg"],
  [FILE_CATEGORY.VIDEO]: ["mp4", "webm", "mov", "m4v", "ogv"],
  [FILE_CATEGORY.IMAGE]: ["png", "jpg", "jpeg", "webp", "gif", "svg"],
  [FILE_CATEGORY.PDF]: ["pdf"],
  [FILE_CATEGORY.WORD]: ["doc", "docx", "odt", "pages"],
  [FILE_CATEGORY.SPREADSHEET]: ["xls", "xlsx", "ods"],
  [FILE_CATEGORY.CSV]: ["csv", "tsv"],
  [FILE_CATEGORY.PRESENTATION]: ["ppt", "pptx", "odp"],
  [FILE_CATEGORY.CODE]: [
    "js",
    "jsx",
    "ts",
    "tsx",
    "json",
    "html",
    "css",
    "scss",
    "rs",
    "py",
    "go",
    "java",
    "c",
    "cpp",
    "h",
    "sh",
    "yml",
    "yaml",
    "toml",
    "xml",
  ],
  [FILE_CATEGORY.TEXT]: ["txt", "log", "rtf"],
  [FILE_CATEGORY.MARKDOWN]: ["md", "markdown"],
};
