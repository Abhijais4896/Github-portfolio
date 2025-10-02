import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, GitFork, ExternalLink } from "lucide-react";

interface RepositoryCardProps {
  repo: {
    name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    updated_at: string;
  };
}

const RepositoryCard = ({ repo }: RepositoryCardProps) => {
  const updatedDate = new Date(repo.updated_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className="glass hover-lift hover-glow transition-smooth p-6 space-y-4 group">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
            {repo.name}
          </h3>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {repo.description || "No description provided"}
        </p>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4" />
          <span>{repo.stargazers_count}</span>
        </div>
        <div className="flex items-center gap-1">
          <GitFork className="h-4 w-4" />
          <span>{repo.forks_count}</span>
        </div>
        {repo.language && (
          <Badge variant="secondary" className="text-xs">
            {repo.language}
          </Badge>
        )}
      </div>

      <p className="text-xs text-muted-foreground">Updated {updatedDate}</p>
    </Card>
  );
};

export default RepositoryCard;
