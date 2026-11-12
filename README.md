# `@sito/file-icons`

> Install from git by tag:
> `"@sito/file-icons": "github:sito8943/sito-file-icons#v0.1.0"` (or `link:` to a local checkout).
> `dist/` is committed so consumers need no build step (no `prepare` script on purpose — pnpm blocks
> build scripts of git dependencies); run `pnpm build` and commit `dist/` with every change.

Framework-agnostic file-type categories, FontAwesome file glyphs and category colours shared by Sito
applications. Extracted from Sito File Browser (`src/shared/formats` + the file-category constants)
so Sito File Browser and Sito Editor resolve file icons the same way.

Peer dependencies: `@fortawesome/fontawesome-svg-core` and `@fortawesome/free-solid-svg-icons` `^7.2.0`.

```tsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  FOLDER_ICON,
  categoryOf,
  fileCategoryColor,
  fileIconFor,
  DEFAULT_FILE_TYPE_EXTENSIONS,
} from "@sito/file-icons";

const EntryIcon = ({ name, isDir }: { name: string; isDir: boolean }) =>
  isDir ? <FontAwesomeIcon icon={FOLDER_ICON} /> : <FontAwesomeIcon icon={fileIconFor(name)} />;

// User-configurable extension map: pass it as the second argument.
fileIconFor("notes.mdx", { ...DEFAULT_FILE_TYPE_EXTENSIONS, markdown: ["md", "mdx"] });

// Optional category colour: `var(--sito-file-icon-<category>, <fallback hex>)`.
const category = categoryOf(DEFAULT_FILE_TYPE_EXTENSIONS, "png");
const color = category ? fileCategoryColor(category) : undefined;
```

Main exports: `FILE_CATEGORY`, `FILE_CATEGORY_ORDER`, `DEFAULT_FILE_TYPE_EXTENSIONS`,
`normalizeExtension`, `normalizeFileTypeExtensions`, `extensionOf`, `categoryOf`, `isCategory`,
`conflictingCategory`, `getFileIcon`, `fileIconFor`, `FILE_ICON_REGISTRY`, `FILE_ICONS`,
`FOLDER_ICON`, `FOLDER_OPEN_ICON`, `FILE_CATEGORY_COLORS`, `fileCategoryColor`.

Theme a category by defining its custom property, e.g. `--sito-file-icon-code: #f5a03c`.

```sh
pnpm install
pnpm build   # dist/ (ESM, CJS, d.ts)
pnpm test    # builds, then node:test against dist/
```
