import { Card } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";

interface ResponseDisplayProps {
  response: string;
  isLoading: boolean;
}

export const ResponseDisplay = ({ response, isLoading }: ResponseDisplayProps) => {
  if (!response && !isLoading) return null;

  // Format the response: clean markdown and convert to organized HTML
  const formatResponse = (text: string) => {
    const lines = text.split('\n');
    let result: JSX.Element[] = [];
    let currentList: string[] = [];
    let inList = false;
    
    lines.forEach((line, index) => {
      // Handle headings (###, ##, #)
      const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
      if (headingMatch) {
        if (inList && currentList.length > 0) {
          result.push(
            <ul key={`list-${index}`} className="list-disc pl-5 my-3 space-y-1">
              {currentList.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
          currentList = [];
          inList = false;
        }
        result.push(<h3 key={`h-${index}`} className="font-semibold text-lg mt-4 mb-2">{headingMatch[1]}</h3>);
        return;
      }
      
      // Handle bullet points
      const bulletMatch = line.match(/^[\s]*[\*\-]\s+(.+)$/);
      if (bulletMatch) {
        // Remove bold markdown from bullet text
        const cleanText = bulletMatch[1].replace(/\*\*(.+?)\*\*/g, '$1');
        currentList.push(cleanText);
        inList = true;
        return;
      }
      
      // Close list if we're in one and hit non-bullet line
      if (inList && currentList.length > 0) {
        result.push(
          <ul key={`list-${index}`} className="list-disc pl-5 my-3 space-y-1">
            {currentList.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
        currentList = [];
        inList = false;
      }
      
      // Handle regular paragraphs
      if (line.trim()) {
        // Remove bold markdown and inline code
        const cleanText = line
          .replace(/\*\*(.+?)\*\*/g, '$1')
          .replace(/`(.+?)`/g, '$1');
        result.push(<p key={`p-${index}`} className="my-2">{cleanText}</p>);
      }
    });
    
    // Handle remaining list items
    if (currentList.length > 0) {
      result.push(
        <ul key="list-final" className="list-disc pl-5 my-3 space-y-1">
          {currentList.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    }
    
    return result;
  };

  return (
    <Card className="p-6 shadow-elevated animate-fade-in">
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">AI Response</h3>
      </div>
      
      {isLoading ? (
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span>Analyzing your question...</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 bg-muted rounded-full w-3/4 animate-pulse"></div>
            <div className="h-2 bg-muted rounded-full w-full animate-pulse"></div>
            <div className="h-2 bg-muted rounded-full w-5/6 animate-pulse"></div>
          </div>
        </div>
      ) : (
        <div className="prose prose-sm max-w-none text-foreground/90 leading-relaxed">
          {formatResponse(response)}
        </div>
      )}
    </Card>
  );
};
