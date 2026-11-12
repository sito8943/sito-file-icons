export declare const FILE_CATEGORY: {
    readonly ARCHIVE: "archive";
    readonly AUDIO: "audio";
    readonly VIDEO: "video";
    readonly IMAGE: "image";
    readonly PDF: "pdf";
    readonly WORD: "word";
    readonly SPREADSHEET: "spreadsheet";
    readonly CSV: "csv";
    readonly PRESENTATION: "presentation";
    readonly CODE: "code";
    readonly TEXT: "text";
    readonly MARKDOWN: "markdown";
};
export type FileCategory = (typeof FILE_CATEGORY)[keyof typeof FILE_CATEGORY];
export declare const FILE_CATEGORY_ORDER: readonly FileCategory[];
export type FileTypeExtensions = Record<FileCategory, string[]>;
export declare const DEFAULT_FILE_TYPE_EXTENSIONS: FileTypeExtensions;
