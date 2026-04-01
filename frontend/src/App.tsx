import { useState } from "react";
import axios from "axios";
import "./App.css";

type AnalysisResult = {
  summary: string;
  strengths: string[];
  missingKeywords: string[];
  suggestions: string[];
  jobFitScore: number;
};

function App() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError("Please add both resume text and job description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post("http://localhost:5000/api/analyze-resume", {
        resumeText,
        jobDescription,
      });

      setResult(response.data.data);
    } catch (err) {
      setError("Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">HireFlow AI</h1>
          <p className="subtitle">AI-enabled resume optimization tool</p>
        </header>

        <div className="input-grid">
          <div className="card">
            <h2 className="card-title">Resume Text</h2>
            <textarea
              className="textarea"
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={16}
              placeholder="Paste your resume text here"
            />
          </div>

          <div className="card">
            <h2 className="card-title">Job Description</h2>
            <textarea
              className="textarea"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={16}
              placeholder="Paste the target job description here"
            />
          </div>
        </div>

        <div className="actions">
          <button
            className="analyze-button"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {result && (
          <div className="results-grid">
            <div className="card score-card">
              <h2 className="card-title">Job Fit Score</h2>
              <p className="score-value">{result.jobFitScore}/100</p>
            </div>

            <ResultCard title="Summary">
              <p>{result.summary}</p>
            </ResultCard>

            <ResultCard title="Strengths">
              <ul>
                {result.strengths.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </ResultCard>

            <ResultCard title="Missing Keywords">
              <ul>
                {result.missingKeywords.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </ResultCard>

            <ResultCard title="Suggestions">
              <ul>
                {result.suggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </ResultCard>
          </div>
        )}
      </div>
    </div>
  );
}

type ResultCardProps = {
  title: string;
  children: React.ReactNode;
};

function ResultCard({ title, children }: ResultCardProps) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-content">{children}</div>
    </div>
  );
}

export default App;