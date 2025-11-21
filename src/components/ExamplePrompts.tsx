import { Card } from "@/components/ui/card";

interface ExamplePromptsProps {
  onSelect: (prompt: string, feature: string) => void;
}

const examples = [
  { 
    prompt: "How many winter coats should I order for December?", 
    feature: 'forecasting' 
  },
  { 
    prompt: "What inventory levels should I maintain for the holiday season?", 
    feature: 'inventory' 
  },
];

export const ExamplePrompts = ({ onSelect }: ExamplePromptsProps) => {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">Try these examples:</p>
      <div className="grid gap-2">
        {examples.map((example, idx) => (
          <Card
            key={idx}
            onClick={() => onSelect(example.prompt, example.feature)}
            className="p-3 cursor-pointer transition-all duration-200 hover:shadow-card hover:scale-[1.02] hover:border-primary/50"
          >
            <p className="text-sm text-foreground/80">{example.prompt}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};
