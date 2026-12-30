// about github 

/*
==================================================
  GIT CHEAT SHEET - PART 1 (Basics & Branches)
==================================================
*/

// --- 1. Getting Started ---
// Start a new repo
// git init

// Clone an existing repo
// git clone <url>


// --- 2. Prepare to Commit ---
// Add untracked file or unstaged changes
// git add <file>

// Add all untracked files and unstaged changes
// git add .

// Choose which parts of a file to stage
// git add -p

// Move / rename file
// git mv <old> <new>

// Delete file
// git rm <file>

// Tell Git to forget about a file without deleting it
// git rm --cached <file>

// Unstage one file
// git reset <file>
// OR: git restore --staged <file>

// Unstage everything
// git reset
// OR: git restore --staged .

// Check what you added
// git status


// --- 3. Make Commits ---
// Make a commit (opens text editor for message)
// git commit

// Make a commit with inline message
// git commit -m 'message'

// Commit all unstaged changes (tracked files)
// git commit -am 'message'


// --- 4. Move Between Branches ---
// Switch branches
// git switch <name>
// OR: git checkout <name>

// Create and switch to a new branch
// git switch -c <name>
// OR: git checkout -b <name>

// List branches
// git branch

// List branches by most recently committed to
// git branch --sort=-committerdate

// Delete a branch
// git branch -d <name>

// Force delete a branch
// git branch -D <name>


// --- 5. Diff Staged/Unstaged Changes ---
// Diff all staged and unstaged changes
// git diff HEAD

// Diff just staged changes
// git diff --staged

// Diff just unstaged changes
// git diff


// --- 6. Diff Commits ---
// Show diff between a commit and its parent
// git show <commit>

// Diff two commits
// git diff <commit> <commit>

// Diff one file since a commit
// git diff <commit> <file>

// Show a summary of a diff
// git diff <commit> --stat
// git show <commit> --stat


// --- 7. Ways to Refer to a Commit (<commit>) ---
// a branch         -> main
// a tag            -> v0.1
// a commit ID      -> 3e887ab
// a remote branch  -> origin/main
// current commit   -> HEAD
// 3 commits ago    -> HEAD^^^ or HEAD~3



/*
==================================================
  GIT CHEAT SHEET - PART 2 (History & Remotes)
==================================================
*/

// --- 1. Discard Your Changes ---
// Delete unstaged changes to one file
// git restore <file>
// OR: git checkout <file>

// Delete all staged and unstaged changes to one file
// git restore --staged --worktree <file>
// OR: git checkout HEAD <file>

// Delete all staged and unstaged changes
// git reset --hard
// OR: git restore --staged --worktree .

// Delete untracked files
// git clean

// 'Stash' all staged and unstaged changes
// git stash


// --- 2. Edit History ---
// "Undo" the most recent commit (keep working directory the same)
// git reset HEAD^

// Squash the last 5 commits into one
// git rebase -i HEAD~5
// (Change "pick" to "fixup" for commits to combine with the previous one)

// Undo a failed rebase
// git reflog BRANCHNAME
// (Manually find the right commit ID in the reflog, then run:)
// git reset --hard <commit>

// Change a commit message (or add a forgotten file)
// git commit --amend


// --- 3. Code Archaeology ---
// Look at a branch's history
// git log main
// git log --graph main
// git log --oneline

// Show every commit that modified a file
// git log <file>

// Show every commit that modified a file, including before rename
// git log --follow <file>

// Find every commit that added or removed some text
// git log -G banana

// Show who last changed each line of a file
// git blame <file>


// --- 4. Combine Diverged Branches ---
// Combine with rebase
// git switch banana
// git rebase main

// Combine with merge
// git switch main
// git merge banana

// Combine with squash merge
// git switch main
// git merge --squash banana
// git commit

// Fast-forward merge (bring a branch up to date)
// git switch main
// git merge banana

// Copy one commit onto the current branch
// git cherry-pick <commit>


// --- 5. Restore an Old File ---
// Get the version of a file from another commit
// git checkout <commit> <file>
// OR: git restore <file> --source <commit>


// --- 6. Add a Remote ---
// git remote add <name> <url>


// --- 7. Push Your Changes ---
// Push main branch to remote origin
// git push origin main

// Push current branch to its remote tracking branch
// git push

// Push a branch never pushed before
// git push -u origin <name>

// Force push safely
// git push --force-with-lease

// Push tags
// git push --tags


// --- 8. Pull Changes ---
// Fetch changes (without changing local branches)
// git fetch origin main

// Fetch changes and rebase current branch
// git pull --rebase

// Fetch changes and merge into current branch
// git pull origin main
// OR: git pull


// --- 9. Configure Git ---
// Set a config option
// git config user.name 'Your Name'

// Set option globally
// git config --global ...

// Add an alias
// git config alias.st status

// See all possible config options
// man git-config


// --- 10. Important Files ---
// Local git config      -> .git/config
// Global git config     -> ~/.gitconfig
// List of ignored files -> .gitignore