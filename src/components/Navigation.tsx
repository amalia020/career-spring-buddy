import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface NavigationProps {
  backPath?: string;
  nextPath?: string;
  nextLabel?: string;
  nextDisabled?: boolean;
  onNext?: () => void;
}

export const Navigation = ({ backPath, nextPath, nextLabel = "Next", nextDisabled, onNext }: NavigationProps) => {
  const navigate = useNavigate();

  const handleNext = () => {
    if (onNext) {
      onNext();
    } else if (nextPath) {
      navigate(nextPath);
    }
  };

  return (
    <div className="flex justify-between items-center pt-6 border-t border-border">
      {backPath ? (
        <Button
          variant="outline"
          onClick={() => navigate(backPath)}
          className="border-border hover:bg-muted"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      ) : (
        <div />
      )}

      {(nextPath || onNext) && (
        <Button
          onClick={handleNext}
          disabled={nextDisabled}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {nextLabel}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );
};
