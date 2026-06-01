---
name: create-confluence-design-doc-from-branch
description: Create a Confluence design document for the commits in the current git branch and publish it under a user-provided Confluence parent page, anchored to the Jira issue in the branch name. Use when the user wants a design doc drafted or published from branch commits.
---

# Create Confluence Design Doc From Branch

## Overview

Create a design document for the current branch in a repository by combining:

- the active checked out git branch
- the Jira issue referenced in that branch name
- the commits that belong to the branch
- the code changes introduced by those commits
- a target parent Confluence page where the new page should be created
- the local reference file at `references/confluence-design-doc-reference.md`, which defines how the Confluence page should look

The branch commits and the code changes inside those commits are the primary source of truth. Jira is required as the design-doc anchor, even when code remains the primary evidence.
This skill is read-only with respect to the repository and Jira. It may inspect branch state, commit history, per-commit changes, files, and Jira issue data, but it must not modify code, git state, or Jira content.

## Required Inputs

Collect this before drafting:

- `parent_page`: Confluence parent page URL or page ID where the new page should be created

This is the only required user input.

Do not invent `parent_page` or any other missing user input.
If `parent_page` is not provided, ask the user for it and stop.

## Guardrails

- Read context only from:
    - the current git branch and the commits that belong to it
    - the Jira issue referenced by the branch name
    - the user-provided parent page details needed for Confluence creation
    - the local reference file `references/confluence-design-doc-reference.md`
- Do not modify repository files, except for creating a temporary working directory for the generated `README.md` copy when this workflow requires it.
- You have read-only access to the git branch.
- Git, the repository, branches, commits, and history are strictly read-only for this skill.
- Do not create commits, amend commits, rebase, merge, stash, reset, checkout another branch, or change git state.
- Do not ever make any changes to the branch.
- Do not edit Jira issues, comments, fields, or links.
- Read Jira only. Never modify the Jira issue or add comments.
- Do not execute repository scripts, automation commands, package-manager commands, or app runners for this workflow.
- Populate the `Testing` section from code diffs, changed files, existing test files, and implementation details only. Do not execute the test suite.
- Do not use commit messages alone, unverified assumptions, or unrelated tickets as primary evidence.
- Do not invent `parent_page`, `source_branch`, `fork_point`, `page_title`, templates, or any other missing user input.
- If `parent_page` is missing, ask the user to provide it and stop immediately. Do not analyze the repo, draft content, or create the Confluence page until it is provided.
- Treat uncommitted working tree changes as out of scope unless the user explicitly asks for them.
- Analyze only the currently checked out local branch.
- A branch that exists on remote is supported only if it has been fetched and checked out locally for analysis.
- If the branch name does not contain a supported Jira key, stop immediately.
- If Jira details cannot be fetched for the extracted Jira key, stop immediately.
- If Jira data is thin but the Jira issue is valid and accessible, continue using the branch commits and code changes as the primary source of truth.
- Do not ask the user for any additional inputs by default. Derive the rest of the context from the repository and branch state when possible.
- Do not delete the parent Confluence page, the created Confluence page, or any other Confluence page.
- Do not create a duplicate Confluence child page under the same parent with the same resolved title.
- Only create a new Confluence child page under the provided parent page.
- After creating the page in the current run, only edit that newly created page if a follow-up fix is strictly necessary in the same run. Do not edit any other Confluence page.
- If you create a temporary `README.md` copy of the design doc, create it in a unique temporary run directory under the current working directory where the skill is being executed.
- Keep that temporary run directory clearly isolated from source files and treat it as a disposable working artifact for the current run only.

## Workflow

### 1) Verify Git Repository

- Verify the current working directory is a git repository.
- If the current working directory is not a git repository:
    - tell the user that the current directory is not a git repository
    - stop immediately
    - do not draft the design doc
    - do not create or update any Confluence page

### 2) Validate Parent Confluence Page Input

- Confirm that `parent_page` was provided.
- If `parent_page` is missing:
    - ask the user to provide the Confluence parent page URL or page ID
    - stop immediately
    - do not analyze the repository
    - do not draft the design doc
    - do not create or update any Confluence page
- Resolve the supplied `parent_page` as a Confluence page URL or page ID.
- Verify that the parent page is accessible by reading it without making any changes.
- Confirm that it can be used as the parent for a new child page, using read-only validation or permission checks when available.
- If the parent page cannot be resolved, is not accessible, or clearly cannot be used as a parent page, tell the user and stop immediately.

### 3) Resolve Repository Context

- Resolve the branch to analyze by reading the current branch with `git rev-parse --abbrev-ref HEAD`.
- If the current repository state is detached HEAD or does not resolve to a local branch name, tell the user to check out the target branch locally and stop immediately.
- This skill supports:
    - a local branch with local commits that are not yet pushed
    - a branch that has already been pushed, as long as it is fetched and checked out locally
