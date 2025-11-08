import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/JobCard";
import { Navigation } from "@/components/Navigation";
import { mockJobs, JobFeedback } from "@/data/mockJobs";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

const MyJobs = () => {
  const navigate = useNavigate();
  const [isApplying, setIsApplying] = useState(false);

  // Mock feedback data - in real app this would come from API
  const [jobFeedback] = useState<Record<string, JobFeedback>>({
    j01: "apply",
    j02: "save",
    j03: "dislike",
  });

  const appliedJobs = mockJobs.filter((job) => jobFeedback[job.job_id] === "apply");
  const savedJobs = mockJobs.filter((job) => jobFeedback[job.job_id] === "save");
  const dislikedJobs = mockJobs.filter((job) => jobFeedback[job.job_id] === "dislike");

  const handleApplySaved = () => {
    setIsApplying(true);
    toast.loading("Applying to your saved jobs...");

    setTimeout(() => {
      toast.dismiss();
      toast.success("Successfully applied to all saved jobs!");
      setIsApplying(false);
      navigate("/applications");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2 animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground">Your Job Choices</h1>
            <p className="text-muted-foreground text-lg">
              Manage your job applications and saved opportunities
            </p>
          </div>

          <Tabs defaultValue="applied" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted">
              <TabsTrigger value="applied">Applied ({appliedJobs.length})</TabsTrigger>
              <TabsTrigger value="saved">Saved ({savedJobs.length})</TabsTrigger>
              <TabsTrigger value="disliked">Not Interested ({dislikedJobs.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="applied" className="space-y-6">
              {appliedJobs.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {appliedJobs.map((job) => (
                    <div key={job.job_id} className="relative">
                      <div className="absolute top-4 right-4 z-10 bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-medium">
                        Applied ✅
                      </div>
                      <JobCard job={job} showActions={false} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-12">No applied jobs yet</p>
              )}
            </TabsContent>

            <TabsContent value="saved" className="space-y-6">
              {savedJobs.length > 0 ? (
                <>
                  <div className="flex justify-center">
                    <Button
                      onClick={handleApplySaved}
                      disabled={isApplying}
                      className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    >
                      <Sparkles className="mr-2 h-4 w-4" />
                      Ask Agent to Apply for Saved Jobs
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {savedJobs.map((job) => (
                      <div key={job.job_id} className="relative">
                        <div className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                          Saved 💾
                        </div>
                        <JobCard job={job} showActions={false} />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-center text-muted-foreground py-12">No saved jobs yet</p>
              )}
            </TabsContent>

            <TabsContent value="disliked" className="space-y-6">
              {dislikedJobs.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {dislikedJobs.map((job) => (
                    <div key={job.job_id} className="relative opacity-60">
                      <div className="absolute top-4 right-4 z-10 bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm font-medium">
                        Not Interested
                      </div>
                      <JobCard job={job} showActions={false} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-12">No disliked jobs</p>
              )}
            </TabsContent>
          </Tabs>

          <Navigation backPath="/recommended-jobs" nextPath="/applications" />
        </div>
      </div>
    </div>
  );
};

export default MyJobs;
