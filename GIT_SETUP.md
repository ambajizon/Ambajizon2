# Git Setup & Push Instructions

It appears `git` is not installed or configured on your system.
I cannot install software for you, so please follow these steps:

## 1. Install Git
- Download Git for Windows: [https://git-scm.com/download/win](https://git-scm.com/download/win)
- Run the installer and click "Next" through the defaults.
- **Restart your terminal/VS Code** after installation.

## 2. Initialize & Push Repository
Once `git --version` works in your terminal, run the following commands inside `c:\ambajizon2`:

```bash
# Initialize Repo
git init

# Add all files (respecting .gitignore)
git add .

# Commit changes
git commit -m "Initialize Ambajizon Backend with Docker & Supabase configs"

# Rename branch to main
git branch -M main

# Add Remote Origin (Replace with your repo URL)
git remote add origin https://github.com/ambajizon/Ambajizon2.git

# Push to GitHub
git push -u origin main
```

## Troubleshooting
- **"Command not found"**: Restart your computer if restarting terminal doesn't work.
- **"Authentication failed"**: You may need to sign in to GitHub in the browser window that pops up.
