import { Card } from "@/components/ui/card";
import { useState } from "react";

interface BadgeCardProps {
  badge: {
    id: number;
    name: string;
    description: string;
    event: string;
    date: string;
    logo: string;
    color: string;
  };
}

const BadgeCard = ({ badge }: BadgeCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="glass hover-lift transition-smooth p-6 space-y-4 cursor-pointer group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background gradient effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${badge.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
      ></div>

      <div className="relative z-10">
        {/* Badge logo */}
        <div className="text-5xl mb-4">{badge.logo}</div>

        {/* Badge info */}
        <div className="space-y-2">
          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
            {badge.name}
          </h3>
          <p className="text-sm text-muted-foreground">{badge.description}</p>

          {/* Event and date */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
            <span className="font-medium">{badge.event}</span>
            <span>{badge.date}</span>
          </div>
        </div>

        {/* Hover details */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/95 backdrop-blur-sm animate-fade-in">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">{badge.logo}</div>
              <p className="text-sm font-medium">{badge.name}</p>
              <p className="text-xs text-muted-foreground mt-2">
                Earned: {badge.date}
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default BadgeCard;
