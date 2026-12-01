# Git workflow
Individual adaptation: use `feature/home`, `feature/car-listing`, `feature/checkout` or `fix/internal-link`. Commits follow `feat: description`, `fix: description`, `test: description`.

Create issues, branch from main, implement changes, commit, push, open a PR to main. Review the diff, wait for CI, request an independent reviewer if the course requires approval, then merge and delete the branch. Do not claim self-review as independent approval.

## GitHub demonstration
1. Create your own repository and upload the extracted project (including hidden .github folder). Enable Actions.
2. Settings > Branches or Rulesets: protect main, require a PR and the `checks` status check. The assignment requires one approval; invite a real reviewer or obtain instructor permission for solo exception.
3. Create at least three branches and PRs with meaningful changes (e.g. improve home copy, add a car, improve checkout instructions). Merge after checks/review.
4. On a separate feature branch change a menu link to `missing.html` and open PR. CI should fail. Restore correct link, commit, push; CI should pass. Retain the actual Actions history for demonstration.
