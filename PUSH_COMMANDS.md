# Commands to Push to GitHub

After creating your GitHub repository, run these commands:

## Step 1: Add remote repository
Replace `YOUR_USERNAME` and `REPO_NAME` with your actual GitHub username and repository name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

## Step 2: Rename branch to main (if needed)
```bash
git branch -M main
```

## Step 3: Push to GitHub
```bash
git push -u origin main
```

## If you get authentication errors:
You may need to use a Personal Access Token instead of password. Get one from:
https://github.com/settings/tokens

Then use:
```bash
git push -u origin main
```
(Enter your username and use the token as password)