- This skill does not support analyzing a branch that exists only on remote and is not checked out locally.
- Extract the Jira key from the resolved branch name using one of these patterns:
    - `EHRM-[0-9]+`
    - `CDA-[0-9]+`
- Support branch names such as:
    - `bug/hthadepa-EHRM-73240-audits-missing-for-histories-UI`
    - `feature/mayanand-EHRM-47529-Fix-NonInteractiveElement`
- If no supported Jira key is present in the branch name, tell the user and stop immediately.

### 4) Pull Jira Context

- If a Jira key was extracted, fetch the issue details.
- If Jira details cannot be fetched for that Jira key, tell the user and stop immediately.
- Try to extract useful design intent from:
    - title
    - summary
    - description
    - comments
- If the Jira issue is retrievable but the title is missing, empty, or unusable, continue using the branch commits and code changes for the design content and derive a short fallback title from the branch implementation.
- Use Jira details only when they add clear signal that is relevant to the implemented changes.
- If the Jira title, description, and comments do not provide useful information, continue with the branch commits and code changes only.
- If Jira details are sparse, outdated, or conflict with the commit history or code changes, trust the branch commits and implementation.
- Do not pad the design doc with weak Jira content just because it exists.

### 5) Determine the Branch Commit Set

- Find the best source branch and fork point for identifying which commits belong to the current branch and excluding inherited changes from the branch it was created from.
- Prefer, in order:
    1. a clearly identifiable non-current local branch that appears to be the source branch
    2. a clearly identifiable non-current remote branch that appears to be the source branch
    3. `origin/main`
    4. `origin/master`
    5. another clearly resolvable default branch from repository state
- Never use the branch's own upstream remote ref, such as `origin/<current_branch>`, as the source branch for commit-range discovery.
- Use repository state to identify the most plausible source branch or fork point. If multiple candidates are plausible and no single source branch is clearly best, stop and report that the source branch is ambiguous.
- If the correct source branch or fork point cannot be resolved automatically, stop and report that the branch origin could not be determined from repository state.
- If repository state suggests the current branch was likely cut from a local-only parent branch that is no longer present, tell the user that the fork point cannot be resolved because the parent branch may have been deleted locally.
- In that deleted-parent-branch case, tell the user to restore the parent branch locally and rerun, or explicitly identify the intended base branch if they want to proceed manually.
- Use the resolved fork point or merge base to determine the commit range so that only commits introduced on the current branch are analyzed:
    - determine the source branch
    - determine the fork point or merge base against that source branch
    - list the commits in `<merge_base>..HEAD`, preferably oldest to newest
    - inspect each commit's touched files and meaningful code changes
    - read the files needed to understand the final implementation that results from the full commit set
- Do not analyze changes that were already present in the branch the current branch was created from.
- Do not assume the source branch is `main` or `master` when repository state indicates the current branch was created from another feature or integration branch.
- Focus on behavioral changes, not formatting noise.
- Ignore generated files, lockfiles, snapshots, and purely mechanical commits unless they materially affect the design.
- Track the evolution across commits, but describe the final landed design rather than narrating every intermediate step.

### 6) Analyze the Change

- Build the design doc from the branch commits and implementation, not from the commit messages alone.
- Identify:
    - the user or business problem being addressed
    - the major technical approach
    - notable implementation phases or milestones across commits, when they help explain the design
    - impacted modules, screens, APIs, services, or data contracts
    - new flows, validations, feature flags, config, migrations, or dependencies
    - risks, constraints, and testing implications
- Infer testing coverage and validation scenarios from the code diff, changed files, surrounding implementation, and any committed test updates. Do not run commands to generate this section.
- If later commits supersede earlier ones, describe the resulting design after the full branch is applied rather than preserving stale intermediate behavior.
- If the branch only contains UI changes, describe user-facing flow and component changes clearly without pretending there were backend changes.
- If the branch spans UI and backend changes, explain how the pieces connect.

### 7) Build the Design Doc Structure

- Use `references/confluence-design-doc-reference.md` as the structural source of truth for how the Confluence page should look.
- Match the reference file's layout closely.
- Resolve one canonical page title before creating the Confluence page, then reuse that exact title for duplicate-title checks, page creation, and final reporting.
- The generated page should include, in order:
    - title in the format `<JIRA_KEY> : <Jira title>`
    - if the Jira issue is valid but the title is missing, empty, or unusable, use `<JIRA_KEY> : <derived short title>` based on the branch commits and code changes
    - a top metadata table with rows for `Lead`, `Key Reviewer(s)`, `JIRA`, `Pull Request`, `Main Slack Channel`, and `Design Level`
    - a table of contents immediately after the metadata table
    - `Problem Statement`
    - `High Level Approach`
    - `Scope`
    - `Detailed Design`
    - `Dependencies and Consumers`
    - `Availability, Durability`
    - `Scaling`
    - `Disaster Recovery`
    - `Operations`
    - `Testing`
    - `Security Concerns`
    - `Risks`
    - `Appendices`
