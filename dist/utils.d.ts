import { type FileCategory, type FileTypeExtensions } from "./constants";
export declare const normalizeExtension: (raw: string) => string;
export declare const normalizeFileTypeExtensions: (stored: Partial<FileTypeExtensions> | undefined) => FileTypeExtensions;
export declare const extensionOf: (fileName: string) => string;
export declare const categoryOf: (extensions: FileTypeExtensions, extension: string) => FileCategory | null;
export declare const isCategory: (extensions: FileTypeExtensions, extension: string, ...categories: readonly FileCategory[]) => boolean;
export declare const conflictingCategory: (extensions: FileTypeExtensions, extension: string, except: FileCategory) => FileCategory | null;
