import {
  DEFAULT_FILE_TYPE_EXTENSIONS,
  FILE_CATEGORY_ORDER,
  type FileCategory,
  type FileTypeExtensions,
} from "./constants";

// Extensions are compared lowercase and without the leading dot, so ".OPUS", "OPUS" and "opus"
// are the same entry no matter whether they came from an editor or from a hand-edited file.
export const normalizeExtension = (raw: string): string =>
  raw.trim().toLowerCase().replace(/^\.+/, "");

// Fill in categories a stored map is missing and drop keys the library does not know about: a
// shallow settings merge can carry a partial map.
export const normalizeFileTypeExtensions = (
  stored: Partial<FileTypeExtensions> | undefined,
): FileTypeExtensions =>
  Object.fromEntries(
    FILE_CATEGORY_ORDER.map((category) => [
      category,
      (stored?.[category] ?? DEFAULT_FILE_TYPE_EXTENSIONS[category]).map(
        normalizeExtension,
      ),
    ]),
  ) as FileTypeExtensions;

// The extension of a file name (or path): the part after the last dot of the base name, normalised.
// Dotfiles (".gitignore") and names without a dot have no extension (empty string).
export const extensionOf = (fileName: string): string => {
  const base = fileName.split(/[\\/]/).pop() ?? "";
  const dot = base.lastIndexOf(".");
  return dot > 0 ? normalizeExtension(base.slice(dot + 1)) : "";
};

// The category an extension belongs to, or null when no category claims it.
export const categoryOf = (
  extensions: FileTypeExtensions,
  extension: string,
): FileCategory | null => {
  const ext = normalizeExtension(extension);
  // Optional-chained: a map merged shallowly can be missing a category entirely, and a missing
  // category simply claims nothing.
  return (
    FILE_CATEGORY_ORDER.find((category) =>
      extensions[category]?.includes(ext),
    ) ?? null
  );
};

// Whether the extension belongs to any of the given categories.
export const isCategory = (
  extensions: FileTypeExtensions,
  extension: string,
  ...categories: readonly FileCategory[]
): boolean => {
  const category = categoryOf(extensions, extension);
  return category !== null && categories.includes(category);
};

// The category currently holding this extension, ignoring `except` (the category being edited).
// Drives duplicate rejection in a settings editor: one extension, one category.
export const conflictingCategory = (
  extensions: FileTypeExtensions,
  extension: string,
  except: FileCategory,
): FileCategory | null => {
  const ext = normalizeExtension(extension);
  return (
    FILE_CATEGORY_ORDER.find(
      (category) => category !== except && extensions[category]?.includes(ext),
    ) ?? null
  );
};
