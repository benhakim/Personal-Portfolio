# Personal Portfolio & GitHub Sync App

A modern, responsive personal portfolio built with React, Tailwind CSS v4, and Shadcn UI, featuring a built-in GitHub Sync dashboard.

## 🚀 Getting Started Locally

To run this project on your own computer, follow these steps:

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Git](https://git-scm.com/)

### 2. Installation
1. Download the source code from AI Studio.
2. Extract the files and open your terminal in the project folder.
3. Install dependencies:
   ```bash
   npm install
   ```

### 3. Environment Setup
Create a `.env` file in the root directory and add your credentials:
```env
GEMINI_API_KEY=your_gemini_api_key
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
APP_URL=http://localhost:3000
```

### 4. Development
Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

---

## 📦 Pushing to GitHub (Standard Git CLI)

If you want to push this project to your own GitHub repository using the command line:

1. **Create a new repository** on [GitHub](https://github.com/new).
2. **Initialize Git** in your local project folder:
   ```bash
   git init
   ```
3. **Add all files**:
   ```bash
   git add .
   ```
4. **Commit your changes**:
   ```bash
   git commit -m "Initial portfolio commit"
   ```
5. **Set the main branch**:
   ```bash
   git branch -M main
   ```
6. **Add your GitHub remote** (Replace with your actual repo URL):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```
7. **Push to GitHub**:
   ```bash
   git push -u origin main
   ```

---

## 🛠️ Built-in GitHub Sync Feature

This app also includes a custom dashboard to push code directly to GitHub via the UI. To use it:
1. Configure your GitHub OAuth App in GitHub Developer Settings.
2. Set the `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in your environment.
3. Click the **Sync** button in the app's navigation bar.
