# Piyush Metangale - Portfolio

React + pure CSS (built with Vite).

## Run on your computer
Install Node.js (LTS) from https://nodejs.org, then:

    npm install
    npm run dev

Open the address shown (usually http://localhost:5173).

## Before publishing
1. Check your email in `src/data/portfolio.js` (it currently says `gemail.com`).
2. Put your resume at `public/resume.pdf` (exact name). The download button turns on automatically.
3. Optional photo: add `public/photo.jpg` and set `photo: '/photo.jpg'`.
4. Optional: add project `github` / `demo` links. Empty links hide the button.

## Upload to GitHub (website method)
1. Unzip the file.
2. On github.com click **+ > New repository**, name it `portfolio`, click **Create repository**.
3. Click **uploading an existing file**.
4. Open the unzipped `piyush-portfolio` folder, select everything **inside** it and drag it in.
   `package.json` must be at the top level of the repository. Do not upload `node_modules`.
5. Click **Commit changes**.

## Or upload with Git
Run inside the project folder:

    git init
    git add .
    git commit -m "My portfolio"
    git branch -M main
    git remote add origin https://github.com/Piyushmetangale/portfolio.git
    git push -u origin main

## Deploy on Vercel
1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New > Project** and import `portfolio`.
3. Framework Preset: **Vite** (build command `npm run build`, output `dist`).
4. Click **Deploy**.

Later, every push to GitHub updates the website automatically.
