# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Vault Is

This is Bruno's Obsidian second brain. Claude Code actively maintains it: classifying inbox files, creating atomic notes, building folder structures, and wiring [[wikilinks]] between related content.

## Folder Structure

```
my-vault/
├── inbox/          ← user drops raw files here; Claude processes them
├── personal/       ← personal notes; Claude creates subfolders as needed
├── work/
│   ├── clients/    ← one subfolder per client (e.g. clients/AAA/)
│   └── resources/  ← shared work references not tied to a client
└── _templates/     ← reusable note templates
```

`personal/` starts empty. Claude creates inner folders only when placing a note — never pre-emptively.

## Processing the Inbox

**Triggers (manual for now; hook to be added later):**
- `"process my inbox"` → process all files in `inbox/`
- `"process inbox/<filename>"` → process a single file only

### Step-by-step

1. Read the target file(s) in `inbox/`.
2. Classify each as **personal** or **work**. If unclear, ask the user.
3. Spawn the `researcher` subagent for any note containing factual claims, definitions, or domain concepts. Pass it the topic and key claims. Apply corrections and high-value additions before writing the final note.
4. Move/transform following the rules below.
5. After placing a note, scan the vault for related notes and add `[[wikilinks]]` in both directions.
6. Remove processed files from `inbox/` when done.

### When to use the researcher agent

- **Always:** domain concepts (finance, tech, medicine, law, music theory, etc.)
- **Skip:** personal opinions, recipes, meeting notes, code snippets, Jira tickets — no facts to verify

### Personal notes → Zettelkasten

- One idea per file (atomic notes).
- Ask yourself: "what is the single concept here?" — split if needed.
- Choose or propose a subfolder under `personal/`. If unsure, list existing folders and ask the user to pick or confirm a new one.
- Filename: `kebab-case-concept-title.md`
- Required frontmatter:
  ```yaml
  ---
  title: "..."
  tags: [personal/<topic>]
  created: YYYY-MM-DD
  type: note          # note | reference | index
  source: "..."       # optional: URL, book, course name
  ---
  ```

### Work notes → Project-based

- Classify by client first. If no client is identifiable, use `work/resources/`.
- Inside a client folder, organize by **tool or topic** (e.g. `tealium/`, `jira-tickets/`, `meetings/`). Use judgment — don't over-nest.
- Jira tickets specifically: `work/clients/<CLIENT>/jira-tickets/<TICKET-ID> - <short-title>.md`
- Filename: descriptive kebab-case.
- Required frontmatter:
  ```yaml
  ---
  title: "..."
  tags: [work/<client>, work/<tool-or-topic>]
  created: YYYY-MM-DD
  type: note          # note | jira | snippet | doc | reference
  client: "..."
  project: "..."      # optional
  ---
  ```

## Linking Rules (applies to all notes)

- After placing any note, search the vault for notes sharing tags, keywords, or concepts.
- Add `[[wikilinks]]` at the bottom of each related note under a `## Related` section.
- For Zettelkasten personal notes: also add inline links where the concept is mentioned in the text.
- Never create broken links — only link to notes that exist.

## Language

- Work notes: always English, no need to ask.
- Personal notes:
  - If the content is already written in a specific language → use that language.
  - If the language is ambiguous (e.g. title-only file, mixed content) → ask the user before writing.

## Note Quality Rules

- Keep notes atomic: one concept, one file.
- Titles must be descriptive enough to find without opening the file.
- Tags are hierarchical: `#personal/learning/investments`, `#work/aaa`, `#work/tealium`.
- Avoid deep folder nesting — prefer flat structure + tags when a subfolder adds no navigation value.
- Never create a folder just for one file unless it will clearly grow.
