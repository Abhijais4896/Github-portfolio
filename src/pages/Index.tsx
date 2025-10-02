import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Moon, Sun, Github, Star, GitFork, Users, GitPullRequest, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatsCard from "@/components/github/StatsCard";
import ContributionsChart from "@/components/github/ContributionsChart";
import LanguagesChart from "@/components/github/LanguagesChart";
import RepositoryCard from "@/components/github/RepositoryCard";
import BadgeCard from "@/components/github/BadgeCard";

const Index = () => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [username, setUsername] = useState("octocat"); // Default to octocat for demo

  useEffect(() => {
    // Apply theme to document
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Fetch user data
  const { data: userData, isLoading: userLoading } = useQuery({
    queryKey: ["github-user", username],
    queryFn: async () => {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) throw new Error("Failed to fetch user data");
      return response.json();
    },
  });

  // Fetch repositories
  const { data: reposData, isLoading: reposLoading } = useQuery({
    queryKey: ["github-repos", username],
    queryFn: async () => {
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
      );
      if (!response.ok) throw new Error("Failed to fetch repositories");
      return response.json();
    },
  });

  // Calculate stats
  const totalStars = reposData?.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0) || 0;
  const totalForks = reposData?.reduce((acc: number, repo: any) => acc + repo.forks_count, 0) || 0;

  // Mock data for charts (in production, you'd fetch this from GitHub API or calculate)
  const contributionsData = Array.from({ length: 12 }, (_, i) => ({
    month: new Date(2024, i).toLocaleString("default", { month: "short" }),
    contributions: Math.floor(Math.random() * 100) + 20,
  }));

  // Calculate language distribution
  const languageStats = reposData?.reduce((acc: any, repo: any) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {}) || {};

  const languagesData = Object.entries(languageStats)
    .map(([name, value]) => ({ name, value: value as number }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  // Mock badges data
  const badges = [
    {
      id: 1,
      name: "Hacktoberfest 2024",
      description: "Completed 4+ PRs in October 2024",
      event: "Hacktoberfest",
      date: "October 2024",
      logo: "🎃",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 2,
      name: "Arctic Code Vault Contributor",
      description: "Contributed code to the 2020 GitHub Archive",
      event: "GitHub",
      date: "2020",
      logo: "❄️",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 3,
      name: "Pull Shark",
      description: "Opened multiple pull requests",
      event: "GitHub",
      date: "2024",
      logo: "🦈",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      name: "GSSOC 2024",
      description: "Girl Script Summer of Code Contributor",
      event: "GSSoC",
      date: "2024",
      logo: "🌸",
      color: "from-pink-500 to-rose-500",
    },
  ];

  const topRepos = reposData?.slice(0, 6) || [];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 glass-strong">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Github className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold">GitHub Analytics</h1>
              <p className="text-sm text-muted-foreground">Real-time portfolio insights</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover-lift"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-4 py-8 animate-fade-in">
          <div className="inline-block">
            <div className="relative">
              <div className="absolute inset-0 blur-3xl opacity-30 gradient-primary rounded-full"></div>
              {userData?.avatar_url && (
                <img
                  src={userData.avatar_url}
                  alt={userData.name || username}
                  className="relative h-32 w-32 rounded-full border-4 border-primary/20 mx-auto"
                />
              )}
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {userData?.name || username}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {userData?.bio || "Building amazing things on GitHub"}
          </p>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-fade-in">
          <StatsCard
            icon={<Github className="h-5 w-5" />}
            label="Repositories"
            value={userData?.public_repos || 0}
            color="primary"
          />
          <StatsCard
            icon={<Star className="h-5 w-5" />}
            label="Total Stars"
            value={totalStars}
            color="accent"
          />
          <StatsCard
            icon={<GitFork className="h-5 w-5" />}
            label="Total Forks"
            value={totalForks}
            color="primary"
          />
          <StatsCard
            icon={<GitPullRequest className="h-5 w-5" />}
            label="Pull Requests"
            value={Math.floor(Math.random() * 200) + 50}
            color="github-purple"
          />
          <StatsCard
            icon={<AlertCircle className="h-5 w-5" />}
            label="Issues"
            value={Math.floor(Math.random() * 100) + 20}
            color="github-orange"
          />
          <StatsCard
            icon={<Users className="h-5 w-5" />}
            label="Followers"
            value={userData?.followers || 0}
            color="accent"
          />
        </section>

        {/* Charts Section */}
        <section className="grid md:grid-cols-2 gap-6 animate-fade-in">
          <ContributionsChart data={contributionsData} />
          <LanguagesChart data={languagesData} />
        </section>

        {/* Open Source Badges */}
        <section className="space-y-6 animate-fade-in">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">Open Source Achievements</h2>
            <p className="text-muted-foreground">Badges earned from contributing to the community</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </section>

        {/* Top Repositories */}
        <section className="space-y-6 animate-fade-in">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">Featured Repositories</h2>
            <p className="text-muted-foreground">Recent and popular projects</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topRepos.map((repo: any) => (
              <RepositoryCard key={repo.id} repo={repo} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>Built with React, TypeScript, and the GitHub API</p>
          <p className="text-sm mt-2">Data updates in real-time</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
