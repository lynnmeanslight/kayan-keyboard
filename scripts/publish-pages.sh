#!/bin/sh
# Publish only the committed web directory. No checkout changes or force push.
set -eu
cd "$(git rev-parse --show-toplevel)"
git diff --quiet HEAD -- web || { echo 'Commit changes to web first.' >&2; exit 1; }
npm test
tree=$(git rev-parse HEAD:web)
message="Publish KaYan Keyboard from $(git rev-parse --short HEAD)"
remote=$(git ls-remote --heads origin refs/heads/gh-pages)
if [ -n "$remote" ]; then
  git fetch --no-tags origin refs/heads/gh-pages
  if [ "$(git rev-parse 'FETCH_HEAD^{tree}')" = "$tree" ]; then
    echo 'Published files already match HEAD:web.'
    exit 0
  fi
  commit=$(git commit-tree "$tree" -p FETCH_HEAD -m "$message")
else
  commit=$(git commit-tree "$tree" -m "$message")
fi
git push origin "$commit:refs/heads/gh-pages"
