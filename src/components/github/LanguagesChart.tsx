import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface LanguagesChartProps {
  data: Array<{ name: string; value: number }>;
}

const LanguagesChart = ({ data }: LanguagesChartProps) => {
  return (
    <Card className="glass p-6 space-y-4 hover-lift transition-smooth">
      <div>
        <h3 className="text-xl font-bold">Top Languages</h3>
        <p className="text-sm text-muted-foreground">Distribution across repositories</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            dataKey="name" 
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "var(--radius)",
            }}
          />
          <Bar 
            dataKey="value" 
            fill="hsl(var(--chart-1))"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default LanguagesChart;
