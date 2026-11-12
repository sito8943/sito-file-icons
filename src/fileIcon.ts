import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faFile,
  faFileAudio,
  faFileCode,
  faFileCsv,
  faFileExcel,
  faFileImage,
  faFileLines,
  faFilePdf,
  faFilePowerpoint,
  faFileVideo,
  faFileWord,
  faFileZipper,
  faFolder,
  faFolderOpen,
} from "@fortawesome/free-solid-svg-icons";

import {
  DEFAULT_FILE_TYPE_EXTENSIONS,
  FILE_CATEGORY,
  type FileCategory,
  type FileTypeExtensions,
} from "./constants";
import { categoryOf, extensionOf } from "./utils";

// Declarative file-category → glyph registry. Which extensions land in a category is the user's
// call; the glyph for a category is not. Extend by adding a category + row, no branching.
export const FILE_ICON_REGISTRY: Readonly<Record<FileCategory, IconDefinition>> = {
  [FILE_CATEGORY.ARCHIVE]: faFileZipper,
  [FILE_CATEGORY.AUDIO]: faFileAudio,
  [FILE_CATEGORY.VIDEO]: faFileVideo,
  [FILE_CATEGORY.IMAGE]: faFileImage,
  [FILE_CATEGORY.PDF]: faFilePdf,
  [FILE_CATEGORY.WORD]: faFileWord,
  [FILE_CATEGORY.SPREADSHEET]: faFileExcel,
  [FILE_CATEGORY.CSV]: faFileCsv,
  [FILE_CATEGORY.PRESENTATION]: faFilePowerpoint,
  [FILE_CATEGORY.CODE]: faFileCode,
  [FILE_CATEGORY.TEXT]: faFileLines,
  [FILE_CATEGORY.MARKDOWN]: faFileLines,
};

// The glyph for a file no category claims.
export const GENERIC_FILE_ICON: IconDefinition = faFile;

export const FOLDER_ICON: IconDefinition = faFolder;
export const FOLDER_OPEN_ICON: IconDefinition = faFolderOpen;

// Glyph for a file by extension; the generic file icon when no category claims it. The extension
// map defaults to DEFAULT_FILE_TYPE_EXTENSIONS when omitted.
export function getFileIcon(extension: string): IconDefinition;
export function getFileIcon(
  extensions: FileTypeExtensions,
  extension: string,
): IconDefinition;
export function getFileIcon(
  extensionsOrExtension: FileTypeExtensions | string,
  extension?: string,
): IconDefinition {
  const [extensions, ext] =
    typeof extensionsOrExtension === "string"
      ? [DEFAULT_FILE_TYPE_EXTENSIONS, extensionsOrExtension]
      : [extensionsOrExtension, extension ?? ""];
  const category = categoryOf(extensions, ext);
  return category ? FILE_ICON_REGISTRY[category] : GENERIC_FILE_ICON;
}

// Glyph for a file by name (or path): the extension is the part after the last dot; dotfiles like
// ".gitignore" have none and get the generic glyph.
export const fileIconFor = (
  fileName: string,
  extensions: FileTypeExtensions = DEFAULT_FILE_TYPE_EXTENSIONS,
): IconDefinition => getFileIcon(extensions, extensionOf(fileName));

// Every glyph getFileIcon can return, for pre-rendering them (e.g. as native drag previews).
export const FILE_ICONS: readonly IconDefinition[] = [
  ...Object.values(FILE_ICON_REGISTRY),
  GENERIC_FILE_ICON,
];
