import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, RotateCcw, LogOut } from "lucide-react";

const WrapUp = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-4 animate-fade-in">
            <div className="flex justify-center">
              <div className="p-6 rounded-full bg-gradient-to-br from-primary to-accent">
                <Sparkles className="h-20 w-20 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-foreground">You're All Set!</h1>
            <p className="text-muted-foreground text-xl max-w-xl mx-auto">
              Your JobMatch Agent is now actively working on your career journey
            </p>
          </div>

          <Card className="p-8 space-y-6 bg-card border-border">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-card-foreground">What's happening now?</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <span className="text-3xl">🎯</span>
                  <div>
                    <h3 className="font-semibold text-card-foreground">Continuous Learning</h3>
                    <p className="text-muted-foreground">
                      Your agent learns from every interaction to improve future job matches
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-secondary/5 rounded-lg border border-secondary/10">
                  <span className="text-3xl">📊</span>
                  <div>
                    <h3 className="font-semibold text-card-foreground">Smart Matching</h3>
                    <p className="text-muted-foreground">
                      AI analyzes your profile against thousands of opportunities daily
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-accent/5 rounded-lg border border-accent/10">
                  <span className="text-3xl">⚡</span>
                  <div>
                    <h3 className="font-semibold text-card-foreground">Automatic Applications</h3>
                    <p className="text-muted-foreground">
                      Your agent applies to relevant positions on your behalf
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6 space-y-4">
              <p className="text-center text-muted-foreground">
                Check your email regularly for application updates and new opportunities
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => navigate("/")}
                  variant="outline"
                  className="border-border hover:bg-muted"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Start Over
                </Button>
                <Button
                  onClick={() => window.close()}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Exit
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WrapUp;
