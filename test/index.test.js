// Runs against the built ESM output (`pnpm test` builds first via `pretest`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  faFile,
  faFileCode,
  faFileImage,
  faFileLines,
  faFileZipper,
} from "@fortawesome/free-solid-svg-icons";

import {
  DEFAULT_FILE_TYPE_EXTENSIONS,
  FILE_CATEGORY,
  FILE_CATEGORY_COLORS,
  FILE_CATEGORY_ORDER,
  FILE_ICONS,
  categoryOf,
  conflictingCategory,
  extensionOf,
  fileCategoryColor,
  fileIconFor,
  getFileIcon,
  isCategory,
  normalizeExtension,
  normalizeFileTypeExtensions,
} from "../dist/index.js";

test("normalizeExtension lowercases, trims and strips leading dots", () => {
  assert.equal(normalizeExtension(".OPUS"), "opus");
  assert.equal(normalizeExtension("  ..Md "), "md");
  assert.equal(normalizeExtension("ts"), "ts");
  assert.equal(normalizeExtension(""), "");
});

test("categoryOf resolves known extensions in any casing", () => {
  const map = DEFAULT_FILE_TYPE_EXTENSIONS;
  assert.equal(categoryOf(map, "png"), FILE_CATEGORY.IMAGE);
  assert.equal(categoryOf(map, ".PNG"), FILE_CATEGORY.IMAGE);
  assert.equal(categoryOf(map, "md"), FILE_CATEGORY.MARKDOWN);
  assert.equal(categoryOf(map, "unknownext"), null);
  assert.equal(categoryOf(map, ""), null);
});

test("categoryOf tolerates a partial map and respects FILE_CATEGORY_ORDER", () => {
  assert.equal(categoryOf({ code: ["ts"] }, "ts"), FILE_CATEGORY.CODE);
  assert.equal(categoryOf({ code: ["ts"] }, "png"), null);
  assert.equal(categoryOf({ text: ["x"], archive: ["x"] }, "x"), FILE_CATEGORY.ARCHIVE);
});

test("isCategory and conflictingCategory", () => {
  const map = DEFAULT_FILE_TYPE_EXTENSIONS;
  assert.equal(isCategory(map, "mp4", FILE_CATEGORY.AUDIO, FILE_CATEGORY.VIDEO), true);
  assert.equal(isCategory(map, "mp4", FILE_CATEGORY.IMAGE), false);
  assert.equal(conflictingCategory(map, ".ZIP", FILE_CATEGORY.CODE), FILE_CATEGORY.ARCHIVE);
  assert.equal(conflictingCategory(map, "zip", FILE_CATEGORY.ARCHIVE), null);
});

test("normalizeFileTypeExtensions fills missing categories and normalises", () => {
  const out = normalizeFileTypeExtensions({ code: [".TS"], bogus: ["x"] });
  assert.deepEqual(Object.keys(out), [...FILE_CATEGORY_ORDER]);
  assert.deepEqual(out.code, ["ts"]);
  assert.deepEqual(out.image, DEFAULT_FILE_TYPE_EXTENSIONS.image);
});

test("extensionOf", () => {
  assert.equal(extensionOf("a/b/photo.JPG"), "jpg");
  assert.equal(extensionOf("archive.tar.gz"), "gz");
  assert.equal(extensionOf(".gitignore"), "");
  assert.equal(extensionOf("Makefile"), "");
  assert.equal(extensionOf("C:\\dir.d\\README"), "");
});

test("fileIconFor picks the category glyph from a file name", () => {
  assert.equal(fileIconFor("main.ts"), faFileCode);
  assert.equal(fileIconFor("PHOTO.PNG"), faFileImage);
  assert.equal(fileIconFor("notes.md"), faFileLines);
  assert.equal(fileIconFor("backup.tar.gz"), faFileZipper);
});

test("fileIconFor falls back to faFile", () => {
  assert.equal(fileIconFor(".gitignore"), faFile);
  assert.equal(fileIconFor(".md"), faFile);
  assert.equal(fileIconFor("Makefile"), faFile);
  assert.equal(fileIconFor("data.unknownext"), faFile);
  assert.equal(fileIconFor(""), faFile);
});

test("fileIconFor honours a custom extension map", () => {
  const map = normalizeFileTypeExtensions({ code: ["foo"] });
  assert.equal(fileIconFor("x.foo", map), faFileCode);
  assert.equal(fileIconFor("x.ts", map), faFile);
});

test("getFileIcon with and without an extension map", () => {
  assert.equal(getFileIcon("ts"), faFileCode);
  assert.equal(getFileIcon(DEFAULT_FILE_TYPE_EXTENSIONS, ".TS"), faFileCode);
  assert.equal(getFileIcon("nope"), faFile);
  assert.ok(FILE_ICONS.includes(faFile));
});

test("category colours are app-neutral custom properties with fallbacks", () => {
  for (const category of FILE_CATEGORY_ORDER) {
    assert.match(
      FILE_CATEGORY_COLORS[category],
      new RegExp(`^var\\(--sito-file-icon-${category}, #[0-9a-f]{6}\\)$`),
    );
    assert.equal(fileCategoryColor(category), FILE_CATEGORY_COLORS[category]);
  }
});

test("CommonJS build exposes the same API", () => {
  const cjs = createRequire(import.meta.url)("../dist/index.cjs");
  assert.equal(typeof cjs.fileIconFor, "function");
  assert.equal(cjs.categoryOf(cjs.DEFAULT_FILE_TYPE_EXTENSIONS, "pdf"), "pdf");
});
