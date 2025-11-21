import { Button } from "@/components/ui/button";
import { TrendingUp, Package, Megaphone, MessageSquare, Lightbulb } from "lucide-react";

export type Feature = 'forecasting' | 'inventory' | 'marketing' | 'sentiment' | 'guidance';

interface FeatureSelectorProps {
  selectedFeature: Feature | null;
  onSelect: (feature: Feature) => void;
}

const features = [
  {
    id: 'forecasting' as Feature,
    title: 'Sales Forecasting',
    icon: TrendingUp,
  },
  {
    id: 'inventory' as Feature,
    title: 'Inventory Recommendations',
    icon: Package,
  },
  {
    id: 'marketing' as Feature,
    title: 'Marketing Content',
    icon: Megaphone,
  },
  {
    id: 'sentiment' as Feature,
    title: 'Customer Feedback Analysis',
    icon: MessageSquare,
  },
  {
    id: 'guidance' as Feature,
    title: 'Business Guidance',
    icon: Lightbulb,
  },
];

export const FeatureSelector = ({ selectedFeature, onSelect }: FeatureSelectorProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {features.map((feature) => {
        const Icon = feature.icon;
        const isSelected = selectedFeature === feature.id;
        
        return (
          <Button
            key={feature.id}
            onClick={() => onSelect(feature.id)}
            variant={isSelected ? "default" : "outline"}
            className={`transition-all duration-200 hover:scale-105 ${
              isSelected ? 'shadow-elevated' : 'hover:shadow-card'
            }`}
          >
            <Icon className="w-4 h-4 mr-2" />
            {feature.title}
          </Button>
        );
      })}
    </div>
  );
};
