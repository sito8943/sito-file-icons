export {
  DEFAULT_FILE_TYPE_EXTENSIONS,
  FILE_CATEGORY,
  FILE_CATEGORY_ORDER,
} from "./constants";
export type { FileCategory, FileTypeExtensions } from "./constants";
export { FILE_CATEGORY_COLORS, fileCategoryColor } from "./colors";
export {
  categoryOf,
  conflictingCategory,
  extensionOf,
  isCategory,
  normalizeExtension,
  normalizeFileTypeExtensions,
} from "./utils";
export {
  FILE_ICON_REGISTRY,
  FILE_ICONS,
  FOLDER_ICON,
  FOLDER_OPEN_ICON,
  GENERIC_FILE_ICON,
  fileIconFor,
  getFileIcon,
} from "./fileIcon";