- Under `Scope`, include:
    - `Immediate Scope`
    - `Long Term Scope`
    - `Out Of Scope`
- Keep the metadata table structure even when values are blank.
- Do not prefill the top metadata table fields such as `Lead`, `Key Reviewer(s)`, `Pull Request`, or `Main Slack Channel`.
- Keep the `Design Level` row structurally present with checklist-style options, but do not preselect anything by default.
- Fill the narrative sections only with content supported by the branch commits, resulting implementation, and reliable context.
- If a section is not applicable, prefer `N/A` rather than inventing filler.
- Consider whether a draw.io diagram would add value based on the Jira details and code changes.
- A draw.io diagram is recommended when it helps explain the flow, architecture, or interaction between components.
- When a full diagram would be too heavy, prefer a simple flow representation that captures the end-to-end path clearly.
- Skip the diagram if it does not add meaningful value.
- Consider whether a table would improve readability for structured information such as field mappings, request or response transformations, component responsibilities, API contracts, validation matrices, or test coverage.
- Use tables only when they clarify the design better than prose or bullets. Do not force tables into sections that read more naturally as narrative.

### 8) Draft the Design Document

- Draft the content from the branch commits and resulting implementation using the standard structure above.
- Use a page title in the format `<JIRA_KEY> : <Jira title>`.
- If the Jira issue is valid but its title is missing, empty, or unusable, derive a short fallback title from the branch commits and code changes and use `<JIRA_KEY> : <derived short title>`.
- Once the title is resolved, treat it as canonical for the rest of the run. Do not regenerate or restyle it differently during Confluence creation or final reporting.
- If a useful draw.io diagram was identified, include it in the design doc or attach it in the most appropriate supported way.
- Use formatting intentionally:
    - prefer bullets for grouped facts or scope items
    - use numbered lists when sequence or execution order matters
    - use bold or italics sparingly for emphasis, not for code-like identifiers
    - render function names, component names, selectors, payload keys, and other inline code references using Confluence inline code styling so they appear as visibly boxed inline code, not plain text or bold text
    - place any multi-line code excerpt inside a fenced code block; do not leave raw code fragments in plain prose

Do not claim requirements, edge cases, or flows that are not visible in the code or clearly supported by useful Jira context.

### 9) Format for Confluence

- Convert the drafted content into a Confluence-friendly output that preserves the structure defined in `references/confluence-design-doc-reference.md`.
- Prefer a Confluence format that reliably renders:
    - the top metadata table
    - the table of contents
    - the `Design Level` checklist-style options
    - the `JIRA` row
    - normal heading hierarchy
    - visually distinct inline code styling for short identifiers taken from the codebase
    - code blocks
    - optional data tables when they improve clarity
    - the optional draw.io diagram when one is included
- Use Confluence Storage Format when needed to preserve rendering fidelity for the table, TOC macro, checklist structure, Jira macro or link, inline code, code blocks, optional data tables, and draw.io embedding.
- When referencing short code identifiers inline, prefer Confluence storage markup that renders the editor-style inline code pill, similar to the boxed inline code appearance shown in the Confluence editor.
- If markdown is sufficient for a specific section, keep it clean and Confluence-friendly, but do not choose markdown if it would degrade rendering consistency.
- Ensure the final Confluence page renders consistently and closely matches the intended design doc structure on every run.

### 10) Sanitize Content Before Publishing

- Review the drafted content before publishing it to Confluence.
- Remove or redact secrets, credentials, tokens, private endpoints, internal-only URLs, customer data, and any other sensitive details that should not be published.
- If a code excerpt helps explain the design, prefer a short redacted snippet or a summary over copying sensitive raw content.
- If any content appears questionable for internal publishing, stop and ask the user before creating the Confluence page.

### 11) Create a Temporary README Copy

- Create a temporary `README.md` file that mirrors the design document content.
- This temporary file is a local working copy of the Confluence design document for the current run.
- Create it in a unique temporary run directory under the current working directory where the skill is being executed.
- Prefer a path pattern such as `./create-confluence-design-doc-from-branch-<JIRA_KEY>-XXXXXX/README.md` so the location is easy to reason about and does not collide across runs.
- Treat that directory as disposable run output, not as part of the source tree.

