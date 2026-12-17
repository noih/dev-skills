#!/usr/bin/env sh
# Publishes a GitHub release (and its tag) for the commit that main points to.
# Required before deploying to an environment the customer can reach.
set -eu

die() { echo "release: $*" >&2; exit 1; }

usage() {
  cat <<'HELP'
Usage: ./scripts/release.sh --version=<x.y.z> (--note=<text> | --note-file=<path>) [--dry-run]

Publishes GitHub release v<x.y.z>, and its tag, for the commit main points to.
Run it before deploying to an environment the customer can reach.

Options:
  --version=<x.y.z>    Version to publish, without the "v". The first release is
                       1.0.0; later ones must be higher than every published
                       release.
  --note=<text>        Release note as a string. Line breaks inside the quotes
                       are kept.
  --note-file=<path>   Release note read from a Markdown file. Use this when the
                       note has backticks, $, quotes or backslashes: inside
                       "..." the shell changes them before the script runs.
                       release-note*.md in the repository root is git-ignored.
  --dry-run            Run every check and print the note; publish nothing.
  -h, --help           Show this help.

Refuses to publish unless: the branch is main, tracked files have no
uncommitted changes, local main is the commit GitHub has for main, main has
commits since the latest release, and no tag of that version exists yet.

Examples:
  ./scripts/release.sh --version=1.0.1 --note="Fix the date format on the order list"
  ./scripts/release.sh --version=1.0.1 --note-file=release-note.md --dry-run
  ./scripts/release.sh --version=1.0.1 --note-file=release-note.md
HELP
}

[ "$#" -gt 0 ] || { usage >&2; exit 1; }

VERSION='' NOTE='' NOTE_FILE='' DRY_RUN=''
for arg in "$@"; do
  case "$arg" in
    --version=*) VERSION=${arg#--version=} ;;
    --note=*) NOTE=${arg#--note=} ;;
    --note-file=*) NOTE_FILE=${arg#--note-file=} ;;
    --dry-run) DRY_RUN=1 ;;
    --help|-h) usage; exit 0 ;;
    *) die "unknown argument: $arg" ;;
  esac
done

case "$VERSION" in *[!0-9.]*) die "--version must look like 1.0.0" ;; esac
echo "$VERSION" | grep -Eq '^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$' || die "--version must look like 1.0.0"
if [ -n "$NOTE" ] && [ -n "$NOTE_FILE" ]; then die "give --note or --note-file, not both"; fi
if [ -n "$NOTE_FILE" ]; then
  [ -s "$NOTE_FILE" ] || die "note file is missing or empty: $NOTE_FILE"
  NOTE=$(cat "$NOTE_FILE")
fi
[ -n "$(printf '%s' "$NOTE" | tr -d '[:space:]')" ] || die "--note or --note-file is required"

TAG="v$VERSION"
SHA=$(git rev-parse HEAD)

[ "$(git rev-parse --abbrev-ref HEAD)" = main ] || die "not on main"
git diff --quiet HEAD || die "tracked files have uncommitted changes"
REPO=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
REMOTE_SHA=$(gh api "repos/$REPO/commits/main" --jq .sha)
[ "$SHA" = "$REMOTE_SHA" ] || die "local main ($SHA) is not what GitHub has ($REMOTE_SHA); push or pull first"

# GitHub ignores the target commit when the tag already exists, so an old tag
# would publish an old commit under the new version.
if gh api "repos/$REPO/git/ref/tags/$TAG" >/dev/null 2>&1; then
  die "tag $TAG already exists in $REPO"
fi

# Drafts and pre-releases are not versions the customer received.
LATEST=$(gh release list --repo "$REPO" --limit 1000 --exclude-drafts --exclude-pre-releases \
  --json tagName --jq '.[].tagName' | sed 's/^v//' | sort -V | tail -1)
if [ -z "$LATEST" ]; then
  [ "$VERSION" = 1.0.0 ] || die "the first release is 1.0.0"
else
  HIGHEST=$(printf '%s\n%s\n' "$LATEST" "$VERSION" | sort -V | tail -1)
  if [ "$HIGHEST" != "$VERSION" ] || [ "$LATEST" = "$VERSION" ]; then
    die "$TAG is not newer than the latest release v$LATEST"
  fi
  LATEST_SHA=$(gh api "repos/$REPO/commits/v$LATEST" --jq .sha)
  [ "$SHA" != "$LATEST_SHA" ] || die "main has no commits since v$LATEST"
fi

echo "release: $REPO $TAG at $SHA (previous: ${LATEST:+v}${LATEST:-none})"
echo "----"
printf '%s\n' "$NOTE"
echo "----"
if [ -n "$DRY_RUN" ]; then echo "release: dry run, nothing published"; exit 0; fi

printf '%s\n' "$NOTE" | gh release create "$TAG" --repo "$REPO" --target "$SHA" --title "$TAG" --notes-file -
TAG_SHA=$(gh api "repos/$REPO/commits/$TAG" --jq .sha)
[ "$TAG_SHA" = "$SHA" ] || die "$TAG points at $TAG_SHA, not $SHA; do not deploy it"
