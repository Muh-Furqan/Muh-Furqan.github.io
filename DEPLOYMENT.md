# Deploying to GitHub Pages (`github.io`)

This project is fully configured for continuous deployment to GitHub Pages. We have updated the build system to use relative assets (`base: './'`) and added a GitHub Action to automate the entire process.

Follow these simple steps to make your Academic Portfolio live:

---

## 🚀 Step-by-Step Deployment Guide

### 1. Create a GitHub Repository
1. Go to [GitHub](https://github.com) and create a new **public** repository (e.g., named `academic-portfolio` or `portfolio`).
2. Do **not** initialize it with a README, `.gitignore`, or license (since these are already in this workspace).

### 2. Push Your Code to GitHub
Open your local terminal (or export this workspace as a ZIP / connect it to GitHub) and run:

```bash
# Initialize git (if not already done)
git init

# Add all files to staging
git add .

# Commit changes
git commit -m "Configure GitHub Pages deployment"

# Rename default branch to main
git branch -M main

# Add your repository remote URL
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git

# Push code
git push -u origin main
```
*(Replace `YOUR_GITHUB_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name).*

---

### 3. Enable GitHub Actions Permissions
Because our automated workflow needs permission to publish the built files to a `gh-pages` branch, you must enable write permissions:
1. In your GitHub repository, click on the **Settings** tab (gear icon at the top).
2. On the left sidebar, expand **Actions** and click **General**.
3. Scroll all the way down to the **Workflow permissions** section.
4. Select **Read and write permissions**.
5. Click the **Save** button.

---

### 4. Trigger the Automated Build
Now, simply make any change or push a new commit to your repository, or go to the **Actions** tab on GitHub and click "Run workflow" if prompted.

The workflow will:
1. Automatically pull your code.
2. Install npm dependencies.
3. Build the highly optimized static files in the `/dist` directory.
4. Commit and push those files to a new, clean branch called `gh-pages`.

---

### 5. Select the Deployment Branch
Once the Action finishes running for the first time:
1. Go back to your GitHub repository **Settings** page.
2. In the left sidebar, click on **Pages**.
3. Under the **Build and deployment** section, look at **Source**. Keep it as **Deploy from a branch**.
4. Under **Branch**, change it from `None` to **`gh-pages`** and keep the directory as `/ (root)`.
5. Click **Save**.

---

## 🎉 Your Website is Live!
After a few seconds, GitHub Pages will deploy your site. You will see a banner at the top of the **Pages** screen saying:

> **Your site is live at `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/`**

Congratulations on launching your gorgeous Academic Portfolio!
