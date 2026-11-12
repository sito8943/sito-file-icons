'use strict';

var freeSolidSvgIcons = require('@fortawesome/free-solid-svg-icons');

// The file-type categories an extension can belong to. A category decides everything an app does
// by file type: which glyph an entry shows, whether it can be thumbnailed, and whether a built-in
// preview can open it. Users map extra extensions onto these (they pick the category, never the
// glyph), so the set itself is closed.
const FILE_CATEGORY = {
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
};
// Resolution order: the first category whose extensions contain the one looked up wins. An
// extension should only live in one category, so this is only a tie-break for a hand-edited map.
// Also the order a settings editor should list them in.
const FILE_CATEGORY_ORDER = [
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
// The default extension map. Mirrors sito-file-browser's DEFAULT_FILE_TYPE_EXTENSIONS (and its Rust
// default_file_type_extensions()).
const DEFAULT_FILE_TYPE_EXTENSIONS = {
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

// Fallback palette, close to sito-file-browser's --color-tag-* tokens.
const GRAY = "#98989d";
const GREEN = "#66c54f";
const PURPLE = "#aa6cd9";
const BLUE = "#3a97f5";
const RED = "#f55d5d";
const ORANGE = "#f5a03c";
const token = (category, fallback) => `var(--sito-file-icon-${category}, ${fallback})`;
// One CSS colour per category, for category badges and optional coloured file glyphs. Each is an
// app-neutral custom property (`--sito-file-icon-<category>`) with a hex fallback, so an app can
// re-theme any category by defining the property and get sensible colours when it does not.
const FILE_CATEGORY_COLORS = {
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
const fileCategoryColor = (category) => FILE_CATEGORY_COLORS[category];

// Extensions are compared lowercase and without the leading dot, so ".OPUS", "OPUS" and "opus"
// are the same entry no matter whether they came from an editor or from a hand-edited file.
const normalizeExtension = (raw) => raw.trim().toLowerCase().replace(/^\.+/, "");
// Fill in categories a stored map is missing and drop keys the library does not know about: a
// shallow settings merge can carry a partial map.
const normalizeFileTypeExtensions = (stored) => Object.fromEntries(FILE_CATEGORY_ORDER.map((category) => [
    category,
    (stored?.[category] ?? DEFAULT_FILE_TYPE_EXTENSIONS[category]).map(normalizeExtension),
]));
// The extension of a file name (or path): the part after the last dot of the base name, normalised.
// Dotfiles (".gitignore") and names without a dot have no extension (empty string).
const extensionOf = (fileName) => {
    const base = fileName.split(/[\\/]/).pop() ?? "";
    const dot = base.lastIndexOf(".");
    return dot > 0 ? normalizeExtension(base.slice(dot + 1)) : "";
};
// The category an extension belongs to, or null when no category claims it.
const categoryOf = (extensions, extension) => {
    const ext = normalizeExtension(extension);
    // Optional-chained: a map merged shallowly can be missing a category entirely, and a missing
    // category simply claims nothing.
    return (FILE_CATEGORY_ORDER.find((category) => extensions[category]?.includes(ext)) ?? null);
};
// Whether the extension belongs to any of the given categories.
const isCategory = (extensions, extension, ...categories) => {
    const category = categoryOf(extensions, extension);
    return category !== null && categories.includes(category);
};
// The category currently holding this extension, ignoring `except` (the category being edited).
// Drives duplicate rejection in a settings editor: one extension, one category.
const conflictingCategory = (extensions, extension, except) => {
    const ext = normalizeExtension(extension);
    return (FILE_CATEGORY_ORDER.find((category) => category !== except && extensions[category]?.includes(ext)) ?? null);
};

// Declarative file-category → glyph registry. Which extensions land in a category is the user's
// call; the glyph for a category is not. Extend by adding a category + row, no branching.
const FILE_ICON_REGISTRY = {
    [FILE_CATEGORY.ARCHIVE]: freeSolidSvgIcons.faFileZipper,
    [FILE_CATEGORY.AUDIO]: freeSolidSvgIcons.faFileAudio,
    [FILE_CATEGORY.VIDEO]: freeSolidSvgIcons.faFileVideo,
    [FILE_CATEGORY.IMAGE]: freeSolidSvgIcons.faFileImage,
    [FILE_CATEGORY.PDF]: freeSolidSvgIcons.faFilePdf,
    [FILE_CATEGORY.WORD]: freeSolidSvgIcons.faFileWord,
    [FILE_CATEGORY.SPREADSHEET]: freeSolidSvgIcons.faFileExcel,
    [FILE_CATEGORY.CSV]: freeSolidSvgIcons.faFileCsv,
    [FILE_CATEGORY.PRESENTATION]: freeSolidSvgIcons.faFilePowerpoint,
    [FILE_CATEGORY.CODE]: freeSolidSvgIcons.faFileCode,
    [FILE_CATEGORY.TEXT]: freeSolidSvgIcons.faFileLines,
    [FILE_CATEGORY.MARKDOWN]: freeSolidSvgIcons.faFileLines,
};
// The glyph for a file no category claims.
const GENERIC_FILE_ICON = freeSolidSvgIcons.faFile;
const FOLDER_ICON = freeSolidSvgIcons.faFolder;
const FOLDER_OPEN_ICON = freeSolidSvgIcons.faFolderOpen;
function getFileIcon(extensionsOrExtension, extension) {
    const [extensions, ext] = typeof extensionsOrExtension === "string"
        ? [DEFAULT_FILE_TYPE_EXTENSIONS, extensionsOrExtension]
        : [extensionsOrExtension, extension ?? ""];
    const category = categoryOf(extensions, ext);
    return category ? FILE_ICON_REGISTRY[category] : GENERIC_FILE_ICON;
}
// Glyph for a file by name (or path): the extension is the part after the last dot; dotfiles like
// ".gitignore" have none and get the generic glyph.
const fileIconFor = (fileName, extensions = DEFAULT_FILE_TYPE_EXTENSIONS) => getFileIcon(extensions, extensionOf(fileName));
// Every glyph getFileIcon can return, for pre-rendering them (e.g. as native drag previews).
const FILE_ICONS = [
    ...Object.values(FILE_ICON_REGISTRY),
    GENERIC_FILE_ICON,
];

exports.DEFAULT_FILE_TYPE_EXTENSIONS = DEFAULT_FILE_TYPE_EXTENSIONS;
exports.FILE_CATEGORY = FILE_CATEGORY;
exports.FILE_CATEGORY_COLORS = FILE_CATEGORY_COLORS;
exports.FILE_CATEGORY_ORDER = FILE_CATEGORY_ORDER;
exports.FILE_ICONS = FILE_ICONS;
exports.FILE_ICON_REGISTRY = FILE_ICON_REGISTRY;
exports.FOLDER_ICON = FOLDER_ICON;
exports.FOLDER_OPEN_ICON = FOLDER_OPEN_ICON;
exports.GENERIC_FILE_ICON = GENERIC_FILE_ICON;
exports.categoryOf = categoryOf;
exports.conflictingCategory = conflictingCategory;
exports.extensionOf = extensionOf;
exports.fileCategoryColor = fileCategoryColor;
exports.fileIconFor = fileIconFor;
exports.getFileIcon = getFileIcon;
exports.isCategory = isCategory;
exports.normalizeExtension = normalizeExtension;
exports.normalizeFileTypeExtensions = normalizeFileTypeExtensions;
