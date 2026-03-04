import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // --- GitHub OAuth Routes ---

  app.get("/api/auth/github/url", (req, res) => {
    const clientId = process.env.GITHUB_CLIENT_ID;
    if (!clientId) {
      return res.status(500).json({ error: "GITHUB_CLIENT_ID not configured" });
    }

    const redirectUri = `${process.env.APP_URL}/auth/github/callback`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: "repo,user",
      state: Math.random().toString(36).substring(7),
    });

    res.json({ url: `https://github.com/login/oauth/authorize?${params}` });
  });

  app.get("/auth/github/callback", async (req, res) => {
    const { code } = req.query;
    if (!code) return res.status(400).send("No code provided");

    try {
      const response = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error_description || data.error);

      // Store token in a secure cookie
      res.cookie("github_token", data.access_token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'GITHUB_AUTH_SUCCESS' }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Authentication successful. This window should close automatically.</p>
          </body>
        </html>
      `);
    } catch (error: any) {
      console.error("GitHub OAuth Error:", error);
      res.status(500).send(`Authentication failed: ${error.message}`);
    }
  });

  app.get("/api/github/user", async (req, res) => {
    const token = req.cookies.github_token;
    if (!token) return res.status(401).json({ error: "Not authenticated" });

    try {
      const response = await fetch("https://api.github.com/user", {
        headers: { Authorization: `token ${token}` },
      });
      const user = await response.json();
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.get("/api/github/repos", async (req, res) => {
    const token = req.cookies.github_token;
    if (!token) return res.status(401).json({ error: "Not authenticated" });

    try {
      const response = await fetch("https://api.github.com/user/repos?sort=updated&per_page=100", {
        headers: { Authorization: `token ${token}` },
      });
      const repos = await response.json();
      res.json(repos);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch repositories" });
    }
  });

  app.post("/api/github/sync", async (req, res) => {
    const token = req.cookies.github_token;
    const { repoFullName, branch = "main" } = req.body;

    if (!token) return res.status(401).json({ error: "Not authenticated" });
    if (!repoFullName) return res.status(400).json({ error: "No repository selected" });

    try {
      // 1. Get the latest commit SHA of the branch
      const branchRes = await fetch(`https://api.github.com/repos/${repoFullName}/branches/${branch}`, {
        headers: { Authorization: `token ${token}` },
      });
      
      let baseTreeSha: string | undefined;
      let parentCommitSha: string | undefined;

      if (branchRes.ok) {
        const branchData = await branchRes.json();
        parentCommitSha = branchData.commit.sha;
        baseTreeSha = branchData.commit.commit.tree.sha;
      }

      // 2. Prepare files to upload (recursive walk)
      const filesToUpload: { path: string; content: string }[] = [];
      const ignore = ["node_modules", ".git", "dist", ".next", ".env"];

      const walk = (dir: string, base: string = "") => {
        const list = fs.readdirSync(dir);
        for (const file of list) {
          if (ignore.includes(file)) continue;
          const fullPath = path.join(dir, file);
          const relativePath = path.join(base, file);
          const stat = fs.statSync(fullPath);
          if (stat.isDirectory()) {
            walk(fullPath, relativePath);
          } else {
            const content = fs.readFileSync(fullPath, "utf8");
            filesToUpload.push({ path: relativePath, content });
          }
        }
      };

      walk(__dirname);

      // 3. Create blobs for each file
      const treeItems = await Promise.all(
        filesToUpload.map(async (file) => {
          const blobRes = await fetch(`https://api.github.com/repos/${repoFullName}/git/blobs`, {
            method: "POST",
            headers: { Authorization: `token ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify({ content: file.content, encoding: "utf-8" }),
          });
          const blobData = await blobRes.json();
          return {
            path: file.path,
            mode: "100644",
            type: "blob",
            sha: blobData.sha,
          };
        })
      );

      // 4. Create a new tree
      const treeRes = await fetch(`https://api.github.com/repos/${repoFullName}/git/trees`, {
        method: "POST",
        headers: { Authorization: `token ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          base_tree: baseTreeSha,
          tree: treeItems,
        }),
      });
      const treeData = await treeRes.json();

      // 5. Create a commit
      const commitRes = await fetch(`https://api.github.com/repos/${repoFullName}/git/commits`, {
        method: "POST",
        headers: { Authorization: `token ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Sync from Portfolio App - ${new Date().toISOString()}`,
          tree: treeData.sha,
          parents: parentCommitSha ? [parentCommitSha] : [],
        }),
      });
      const commitData = await commitRes.json();

      // 6. Update the reference
      const refRes = await fetch(`https://api.github.com/repos/${repoFullName}/git/refs/heads/${branch}`, {
        method: parentCommitSha ? "PATCH" : "POST",
        headers: { Authorization: `token ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          sha: commitData.sha,
          force: true,
        }),
      });

      if (!refRes.ok) {
          // If branch doesn't exist, try creating it
          await fetch(`https://api.github.com/repos/${repoFullName}/git/refs`, {
            method: "POST",
            headers: { Authorization: `token ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify({
              ref: `refs/heads/${branch}`,
              sha: commitData.sha,
            }),
          });
      }

      res.json({ success: true, commit: commitData.sha });
    } catch (error: any) {
      console.error("Sync Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("github_token");
    res.json({ success: true });
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
