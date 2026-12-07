# How to insert new content

There are several ways to insert new content into the project. This project supports two structures sorted after priority:
1. Frontmatter indexing
2. Filename indexing
3. Alphabetical order

There is no need for Frontmatter indexing as filename indexing takes precedence. In case of two files sharing the same index, frontmatter indexing is used. If two files share the same index and frontmatter, alphabetical order decides.

## Frontmatter indexing guide

This type of indexing works for `.md`, `.mdx` and `.astro` files when filename indexing is not used.

1. Create a new file in the appropriate directory under `src/pages/ExampleDir/0x-filename.astro`.
2. Add a YAML frontmatter block at the top of the file with an `index` field.
```
---
title: filename
order: 2
---
```
3. Make sure the file is named using lowercase letters, hyphens, and numbers only (e.g., `0x-example-file.md`).
4. Commit and push your changes to trigger the site rebuild

## Filename indexing guide

This type of indexing works for all filetypes.

1. Create a new file in the appropriate directory under `src/pages/ExampleDir/0x-something.extension`. Make sure the indexing is correct in relation to where you want to place the documentation. If two files share the same index, alfabetical order decides.
2. Make sure the file is named using lowercase letters, hyphens, and numbers only (e.g., `0x-hello-world.extension`)
3. Commit and push your changes to trigger the site rebuild
