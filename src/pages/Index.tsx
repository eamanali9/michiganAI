import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Send, Store } from "lucide-react";
import { FeatureSelector, Feature } from "@/components/FeatureSelector";
import { ExamplePrompts } from "@/components/ExamplePrompts";
import { ResponseDisplay } from "@/components/ResponseDisplay";

const Index = () => {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    if (!question.trim()) {
      toast({
        title: "Question required",
        description: "Please enter a question or select an example",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResponse("");

    try {
      const { data, error } = await supabase.functions.invoke("chat", {
        body: { 
          message: question,
          feature: selectedFeature 
        },
      });

      if (error) throw error;

      if (data?.response) {
        setResponse(data.response);
      } else {
        throw new Error("No response received");
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to get response",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleSelect = (prompt: string, feature: string) => {
    setQuestion(prompt);
    setSelectedFeature(feature as Feature);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-card">
              <Store className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Michigan Small Business AI</h1>
              <p className="text-xs text-muted-foreground">Powered by AI • Built for Main Street</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            AI Assistant for Michigan Small Businesses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get actionable advice instantly — no complexity, no outsourcing required
          </p>
        </div>

        {/* Feature Selector */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground text-center">Choose a category:</p>
          <FeatureSelector 
            selectedFeature={selectedFeature} 
            onSelect={setSelectedFeature} 
          />
        </div>

        {/* Input Section */}
        <Card className="shadow-card">
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label htmlFor="question" className="block text-sm font-medium text-foreground mb-2">
                Ask your question
              </label>
              <Textarea
                id="question"
                placeholder="Type your business question here..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="min-h-[120px] resize-none"
                disabled={isLoading}
              />
            </div>
            <Button 
              type="submit" 
              disabled={isLoading || !question.trim()}
              className="w-full transition-all hover:scale-[1.02]"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Getting Answer...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Get Answer
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Response Display */}
        <ResponseDisplay response={response} isLoading={isLoading} />

        {/* Example Prompts */}
        <ExamplePrompts onSelect={handleExampleSelect} />

        {/* Footer Info */}
        <Card className="shadow-card bg-muted/30">
          <div className="p-6 text-center space-y-2">
            <p className="text-sm font-medium text-foreground">
              Built for Michigan retailers and small business owners
            </p>
            <p className="text-xs text-muted-foreground">
              Friendly, fast, actionable AI assistance — no technical expertise required
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Index;
