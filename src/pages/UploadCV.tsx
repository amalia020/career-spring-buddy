import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, FileText } from "lucide-react";
import { toast } from "sonner";

const UploadCV = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === "application/pdf" || selectedFile.name.endsWith(".docx")) {
        setFile(selectedFile);
        toast.success(`Selected: ${selectedFile.name}`);
      } else {
        toast.error("Please upload a PDF or DOCX file");
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === "application/pdf" || droppedFile.name.endsWith(".docx"))) {
      setFile(droppedFile);
      toast.success(`Selected: ${droppedFile.name}`);
    } else {
      toast.error("Please upload a PDF or DOCX file");
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    toast.loading("Analyzing your CV with AI Agent...");



      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("http://localhost:5000/api/parse_cv", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Backend error");
        }

        const data = await response.json();
        console.log("Extracted Metadata:", data);

        // ✅ Store metadata for the next pages (simple integration)
        localStorage.setItem("userData", JSON.stringify(data));

        toast.dismiss();
        toast.success("Analysis complete!");
        navigate("/recommended-jobs");

      } catch (err) {
        console.error("Error analyzing CV:", err);
        toast.dismiss();

        // Temporary mock data in case of failure
        
          // ⚙️ Temporary mock data (safe fallback)
        const mockData = {
          emails: ["amalia@example.com"],
          phones: ["+31 612345678"],
          education: ["MSc Artificial Intelligence, TU Delft"],
          skills: ["AI", "Python", "Finance"],
        };

        // ✅ Use mock data for now
        localStorage.setItem("userData", JSON.stringify(mockData));
        toast.info("Backend not available — using mock data instead.");
        navigate("/recommended-jobs");
      } finally {
        setIsAnalyzing(false);
      }
    };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-2 animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground">Upload Your CV</h1>
            <p className="text-muted-foreground text-lg">
              Let our AI agent analyze your skills and find the perfect job matches
            </p>
          </div>

          <Card
            className="p-12 border-2 border-dashed border-border hover:border-primary transition-colors duration-300 cursor-pointer animate-fade-in"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <label className="flex flex-col items-center gap-4 cursor-pointer">
              <div className="p-6 rounded-full bg-primary/10">
                {file ? (
                  <FileText className="h-12 w-12 text-primary" />
                ) : (
                  <Upload className="h-12 w-12 text-primary" />
                )}
              </div>
              
              <div className="text-center space-y-2">
                {file ? (
                  <>
                    <p className="text-lg font-medium text-foreground">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-lg font-medium text-foreground">
                      Drop your CV here or click to browse
                    </p>
                    <p className="text-sm text-muted-foreground">PDF or DOCX files only</p>
                  </>
                )}
              </div>

              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </Card>

          {file && (
            <div className="flex justify-center animate-fade-in">
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              >
                {isAnalyzing ? "Analyzing..." : "Start Analysis"}
              </Button>
            </div>
          )}

          {isAnalyzing && (
            <div className="text-center space-y-4 animate-fade-in">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
              <p className="text-muted-foreground">
                Our AI agent is reviewing your experience and matching you with opportunities...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadCV;
