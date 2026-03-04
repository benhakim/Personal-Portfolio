import { useState, useEffect } from "react";
import { Github, RefreshCw, CheckCircle2, AlertCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const GitHubSync = () => {
  const [user, setUser] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepo, setSelectedRepo] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });

  const fetchUser = async () => {
    try {
      const res = await fetch("/api/github/user");
      if (res.ok) {
        const data = await res.json();
        setUser(data);
        fetchRepos();
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    }
  };

  const fetchRepos = async () => {
    try {
      const res = await fetch("/api/github/repos");
      if (res.ok) {
        const data = await res.json();
        setRepos(data);
      }
    } catch (err) {
      console.error("Failed to fetch repos", err);
    }
  };

  useEffect(() => {
    fetchUser();

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "GITHUB_AUTH_SUCCESS") {
        fetchUser();
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleConnect = async () => {
    try {
      const res = await fetch("/api/auth/github/url");
      const { url } = await res.json();
      window.open(url, "github_oauth", "width=600,height=700");
    } catch (err) {
      console.error("Failed to get auth URL", err);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setRepos([]);
  };

  const handleSync = async () => {
    if (!selectedRepo) return;
    setIsLoading(true);
    setStatus({ type: null, message: "" });

    try {
      const res = await fetch("/api/github/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoFullName: selectedRepo }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: "Successfully synced to GitHub!" });
      } else {
        setStatus({ type: "error", message: data.error || "Sync failed" });
      }
    } catch (err) {
      setStatus({ type: "error", message: "An unexpected error occurred" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-card/50 backdrop-blur-md border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Github className="w-6 h-6" />
            <CardTitle className="text-xl">GitHub Sync</CardTitle>
          </div>
          {user && (
            <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
              <LogOut className="w-4 h-4" />
            </Button>
          )}
        </div>
        <CardDescription>
          Push your portfolio code directly to your GitHub repository.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!user ? (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground mb-6">
              Connect your GitHub account to enable repository syncing.
            </p>
            <Button onClick={handleConnect} className="w-full rounded-full gap-2">
              <Github className="w-4 h-4" />
              Connect GitHub
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <img src={user.avatar_url} alt={user.login} className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
              <div>
                <p className="text-sm font-bold">{user.name || user.login}</p>
                <p className="text-xs text-muted-foreground">@{user.login}</p>
              </div>
              <Badge variant="outline" className="ml-auto text-[10px] uppercase">Connected</Badge>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold">Select Repository</label>
              <select
                value={selectedRepo}
                onChange={(e) => setSelectedRepo(e.target.value)}
                className="w-full bg-background border border-border rounded-lg h-10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Choose a repository...</option>
                {repos.map((repo) => (
                  <option key={repo.id} value={repo.full_name}>
                    {repo.full_name}
                  </option>
                ))}
              </select>
            </div>

            <Button
              onClick={handleSync}
              disabled={!selectedRepo || isLoading}
              className="w-full rounded-full gap-2"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              {isLoading ? "Syncing..." : "Sync to GitHub"}
            </Button>

            {status.message && (
              <div className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
                status.type === "success" ? "bg-emerald-500/10 text-emerald-500" : "bg-destructive/10 text-destructive"
              }`}>
                {status.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                {status.message}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
