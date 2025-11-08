import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ThumbsUp, Bookmark, ThumbsDown } from "lucide-react";
import { Job } from "@/data/mockJobs";

interface JobCardProps {
  job: Job;
  onApply?: (jobId: string) => void;
  onSave?: (jobId: string) => void;
  onDislike?: (jobId: string) => void;
  showActions?: boolean;
}

const industryIcons: Record<string, string> = {
  Finance: "💼",
  Tech: "🧠",
  Business: "💬",
};

export const JobCard = ({ job, onApply, onSave, onDislike, showActions = true }: JobCardProps) => {
  const matchPercentage = Math.round(job.match_score * 100);

  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 animate-fade-in bg-card border-border">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{industryIcons[job.industry] || "📋"}</span>
            <div>
              <h3 className="text-xl font-semibold text-card-foreground">{job.title}</h3>
              <p className="text-sm text-muted-foreground">{job.industry}</p>
            </div>
          </div>
        </div>

        <p className="text-card-foreground">{job.summary}</p>

        {job.company && (
          <p className="text-sm text-muted-foreground">📍 {job.company}</p>
        )}

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-card-foreground">Match Score</span>
            <span className="text-sm font-semibold text-primary">{matchPercentage}%</span>
          </div>
          <Progress value={matchPercentage} className="h-2" />
        </div>

        {showActions && (
          <div className="flex gap-2 pt-2">
            {onApply && (
              <Button
                onClick={() => onApply(job.job_id)}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <ThumbsUp className="mr-2 h-4 w-4" />
                Apply Now
              </Button>
            )}
            {onSave && (
              <Button
                onClick={() => onSave(job.job_id)}
                variant="outline"
                className="flex-1 border-border hover:bg-muted"
              >
                <Bookmark className="mr-2 h-4 w-4" />
                Save
              </Button>
            )}
            {onDislike && (
              <Button
                onClick={() => onDislike(job.job_id)}
                variant="outline"
                className="border-border hover:bg-muted"
              >
                <ThumbsDown className="h-4 w-4" />
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};
