@echo off

:: Initialize Git
if not exist .git (
    echo Initializing Git repository...
    git init
) else (
    echo Git repository already initialized.
)

:: Add files
echo Adding files...
git add .

:: Commit
echo Committing changes...
git commit -m "Initial commit - BKM Movies"

:: Rename branch to main
echo Renaming branch to main...
git branch -M main

:: Add Remote (Remove if exists first to avoid errors)
echo Setting up remote...
git remote remove origin 2>nul
git remote add origin https://github.com/bhagathkrishna57/bkm-movies.git

:: Push
echo Pushing to GitHub...
git push -u origin main

pause
