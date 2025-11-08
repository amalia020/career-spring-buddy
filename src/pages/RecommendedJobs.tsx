import { useState } from "react";
import { JobCard } from "@/components/JobCard";
import { Navigation } from "@/components/Navigation";
import { mockJobs, JobFeedback } from "@/data/mockJobs";
import { toast } from "sonner";

const RecommendedJobs = () => {
  const [jobs] = useState(mockJobs);
  const [feedback, setFeedback] = useState<Record<string, JobFeedback>>({});

  const handleApply = (jobId: string) => {
    setFeedback((prev) => ({ ...prev, [jobId]: "apply" }));
    toast.success("✅ Your AI Agent is applying for this job now!");
    // Simulate API call: POST /feedback
  };

  const handleSave = (jobId: string) => {
    setFeedback((prev) => ({ ...prev, [jobId]: "save" }));
    toast.success("💾 Job saved to your list.");
  };

  const handleDislike = (jobId: string) => {
    setFeedback((prev) => ({ ...prev, [jobId]: "dislike" }));
    toast.success("❌ Removed from your matches.");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2 animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground">Your Career Matches</h1>
            <p className="text-muted-foreground text-lg">
              We found {jobs.length} positions that match your skills and experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard
                key={job.job_id}
                job={job}
                onApply={handleApply}
                onSave={handleSave}
                onDislike={handleDislike}
              />
            ))}
          </div>

          <Navigation backPath="/" nextPath="/my-jobs" />
        </div>
      </div>
    </div>
  );
};

export default RecommendedJobs;