### 12) Check For Existing Confluence Page

- Before creating a page, check whether a child page with the exact resolved title already exists under the provided parent page.
- Use read-only Confluence lookup methods such as parent-child page listing or Confluence search scoped to the parent page and exact title.
- If a page with the exact same resolved title already exists under that parent page, stop immediately and tell the user that the design doc already exists. Do not create a duplicate page.

### 13) Create the Confluence Page

- Create the new page under the supplied parent page.
- If the parent page is given as a URL, resolve the page ID from the link.
- Never delete the parent page, the new page, or any other Confluence page.
- Only create the page after the duplicate-title check has passed.
- Create a new child page for this run. Do not update any pre-existing Confluence page.
- Prefer a Confluence output format that preserves the top metadata table, TOC, and design-level checklist structure from `references/confluence-design-doc-reference.md`.
- Use MCP Atlassian Confluence tools for creation.

### 14) Verify

- Read back the created page and confirm:
    - title
    - parent location
    - major sections rendered correctly
- If a small correction is required after creation, only edit the page created in this current run.
- Do not edit or delete the parent page or any other Confluence page during verification.
- Report:
    - page title
    - page ID
    - Jira key used, if any
    - source branch or fork-point basis used to determine the branch commit set
    - commit range or number of commits analyzed
    - any sections that required best-effort inference

## Content Rules

- The branch commits and their code changes are the primary evidence.
- A valid and retrievable Jira issue is required for this skill because the design doc is anchored to Jira.
- Jira title, description, and comments may add useful signal, but the code changes remain the primary evidence.
- If Jira and code disagree, call that out internally in your reasoning and follow the code.
- Do not rely on commit messages without validating them against the actual code changes in those commits.
- Avoid copying raw patch hunks into the doc unless a short code excerpt materially helps explain the design.
- Keep the document design-oriented, not a changelog dump or a commit-by-commit transcript.
- Analyze only the commits and resulting code changes introduced on the current branch after it diverged from its base.
- Remove secrets, credentials, tokens, or internal-only details that should not be published.

## Suggested Git Commands

Use commands like these while working:

```bash
# Repository and branch basics
git rev-parse --show-toplevel
git rev-parse --abbrev-ref HEAD

# Source branch discovery — Step 1: list local branch candidates
# Review the output instead of auto-picking one. If multiple plausible
# candidates appear, treat the source branch as ambiguous and stop.
CURRENT=$(git rev-parse --abbrev-ref HEAD)
git for-each-ref --format='%(refname:short)' refs/heads/ \
  | grep -v "^$CURRENT$" \
  | while read b; do
      mb=$(git merge-base HEAD "$b" 2>/dev/null) || continue
      echo "$(git log --format='%ct' -1 $mb) $mb $b"
    done \
  | sort -rn

# Source branch discovery — Step 2: list remote branch candidates
# Exclude the current branch's own remote ref. Review the output instead
# of auto-picking one. If multiple plausible candidates appear, stop.
git for-each-ref --format='%(refname:short)' refs/remotes/ \
  | grep -v "/HEAD$" \
  | grep -v "^origin/$CURRENT$" \
  | while read b; do
      mb=$(git merge-base HEAD "$b" 2>/dev/null) || continue
      echo "$(git log --format='%ct' -1 $mb) $mb $b"
    done \
  | sort -rn

# Source branch discovery — Step 3: origin/main
git show-ref --verify --quiet refs/remotes/origin/main

# Source branch discovery — Step 4: origin/master
git show-ref --verify --quiet refs/remotes/origin/master

# Source branch discovery — Step 5: another default branch from repository state
# Prefer a symbolic remote HEAD when available, then validate it manually.
git symbolic-ref refs/remotes/origin/HEAD 2>/dev/null

# Merge base and commit range
git merge-base HEAD <resolved_source_branch>
git log --reverse --oneline <merge_base>..HEAD
git rev-list --reverse <merge_base>..HEAD

# Per-commit inspection
git show --stat --name-only <commit_sha>
git show <commit_sha>
git show <commit_sha> -- <file>

# Diff scoped to this branch only
git diff --name-only <merge_base> HEAD
git diff <merge_base> HEAD
```

## Output Expectations

Your final response to the user should include:

- the branch used for analysis
- the extracted Jira key, if found
- the canonical page title used for the run, in the format `<JIRA_KEY> : <Jira title>`, or `<JIRA_KEY> : <derived short title>` when the Jira title is unusable
- the source branch or fork-point basis used, and which discovery step (1–5) resolved it
- the merge base commit SHA
- the commit range or number of commits analyzed
- the created Confluence page ID or link details available from the tool
- a short note about what evidence was used: branch commits only, or branch commits plus useful Jira context
