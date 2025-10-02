import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  icon: ReactNode;
  label: string;
  value: number;
  color: string;
}

const StatsCard = ({ icon, label, value, color }: StatsCardProps) => {
  const colorClasses: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    "github-purple": "bg-github-purple/10 text-github-purple",
    "github-orange": "bg-github-orange/10 text-github-orange",
  };

  return (
    <Card className="glass hover-lift hover-glow transition-smooth p-6 space-y-3">
      <div className={`inline-flex p-3 rounded-xl ${colorClasses[color] || colorClasses.primary}`}>
        {icon}
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-bold">{value.toLocaleString()}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </Card>
  );
};

export default StatsCard;
