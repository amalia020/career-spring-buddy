import { JobCard } from "@/components/JobCard";
import { Navigation } from "@/components/Navigation";
import { mockJobs, JobFeedback } from "@/data/mockJobs";
import { CheckCircle2 } from "lucide-react";

const Applications = () => {
  // Mock applied jobs - in real app this would come from API
  const appliedJobs = mockJobs.filter((job) => job.job_id === "j01");

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-4 animate-fade-in">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-success/10">
                <CheckCircle2 className="h-16 w-16 text-success" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground">Jobs Your Agent Applied To</h1>
            <p className="text-muted-foreground text-lg">
              Your AI agent has successfully submitted {appliedJobs.length} application{appliedJobs.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appliedJobs.map((job) => (
              <div key={job.job_id} className="relative">
                <div className="absolute top-4 right-4 z-10 bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                  Applied ✅
                </div>
                <JobCard job={job} showActions={false} />
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-2 animate-fade-in">
            <h3 className="font-semibold text-card-foreground">What happens next?</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span>📧</span>
                <span>You'll receive email updates when employers review your application</span>
              </li>
              <li className="flex gap-2">
                <span>🤖</span>
                <span>Your AI agent will continue learning from your preferences</span>
              </li>
              <li className="flex gap-2">
                <span>🎯</span>
                <span>We'll suggest more relevant opportunities as they become available</span>
              </li>
            </ul>
          </div>

          <Navigation backPath="/my-jobs" nextPath="/wrap-up" />
        </div>
      </div>
    </div>
  );
};

export default Applications;
